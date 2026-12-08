# App icon & splash (from design/hennatrace-v1/assets/Logos/app-icon.svg)

Rendered 2026-12-08 with canvaskit-wasm from the logo's own geometry (hand #FBF6EE 3.2 stroke, lotus + dots #F2C063):
- `icon.png` 1024 — iOS / store: square henna #9A4A1C background, no rounding (the system rounds).
- `adaptive-icon.png` 1024 — Android foreground, transparent, drawing at 90 % so it stays in the 66 dp safe circle;
  background colour #9A4A1C in app.json.
- `adaptive-icon-monochrome.png` — Android 13+ themed icon (white, alpha only).
- `splash-icon.png` — expo-splash-screen image (160 dp) on #9A4A1C in both themes. The mockup's splash also shows the
  name and a faint bridal pattern; Android 12+ splash shows only a centred icon, so the name is left out.
