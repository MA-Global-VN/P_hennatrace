package com.mandaglobalvn.hennatrace.timelapse

import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import java.io.File
import kotlin.concurrent.thread

/**
 * Timelapse (product.md §3.8): JPEG frames written by JS → silent H.264 MP4, no ffmpeg.
 *
 * Session API (one recording at a time): start(dir) → addFrame(path)… → finish(outPath, fps, longSide).
 * The frame list survives a failed finish so JS can offer "Try again"; `encode(paths, …)` is the stateless form for
 * frames found on disk after the app was killed. cancel() is a plain Function (JS thread) so it is not queued behind
 * a running encode.
 */
class HennaTimelapseModule : Module() {
  private val frames = mutableListOf<String>()
  private var sessionDir: String? = null

  @Volatile private var cancelRequested = false
  @Volatile private var encoding = false

  override fun definition() = ModuleDefinition {
    Name("HennaTimelapse")
    Events("onProgress")

    Function("start") { dir: String ->
      if (encoding) throw IllegalStateException("A timelapse is being encoded")
      val d = File(stripScheme(dir))
      if (!d.exists() && !d.mkdirs()) throw IllegalArgumentException("Cannot create $dir")
      synchronized(frames) { frames.clear() }
      sessionDir = d.absolutePath
      cancelRequested = false
    }

    Function("addFrame") { jpegPath: String ->
      synchronized(frames) {
        frames.add(stripScheme(jpegPath))
        frames.size
      }
    }

    Function("frameCount") {
      synchronized(frames) { frames.size }
    }

    Function("isEncoding") { encoding }

    Function("cancel") {
      cancelRequested = true
    }

    /** Clears the session (frames are files owned by JS — JS deletes them). */
    Function("reset") {
      synchronized(frames) { frames.clear() }
      sessionDir = null
    }

    AsyncFunction("finish") { outPath: String, fps: Int, longSide: Int, promise: Promise ->
      val list = synchronized(frames) { frames.toList() }
      runEncode(list, outPath, fps, longSide, promise)
    }

    AsyncFunction("encode") { framePaths: List<String>, outPath: String, fps: Int, longSide: Int, promise: Promise ->
      runEncode(framePaths.map { stripScheme(it) }, outPath, fps, longSide, promise)
    }
  }

  private fun runEncode(list: List<String>, outPath: String, fps: Int, longSide: Int, promise: Promise) {
    if (encoding) {
      promise.reject("ERR_BUSY", "A timelapse is already being encoded", null)
      return
    }
    if (list.isEmpty()) {
      promise.reject("ERR_NO_FRAMES", "No frames to encode", null)
      return
    }
    encoding = true
    cancelRequested = false
    thread(name = "henna-timelapse", isDaemon = true) {
      try {
        var lastPct = -1
        val result = Mp4Encoder.encode(
          frames = list,
          outPath = stripScheme(outPath),
          fps = fps.coerceIn(1, 60),
          longSide = longSide.coerceIn(160, 3840),
          isCancelled = { cancelRequested },
          onProgress = { done, total ->
            val pct = (done * 100) / total
            if (pct != lastPct) {
              lastPct = pct
              sendEvent("onProgress", mapOf("progress" to done.toDouble() / total, "frames" to done, "total" to total))
            }
          },
        )
        promise.resolve(
          mapOf(
            "path" to result.path,
            "durationMs" to result.durationMs,
            "frames" to result.frames,
            "width" to result.width,
            "height" to result.height,
            "skipped" to result.skipped,
          ),
        )
      } catch (e: Mp4Encoder.Cancelled) {
        promise.reject("ERR_CANCELLED", "Timelapse cancelled", null)
      } catch (e: Throwable) {
        promise.reject("ERR_ENCODE", e.message ?: e.javaClass.simpleName, e)
      } finally {
        encoding = false
        cancelRequested = false
      }
    }
  }

  private fun stripScheme(p: String): String =
    if (p.startsWith("file://")) android.net.Uri.decode(p.removePrefix("file://")) else p
}
