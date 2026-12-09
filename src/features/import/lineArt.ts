/**
 * S-07 step 3: the cropped image → a design (product.md §3.9). The GPU line-art core is 2D's `src/lineart`
 * (loadImage, makeLineArt(img, {detail, invert, keepPhoto, maxLongSide}), saveLineArtPng), not on this branch yet.
 *
 * TODO(merge 2D): replace the body with
 *   const img = await loadImage(uri);
 *   if (opts.keepPhoto) return { uri, width: img.width(), height: img.height(), mode: 'photo' };
 *   const art = makeLineArt(img, { detail, invert, keepPhoto: false, maxLongSide: opts.preview ? PREVIEW_LONG_SIDE : LINEART_MAX_LONG_SIDE });
 *   return { ...(await saveLineArtPng(art)), mode: 'lines' };
 * Until then the image itself comes back (the screen, save and trace flow work end to end; the design is the photo).
 */
export interface LineArtOptions {
  /** 1–10 (default 5). */
  detail: number;
  invert: boolean;
  /** "Keep photo (no lines)". */
  keepPhoto: boolean;
  /** Small preview (≤ 720 px) while the slider moves; false = the full 2,048 px file to save. */
  preview?: boolean;
}

export interface LineArtResult {
  uri: string;
  width: number;
  height: number;
  mode: 'lines' | 'photo';
}

export async function toLineArt(uri: string, size: { width: number; height: number }, opts: LineArtOptions): Promise<LineArtResult> {
  return { uri, width: size.width, height: size.height, mode: opts.keepPhoto ? 'photo' : 'lines' };
}
