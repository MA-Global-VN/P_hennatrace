/**
 * B4-20: MainActivity also handles font size (fontScale) and display size (density) changes itself.
 *
 * Expo's template lists keyboard|…|locale|layoutDirection but not fontScale or density. Changing the system font size
 * or display size while the app is open then recreated the Activity: React Native started again on Library, and an
 * unsaved S-08 result (photo + note) was lost.
 *
 * With both flags the Activity stays; React Native picks the new values up on its own (window dimensions / fontScale
 * update → useWindowDimensions re-renders, text is measured with the new scale; the app root already lays out right).
 * Layout already follows (width, fontScale) at run time (src/theme/textScale.ts).
 * One exception, in JS: a <Modal> that is open during a density change keeps its old dp size (pixel size unchanged →
 * no onSizeChanged → Fabric never gets the new size). src/ui/AppModal.tsx remounts it on a density change.
 */
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

const ADD = ['fontScale', 'density'];

function addConfigChanges(value) {
  const have = (value || '').split('|').filter(Boolean);
  for (const flag of ADD) if (!have.includes(flag)) have.push(flag);
  return have.join('|');
}

const withConfigChanges = (config) =>
  withAndroidManifest(config, (cfg) => {
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(cfg.modResults);
    activity.$['android:configChanges'] = addConfigChanges(activity.$['android:configChanges']);
    return cfg;
  });

module.exports = withConfigChanges;
module.exports.addConfigChanges = addConfigChanges;
module.exports.ADD = ADD;
