/**
 * B4-20: MainActivity handles font size (fontScale) and display size (density) changes itself.
 *
 * Expo's template lists keyboard|…|locale|layoutDirection but not fontScale or density. Changing the system font size
 * or display size while the app is open then recreated the Activity: React Native started again on Library, and an
 * unsaved S-08 result (photo + note) was lost.
 *
 * 1. Manifest: add fontScale|density to android:configChanges, so the Activity stays.
 * 2. MainActivity: after a configuration change, ask React Native's root view to measure again. A density change does
 *    not change the window size in pixels, so Android does not re-measure the view and ReactSurfaceView.onMeasure
 *    (the only place that passes the new density and font scale to Fabric's layout constraints) never runs: the screen
 *    kept the old dp size (Android 17 emulator: 560 dpi → content clipped on the right, 320 dpi → sheet only 411 dp
 *    wide). requestLayout() on the root view makes it run, and JS then lays out with the new window dp.
 */
const { AndroidConfig, withAndroidManifest, withMainActivity } = require('expo/config-plugins');

const ADD = ['fontScale', 'density'];
const MARK = '// henna: re-measure React root after font size / display size change (plugins/withConfigChanges.js)';

function addConfigChanges(value) {
  const have = (value || '').split('|').filter(Boolean);
  for (const flag of ADD) if (!have.includes(flag)) have.push(flag);
  return have.join('|');
}

const OVERRIDE = `  ${MARK}
  override fun onConfigurationChanged(newConfig: android.content.res.Configuration) {
    super.onConfigurationChanged(newConfig)
    requestReactRootLayout(window.decorView)
  }

  private fun requestReactRootLayout(view: android.view.View) {
    val name = view.javaClass.name
    if (name.endsWith(".ReactSurfaceView") || name.endsWith(".ReactRootView")) {
      view.requestLayout()
      return
    }
    if (view is android.view.ViewGroup) {
      for (i in 0 until view.childCount) requestReactRootLayout(view.getChildAt(i))
    }
  }
`;

/** Adds the override before the closing brace of the class (Kotlin). Idempotent. */
function addRelayout(contents, language) {
  if (contents.includes(MARK)) return contents;
  if (language === 'java') throw new Error('withConfigChanges: only Kotlin MainActivity is supported');
  const end = contents.lastIndexOf('}');
  if (end < 0) throw new Error('withConfigChanges: closing brace of MainActivity not found');
  return `${contents.slice(0, end).replace(/\s*$/, '\n')}\n${OVERRIDE}${contents.slice(end)}`;
}

const withConfigChanges = (config) => {
  config = withAndroidManifest(config, (cfg) => {
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(cfg.modResults);
    activity.$['android:configChanges'] = addConfigChanges(activity.$['android:configChanges']);
    return cfg;
  });
  return withMainActivity(config, (cfg) => {
    cfg.modResults.contents = addRelayout(cfg.modResults.contents, cfg.modResults.language);
    return cfg;
  });
};

module.exports = withConfigChanges;
module.exports.addConfigChanges = addConfigChanges;
module.exports.addRelayout = addRelayout;
module.exports.ADD = ADD;
module.exports.MARK = MARK;
