/* global describe, it, expect */
/* B4-20: MainActivity handles font size and display size changes itself instead of being recreated. */
const { AndroidConfig } = require('expo/config-plugins');
const withConfigChanges = require('../withConfigChanges');
const { addConfigChanges, addRelayout, MARK } = withConfigChanges;

const EXPO_DEFAULT =
  'keyboard|keyboardHidden|orientation|screenSize|screenLayout|uiMode|smallestScreenSize|assetsPaths|locale|layoutDirection';

describe('withConfigChanges', () => {
  it('adds fontScale and density, keeping what Expo lists', () => {
    const out = addConfigChanges(EXPO_DEFAULT).split('|');
    expect(out).toEqual([...EXPO_DEFAULT.split('|'), 'fontScale', 'density']);
  });

  it('is idempotent and handles a missing attribute', () => {
    const once = addConfigChanges(EXPO_DEFAULT);
    expect(addConfigChanges(once)).toBe(once);
    expect(addConfigChanges(undefined)).toBe('fontScale|density');
  });

  it('edits the main activity of the manifest', async () => {
    const manifest = {
      manifest: {
        $: { 'xmlns:android': 'http://schemas.android.com/apk/res/android' },
        application: [
          {
            $: { 'android:name': '.MainApplication' },
            activity: [
              {
                $: { 'android:name': '.MainActivity', 'android:configChanges': EXPO_DEFAULT },
                'intent-filter': [
                  {
                    action: [{ $: { 'android:name': 'android.intent.action.MAIN' } }],
                    category: [{ $: { 'android:name': 'android.intent.category.LAUNCHER' } }],
                  },
                ],
              },
            ],
          },
        ],
      },
    };
    // Run the mod function directly (no prebuild): withAndroidManifest stores it on config.mods.android.manifest.
    const config = withConfigChanges({ name: 'x', slug: 'x' });
    const mod = config.mods.android.manifest;
    const result = await mod({ modResults: manifest, modRequest: { platform: 'android' } });
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(result.modResults);
    expect(activity.$['android:configChanges']).toBe(`${EXPO_DEFAULT}|fontScale|density`);
  });

  const KT = `package com.mandaglobalvn.hennatrace

import android.os.Bundle

class MainActivity : ReactActivity() {
  override fun getMainComponentName(): String = "main"

  override fun invokeDefaultOnBackPressed() {
    super.invokeDefaultOnBackPressed()
  }
}
`;

  it('adds onConfigurationChanged inside the class, after the existing members', () => {
    const out = addRelayout(KT, 'kt');
    expect(out).toContain(MARK);
    expect(out).toContain('override fun onConfigurationChanged(newConfig: android.content.res.Configuration)');
    expect(out).toContain('requestReactRootLayout(window.decorView)');
    expect(out.indexOf('invokeDefaultOnBackPressed')).toBeLessThan(out.indexOf('onConfigurationChanged'));
    // Still one class: the file ends with the class's closing brace.
    expect(out.trimEnd().endsWith('}')).toBe(true);
    expect(out.match(/\bclass MainActivity\b/g)).toHaveLength(1);
  });

  it('relayout is idempotent (prebuild runs again) and refuses Java', () => {
    const once = addRelayout(KT, 'kt');
    expect(addRelayout(once, 'kt')).toBe(once);
    expect(() => addRelayout('class MainActivity {}', 'java')).toThrow(/Kotlin/);
  });
});
