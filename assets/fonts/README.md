# Fonts — SIL Open Font License 1.1

| File | Family (PostScript) | Source |
|---|---|---|
| `Fraunces-SemiBold.ttf` | Fraunces-SemiBold (wght 600, opsz 28, SOFT 0, WONK 0) | Fraunces variable font, google/fonts `ofl/fraunces` — © 2018 The Fraunces Project Authors |
| `Figtree-Regular.ttf` · `-Medium` · `-SemiBold` · `-Bold` | Figtree-* (wght 400 / 500 / 600 / 700) | Figtree variable font, google/fonts `ofl/figtree` — © 2022 The Figtree Project Authors |

Static instances cut from the variable fonts with fontTools `varLib.instancer` (2026-12-08), renamed so each file is its
own family (React Native on Android ignores `fontWeight` for custom fonts). Neither licence declares a Reserved Font
Name. Licences: `Fraunces-OFL.txt`, `Figtree-OFL.txt` — keep them next to the fonts and list both on S-17 (Design
credits & licences). Used by `src/theme` (FONT_FAMILY) and embedded by app.json `expo-font`.
