/* Henna Trace UI kit — icons, original henna line art and screen builders. window.HennaTrace */
(function () {
/* Henna Trace — icon set (24px grid, 1.8 stroke, round caps). Original drawings. */
var ICONS = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  filters: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  heartFill: '<path fill="currentColor" d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevD: '<path d="M6 9l6 6 6-6"/>',
  more: '<circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  flash: '<path d="M13 3L5.5 13.5h5.5L10 21l8-10.5h-5.5L13 3z"/>',
  flashOff: '<path d="M13 3l-2.6 3.6M8 10.5l-2.5 3h5.5L10 21l4.6-6M16.4 12.3l1.6-1.8h-3.2M3 3l18 18"/>',
  flip: '<path d="M12 3v18" stroke-dasharray="2 2.6"/><path d="M8.5 7L4 12l4.5 5z"/><path d="M15.5 7L20 12l-4.5 5z"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 4v16M4 12h16"/>',
  pin: '<path d="M9 3.5h6l-.8 5.2L17 11.5v1.5H7v-1.5l2.8-2.8L9 3.5z"/><path d="M12 13v7.5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/><path d="M12 14.5v2.2"/>',
  unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 7.6-1.7"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M3 3l18 18"/><path d="M10.5 5.6c.5-.1 1-.1 1.5-.1 6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.8 3.6M6.6 6.8C4 8.5 2.5 12 2.5 12S6 18.5 12 18.5c1.9 0 3.5-.6 4.9-1.5"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  camera: '<path d="M4 8.5h3.2l1.8-2.7h6l1.8 2.7H20V19H4z"/><circle cx="12" cy="13.5" r="3.4"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2.2"/><circle cx="9" cy="10" r="1.6"/><path d="M20.5 15.5l-4.5-4.5-8.5 8"/>',
  imagePlus: '<path d="M14 5H5.7A2.2 2.2 0 0 0 3.5 7.2v9.6A2.2 2.2 0 0 0 5.7 19h12.6a2.2 2.2 0 0 0 2.2-2.2V12"/><circle cx="9" cy="10.5" r="1.5"/><path d="M20.5 16l-4-4-8.5 7"/><path d="M18.5 2.5v6M15.5 5.5h6"/>',
  timelapse: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.8 2"/><path d="M9.5 2.8h5"/>',
  pause: '<path d="M9 6.5v11M15 6.5v11"/>',
  stop: '<rect x="7" y="7" width="10" height="10" rx="1.8" fill="currentColor" stroke="none"/>',
  play: '<path d="M8 5.5l11 6.5-11 6.5z" fill="currentColor"/>',
  share: '<path d="M12 3.5v11.5"/><path d="M8 7.5l4-4 4 4"/><path d="M5.5 12v7.5h13V12"/>',
  download: '<path d="M12 4v11"/><path d="M7.5 10.5L12 15l4.5-4.5"/><path d="M5 20h14"/>',
  trash: '<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l1 13h9l1-13"/><path d="M10.5 11v5.5M13.5 11v5.5"/>',
  edit: '<path d="M4.5 19.5h4l10-10-4-4-10 10z"/><path d="M13 7l4 4"/>',
  settings: '<path d="M12 3.2l2 2.1 2.9-.5.5 2.9 2.6 1.5-1.2 2.8 1.2 2.8-2.6 1.5-.5 2.9-2.9-.5-2 2.1-2-2.1-2.9.5-.5-2.9-2.6-1.5L5.2 12 4 9.2l2.6-1.5.5-2.9 2.9.5z"/><circle cx="12" cy="12" r="3"/>',
  library: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
  hand: '<path d="M8.5 12.5V5.8a1.5 1.5 0 0 1 3 0V11"/><path d="M11.5 10.5V4.6a1.5 1.5 0 0 1 3 0V11"/><path d="M14.5 11V6.4a1.5 1.5 0 0 1 3 0v7.8a6.6 6.6 0 0 1-6.6 6.6h-.6a6 6 0 0 1-4.9-2.6l-2.6-3.8a1.5 1.5 0 0 1 2.4-1.8l1.8 2.2V9a1.5 1.5 0 0 1 3 0"/>',
  paper: '<path d="M6 3.5h8.5l4 4V20.5H6z"/><path d="M14.5 3.5v4h4"/><path d="M9 12.5h6M9 16h4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>',
  shield: '<path d="M12 3l7 2.8v5.7c0 4.4-2.9 7.9-7 9.5-4.1-1.6-7-5.1-7-9.5V5.8z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  rotate: '<path d="M19.5 12A7.5 7.5 0 1 1 17.3 6.7"/><path d="M19.5 3.5v4.8h-4.8"/>',
  crop: '<path d="M6.5 2.5v14.5h15"/><path d="M2.5 6.5h15v15"/>',
  steps: '<path d="M12 3.5l8.5 4.8L12 13 3.5 8.3z"/><path d="M3.5 12.5L12 17.3l8.5-4.8"/><path d="M3.5 16.5L12 21.3l8.5-4.8"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2.2"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
  archive: '<rect x="3.5" y="4" width="17" height="5" rx="1.2"/><path d="M5.5 9v11h13V9"/><path d="M10 13h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2 1-1.2 1.8v.6"/><circle cx="12" cy="16.9" r="1.1" fill="currentColor" stroke="none"/>',
  sparkle: '<path d="M12 3.5l1.9 5.2 5.1 1.8-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.8z"/><path d="M18.5 16v4M16.5 18h4"/>',
  lightbox: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><circle cx="12" cy="11" r="2.6"/><path d="M12 5.8v.8M12 15.4v.8M7.2 11h.8M16 11h.8"/>',
  drop: '<path d="M12 3.5s6 6.3 6 10.6a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5z"/>',
  sort: '<path d="M7.5 4.5v15M4.5 16.5l3 3 3-3"/><path d="M16.5 19.5v-15M13.5 7.5l3-3 3 3"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  glass: '<path d="M7 4h10l-1.3 15.2a1.5 1.5 0 0 1-1.5 1.3H9.8a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M7.6 10h8.8"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>',
  mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.3 7.3a1 1 0 0 1-1.4 0z"/><circle cx="8" cy="8" r="1.5"/>',
  alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r="1.1" fill="currentColor" stroke="none"/>',
  focus: '<path d="M4 8.5V4h4.5M15.5 4H20v4.5M20 15.5V20h-4.5M8.5 20H4v-4.5"/><circle cx="12" cy="12" r="3"/>',
  move: '<path d="M12 3v18M3 12h18"/><path d="M9.5 5.5L12 3l2.5 2.5M9.5 18.5L12 21l2.5-2.5M5.5 9.5L3 12l2.5 2.5M18.5 9.5L21 12l-2.5 2.5"/>',
  pinch: '<path d="M5 19l5-5M19 5l-5 5"/><path d="M5 14.5V19h4.5M19 9.5V5h-4.5"/>',
  layers: '<path d="M12 4l8.5 4.5L12 13 3.5 8.5z"/><path d="M3.5 13L12 17.5l8.5-4.5"/>'
};
function icon(name, size, cls) {
  size = size || 24;
  return '<svg class="ht-ic' + (cls ? ' ' + cls : '') + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
}
/* Henna Trace — original procedural henna line art. Each design = viewBox + progressive steps. */
function f1(n) { return Math.round(n * 10) / 10; }
function pol(cx, cy, r, a) { var t = (a - 90) * Math.PI / 180; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
function pt(p) { return f1(p[0]) + ' ' + f1(p[1]); }
function path(d, extra) { return '<path d="' + d + '"' + (extra || '') + '/>'; }
function circ(x, y, r) { return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(r) + '"/>'; }
function dot(x, y, r) { return '<circle class="d" cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (r || 2.4) + '"/>'; }
function g(tr, inner) { return '<g transform="' + tr + '">' + inner + '</g>'; }

/* pointed petals ring */
function petals(cx, cy, r1, r2, n, w, off) {
  var s = '', i, a, b1, b2, c1, c2, tip;
  off = off || 0;
  for (i = 0; i < n; i++) {
    a = off + i * 360 / n;
    b1 = pol(cx, cy, r1, a - w); b2 = pol(cx, cy, r1, a + w); tip = pol(cx, cy, r2, a);
    c1 = pol(cx, cy, r1 + (r2 - r1) * 0.62, a - w * 1.05); c2 = pol(cx, cy, r1 + (r2 - r1) * 0.62, a + w * 1.05);
    s += 'M' + pt(b1) + 'Q' + pt(c1) + ' ' + pt(tip) + 'Q' + pt(c2) + ' ' + pt(b2);
  }
  return path(s);
}
/* rounded petals ring */
function rpetals(cx, cy, r1, r2, n, w, off) {
  var s = '', i, a, b1, b2, c1, c2;
  off = off || 0;
  for (i = 0; i < n; i++) {
    a = off + i * 360 / n;
    b1 = pol(cx, cy, r1, a - w); b2 = pol(cx, cy, r1, a + w);
    c1 = pol(cx, cy, r2 * 1.08, a - w * 1.25); c2 = pol(cx, cy, r2 * 1.08, a + w * 1.25);
    s += 'M' + pt(b1) + 'C' + pt(c1) + ' ' + pt(c2) + ' ' + pt(b2);
  }
  return path(s);
}
/* veins inside petals */
function veins(cx, cy, r1, r2, n, off) {
  var s = '', i, a;
  for (i = 0; i < n; i++) { a = (off || 0) + i * 360 / n; s += 'M' + pt(pol(cx, cy, r1, a)) + 'L' + pt(pol(cx, cy, r2, a)); }
  return path(s);
}
function dotRing(cx, cy, r, n, size, off) {
  var s = '', i, p;
  for (i = 0; i < n; i++) { p = pol(cx, cy, r, (off || 0) + i * 360 / n); s += dot(p[0], p[1], size); }
  return s;
}
function scallop(cx, cy, r, n, depth, off) {
  var s = '', i, a0, a1, am, p0, p1, c;
  for (i = 0; i < n; i++) {
    a0 = (off || 0) + i * 360 / n; a1 = a0 + 360 / n; am = (a0 + a1) / 2;
    p0 = pol(cx, cy, r, a0); p1 = pol(cx, cy, r, a1); c = pol(cx, cy, r + depth * 2, am);
    s += (i === 0 ? 'M' + pt(p0) : '') + 'Q' + pt(c) + ' ' + pt(p1);
  }
  return path(s);
}
/* teardrop paisley in local coords, scale s, rotate rot */
function paisley(x, y, s, rot, detail) {
  var o = 'M0 -46C30 -44 44 -6 26 24C12 48 -22 50 -32 26C-40 6 -26 -14 -8 -12C6 -10 8 6 -2 8';
  var inner = 'M2 -32C20 -28 28 -4 16 16C6 32 -14 34 -20 20C-25 8 -16 -2 -6 0';
  var out = path(o);
  if (detail !== false) {
    out += path(inner);
    out += dot(-6, 16, 2.6) + dot(4, 22, 2.2) + dot(12, 10, 2.2);
  }
  return g('translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')', out);
}
function paisleyDots(x, y, s, rot) {
  var r = '', i, p;
  for (i = 0; i < 11; i++) { p = [Math.sin(i / 10 * Math.PI * 1.7 - 0.6) * 44, -56 + i * 10]; r += dot(p[0] + (i > 6 ? -i * 2 : 0), p[1], 2); }
  return g('translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')', r);
}
function leaf(x, y, len, ang, veined) {
  var w = len * 0.34;
  var d = 'M0 0C' + f1(len * 0.3) + ' ' + f1(-w) + ' ' + f1(len * 0.75) + ' ' + f1(-w * 0.8) + ' ' + len + ' 0C' + f1(len * 0.75) + ' ' + f1(w * 0.8) + ' ' + f1(len * 0.3) + ' ' + f1(w) + ' 0 0';
  var v = veined === false ? '' : 'M' + f1(len * 0.12) + ' 0L' + f1(len * 0.82) + ' 0';
  return g('translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(ang) + ')', path(d + v));
}
/* smooth curve through points (Catmull-Rom) */
function curve(pts) {
  var d = 'M' + pt(pts[0]), i, p0, p1, p2, p3;
  for (i = 0; i < pts.length - 1; i++) {
    p0 = pts[i - 1] || pts[i]; p1 = pts[i]; p2 = pts[i + 1]; p3 = pts[i + 2] || p2;
    d += 'C' + pt([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' + pt([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + pt(p2);
  }
  return d;
}
/* point and angle along polyline approximation */
function along(pts, t) {
  var segs = [], tot = 0, i, l, acc = 0;
  for (i = 0; i < pts.length - 1; i++) { l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); segs.push(l); tot += l; }
  var target = t * tot;
  for (i = 0; i < segs.length; i++) {
    if (acc + segs[i] >= target || i === segs.length - 1) {
      var u = (target - acc) / segs[i];
      return { x: pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, y: pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u, a: Math.atan2(pts[i + 1][1] - pts[i][1], pts[i + 1][0] - pts[i][0]) * 180 / Math.PI };
    }
    acc += segs[i];
  }
}
function spiral(x, y, r, turns) {
  var d = '', i, n = 60, a, rr;
  for (i = 0; i <= n; i++) { a = i / n * turns * 360; rr = r * i / n; d += (i ? 'L' : 'M') + pt(pol(x, y, rr, a)); }
  return path(d);
}
function rose(x, y, r) {
  return spiral(x, y, r * 0.75, 2.6) + rpetals(x, y, r * 0.7, r * 1.15, 5, 30, 10) + dotRing(x, y, r * 1.35, 10, 1.8, 0);
}
function fan(cx, cy, r1, r2, a0, a1, n, w) { var s = '', i; for (i = 0; i < n; i++) s += petals(cx, cy, r1, r2, 1, w, a0 + (a1 - a0) * i / (n - 1)); return s; }
function band(x1, x2, y, gap) { return path('M' + x1 + ' ' + y + 'H' + x2 + 'M' + x1 + ' ' + (y + gap) + 'H' + x2); }
function bandCurve(y, sag, gap) {
  return path('M30 ' + y + 'Q150 ' + (y + sag) + ' 270 ' + y + 'M30 ' + (y + gap) + 'Q150 ' + (y + gap + sag) + ' 270 ' + (y + gap));
}
function bandDots(y, sag, n) {
  var s = '', i, t, x;
  for (i = 0; i < n; i++) { t = (i + 0.5) / n; x = 30 + 240 * t; s += dot(x, y + sag * 2 * t * (1 - t) * 2 * 0.5 + sag * 0, 2.2); }
  return s;
}
function zigzag(x1, x2, y, h, n) {
  var d = 'M' + x1 + ' ' + y, i, w = (x2 - x1) / n;
  for (i = 0; i < n; i++) d += 'L' + f1(x1 + w * (i + 0.5)) + ' ' + f1(y + h) + 'L' + f1(x1 + w * (i + 1)) + ' ' + y;
  return path(d);
}
function lattice(x1, y1, x2, y2, step) {
  var d = '', x, y, w = x2 - x1, h = y2 - y1, s = '';
  for (x = x1 - h; x <= x2; x += step) d += 'M' + f1(Math.max(x1, x)) + ' ' + f1(y1 + Math.max(0, x1 - x)) + 'L' + f1(Math.min(x2, x + h)) + ' ' + f1(y1 + Math.min(h, x2 - x));
  for (x = x1; x <= x2 + h; x += step) d += 'M' + f1(Math.min(x2, x)) + ' ' + f1(y1 + Math.max(0, x - x2)) + 'L' + f1(Math.max(x1, x - h)) + ' ' + f1(y1 + Math.min(h, x - x1));
  s = '<g clip-path="none">' + path(d) + '</g>';
  return s;
}
function star8(x, y, r) {
  var d = '', i, p, a;
  for (i = 0; i < 16; i++) { a = i * 22.5; p = pol(x, y, i % 2 ? r * 0.62 : r, a); d += (i ? 'L' : 'M') + pt(p); }
  return path(d + 'Z');
}
function crescent(x, y, r) {
  return path('M' + f1(x + r * 0.3) + ' ' + f1(y - r) + 'A' + r + ' ' + r + ' 0 1 0 ' + f1(x + r * 0.3) + ' ' + f1(y + r) + 'A' + f1(r * 0.78) + ' ' + f1(r * 0.78) + ' 0 1 1 ' + f1(x + r * 0.3) + ' ' + f1(y - r) + 'Z');
}
function fingerCap(x, y, w, h, kind) {
  var hw = w / 2, s = path('M' + f1(x - hw) + ' ' + f1(y + h) + 'V' + f1(y + hw) + 'A' + f1(hw) + ' ' + f1(hw) + ' 0 0 1 ' + f1(x + hw) + ' ' + f1(y + hw) + 'V' + f1(y + h));
  if (kind === 1) s += path('M' + f1(x - hw) + ' ' + f1(y + h * 0.55) + 'Q' + f1(x) + ' ' + f1(y + h * 0.68) + ' ' + f1(x + hw) + ' ' + f1(y + h * 0.55));
  return s;
}

var PATTERNS = {
  'palm-lotus-01': { name: 'Lotus Palm Bloom', placement: 'Palm', difficulty: 'Easy', min: 10, styles: 'Indian', occasions: 'Wedding, Diwali', vb: '0 0 300 400',
    steps: [
      { name: 'Outline', svg: function () { return circ(150, 232, 30) + petals(150, 232, 30, 78, 8, 17) + bandCurve(352, 10, 12) + petals(150, 124, 4, 66, 1, 20, 0) + petals(150, 124, 4, 54, 1, 22, -46) + petals(150, 124, 4, 54, 1, 22, 46); } },
      { name: 'Lotus petals', svg: function () { return rpetals(150, 232, 78, 108, 8, 17, 22.5) + circ(150, 232, 16) + path('M150 154V128M150 310V330') + petals(150, 124, 4, 40, 1, 14, -80) + petals(150, 124, 4, 40, 1, 14, 80); } },
      { name: 'Dots & veins', svg: function () { return dotRing(150, 232, 122, 24, 2.4) + dotRing(150, 232, 23, 8, 1.8) + dot(150, 232, 3.4) + veins(150, 232, 40, 66, 8) + dot(150, 124, 3) + bandDots(370, 0, 13) + dot(150, 30, 3) + dot(138, 44, 2.2) + dot(162, 44, 2.2); } }
    ] },
  'palm-bridal-01': { name: 'Royal Bridal Mandala', placement: 'Palm', difficulty: 'Hard', min: 50, styles: 'Indian, Pakistani', occasions: 'Wedding', vb: '0 0 300 400',
    steps: [
      { name: 'Frame', svg: function () { return circ(150, 220, 118) + circ(150, 220, 26) + band(24, 276, 360, 10); } },
      { name: 'Inner petals', svg: function () { return petals(150, 220, 26, 64, 12, 12) + circ(150, 220, 70); } },
      { name: 'Outer petals', svg: function () { return rpetals(150, 220, 70, 100, 16, 9, 11.25) + veins(150, 220, 76, 94, 16, 11.25); } },
      { name: 'Scallops', svg: function () { return scallop(150, 220, 118, 28, 6) + scallop(150, 220, 106, 32, 3, 5); } },
      { name: 'Lattice', svg: function () { return lattice(30, 30, 270, 92, 18) + band(30, 270, 92, 0) + band(30, 270, 30, 0) + zigzag(24, 276, 376, 10, 18); } },
      { name: 'Dots', svg: function () { return dotRing(150, 220, 132, 36, 2.2) + dotRing(150, 220, 45, 12, 2, 15) + dot(150, 220, 4) + dotRing(150, 220, 14, 6, 1.6); } }
    ] },
  'back-paisley-01': { name: 'Paisley Vine Trail', placement: 'Back of hand', difficulty: 'Medium', min: 22, styles: 'Indian', occasions: 'Wedding, Eid', vb: '0 0 300 400',
    steps: (function () {
      var V = [[60, 386], [90, 320], [150, 280], [180, 210], [168, 140], [210, 80], [246, 24]];
      return [
        { name: 'Vine', svg: function () { return path(curve(V)); } },
        { name: 'Paisleys', svg: function () { return paisley(118, 300, 0.95, 160) + paisley(208, 196, 0.85, -20) + paisley(140, 120, 0.7, 150); } },
        { name: 'Leaves', svg: function () { var s = '', i, p; for (i = 1; i < 12; i++) { p = along(V, i / 12); s += leaf(p.x, p.y, 24, p.a + (i % 2 ? -50 : 50) * 1, true); } return s; } },
        { name: 'Dots', svg: function () { return paisleyDots(118, 300, 0.95, 160) + paisleyDots(208, 196, 0.85, -20) + dotRing(246, 24, 10, 6, 2) + dot(246, 24, 3); } }
      ];
    })() },
  'back-leaf-01': { name: 'Arabic Leaf Cascade', placement: 'Back of hand', difficulty: 'Easy', min: 12, styles: 'Arabic', occasions: 'Eid, Everyday', vb: '0 0 300 400',
    steps: (function () {
      var V = [[230, 380], [200, 300], [130, 240], [110, 170], [150, 100], [120, 30]];
      return [
        { name: 'Stem & flower', svg: function () { return path(curve(V)) + rpetals(226, 360, 8, 34, 6, 26) + circ(226, 360, 8); } },
        { name: 'Leaves', svg: function () { var s = '', i, p, L; for (i = 1; i < 10; i++) { p = along(V, 0.06 + i / 10.5); L = 46 - i * 3; s += leaf(p.x, p.y, L, p.a + (i % 2 ? -62 : 62)); } return s; } },
        { name: 'Shading dots', svg: function () { var s = '', i, p; for (i = 0; i < 14; i++) { p = along(V, i / 14); s += dot(p.x + (i % 2 ? 12 : -12), p.y, 1.8); } return s + dotRing(226, 360, 44, 12, 2); } }
      ];
    })() },
  'finger-caps-01': { name: 'Fingertip Caps', placement: 'Finger', difficulty: 'Easy', min: 6, styles: 'Arabic, Minimal', occasions: 'Everyday, Eid', vb: '0 0 300 300',
    steps: [
      { name: 'Caps', svg: function () { return fingerCap(54, 40, 40, 90, 1) + fingerCap(118, 20, 42, 100, 1) + fingerCap(184, 26, 42, 96, 1) + fingerCap(248, 56, 38, 84, 1) + band(30, 270, 220, 12); } },
      { name: 'Bands & dots', svg: function () { var s = '', xs = [54, 118, 184, 248], i; for (i = 0; i < 4; i++) { s += dot(xs[i], [104, 96, 98, 120][i], 3) + dot(xs[i] - 9, [114, 106, 108, 130][i], 2) + dot(xs[i] + 9, [114, 106, 108, 130][i], 2); } return s + zigzag(30, 270, 232, 12, 14) + bandDots(262, 0, 12); } }
    ] },
  'finger-jaal-01': { name: 'Jaal Lattice Ring', placement: 'Finger', difficulty: 'Medium', min: 18, styles: 'Indian', occasions: 'Wedding, Diwali', vb: '0 0 300 300',
    steps: [
      { name: 'Ring lines', svg: function () { return band(20, 280, 110, 80) + band(20, 280, 100, 100); } },
      { name: 'Lattice', svg: function () { return lattice(20, 110, 280, 190, 26); } },
      { name: 'Dots', svg: function () { var s = '', i; for (i = 0; i < 11; i++) { s += dot(36 + i * 22.8, 150, 2.6); } return s + zigzag(20, 280, 210, 14, 13) + zigzag(20, 280, 90, -14, 13); } }
    ] },
  'wrist-peacock-01': { name: 'Peacock Wrist Band', placement: 'Wrist', difficulty: 'Medium', min: 20, styles: 'Indian', occasions: 'Diwali, Karva Chauth', vb: '0 0 300 300',
    steps: [
      { name: 'Band', svg: function () { return band(16, 284, 100, 100) + band(16, 284, 110, 80); } },
      { name: 'Feathers', svg: function () { var s = '', i; for (i = 0; i < 5; i++) s += paisley(46 + i * 52, 150, 0.5, 90, false) + circ(46 + i * 52 + 2, 150, 7); return s; } },
      { name: 'Scallops', svg: function () { var d = 'M16 100', i; for (i = 0; i < 12; i++) d += 'Q' + f1(16 + 22.3 * (i + 0.5)) + ' 76 ' + f1(16 + 22.3 * (i + 1)) + ' 100'; d += 'M16 200'; for (i = 0; i < 12; i++) d += 'Q' + f1(16 + 22.3 * (i + 0.5)) + ' 224 ' + f1(16 + 22.3 * (i + 1)) + ' 200'; return path(d); } },
      { name: 'Dots', svg: function () { var s = '', i; for (i = 0; i < 12; i++) { s += dot(27 + i * 22.3, 74, 2.2) + dot(27 + i * 22.3, 226, 2.2); } for (i = 0; i < 5; i++) s += dot(48 + i * 52, 150, 2.6); return s; } }
    ] },
  'wrist-dots-01': { name: 'Minimal Dot Bracelet', placement: 'Wrist', difficulty: 'Easy', min: 5, styles: 'Minimal', occasions: 'Everyday', vb: '0 0 300 300',
    steps: [
      { name: 'Chain', svg: function () { return path('M20 120Q150 170 280 120'); } },
      { name: 'Drops', svg: function () { var s = '', i, t, x, y; for (i = 1; i < 12; i++) { t = i / 12; x = 20 + 260 * t; y = 120 + 50 * 2 * t * (1 - t) * 2 * 0.5 + 0; y = 120 + 100 * t * (1 - t); s += dot(x, y + 14, 2.4) + (i % 2 ? '' : dot(x, y + 26, 1.8)); } s += path('M150 145v30') + dot(150, 186, 4) + rpetals(150, 200, 4, 22, 5, 26, 180); return s; } }
    ] },
  'foot-moroccan-01': { name: 'Moroccan Ankle Grid', placement: 'Foot', difficulty: 'Hard', min: 45, styles: 'Moroccan', occasions: 'Wedding', vb: '0 0 300 400',
    steps: [
      { name: 'Ankle band', svg: function () { return band(30, 270, 40, 70); } },
      { name: 'Grid', svg: function () { return lattice(30, 130, 270, 330, 40) + path('M30 130H270V330H30Z'); } },
      { name: 'Stars', svg: function () { var s = '', x, y; for (y = 150; y < 330; y += 40) for (x = 50; x < 270; x += 40) if (((x - 50) / 40 + (y - 150) / 40) % 2 === 0) s += star8(x, y, 12); return s + star8(150, 75, 22); } },
      { name: 'Arches', svg: function () { var d = '', i; for (i = 0; i < 6; i++) d += 'M' + (30 + i * 40) + ' 330Q' + (50 + i * 40) + ' 372 ' + (70 + i * 40) + ' 330'; return path(d) + zigzag(30, 270, 40, 12, 16); } },
      { name: 'Dots', svg: function () { var s = '', i; for (i = 0; i < 6; i++) s += dot(50 + i * 40, 356, 2.4); for (i = 0; i < 12; i++) s += dot(40 + i * 20, 122, 1.8); return s + dotRing(150, 75, 30, 12, 2); } }
    ] },
  'foot-rose-01': { name: 'Rose Toe Garden', placement: 'Foot', difficulty: 'Medium', min: 25, styles: 'Arabic', occasions: 'Eid, Everyday', vb: '0 0 300 400',
    steps: (function () {
      var V = [[70, 380], [100, 300], [170, 250], [200, 170], [180, 90]];
      return [
        { name: 'Vine', svg: function () { return path(curve(V)); } },
        { name: 'Roses', svg: function () { return rose(100, 300, 30) + rose(198, 180, 34) + rose(176, 70, 22); } },
        { name: 'Leaves', svg: function () { var s = '', i, p; for (i = 1; i < 9; i++) { p = along(V, i / 9); s += leaf(p.x, p.y, 30, p.a + (i % 2 ? -55 : 55)); } return s; } },
        { name: 'Dots', svg: function () { var s = '', i, p; for (i = 0; i < 16; i++) { p = along(V, i / 16); s += dot(p.x + (i % 2 ? 16 : -16), p.y + 4, 1.8); } return s; } }
      ];
    })() },
  'palm-diya-01': { name: 'Diwali Diya Palm', placement: 'Palm', difficulty: 'Medium', min: 24, styles: 'Indian', occasions: 'Diwali', vb: '0 0 300 400',
    steps: [
      { name: 'Diya', svg: function () { return path('M78 230Q150 320 222 230Z') + path('M96 252Q150 300 204 252') + path('M150 200C130 170 140 140 150 118C160 140 170 170 150 200Z'); } },
      { name: 'Rays', svg: function () { return fan(150, 168, 54, 92, -80, 80, 9, 7) + path('M150 188C144 176 146 160 150 150C154 160 156 176 150 188Z'); } },
      { name: 'Border', svg: function () { return scallop(150, 230, 128, 30, 5) + band(30, 270, 370, 10); } },
      { name: 'Dots', svg: function () { return dotRing(150, 230, 142, 32, 2) + dot(110, 248, 2.6) + dot(130, 256, 2.6) + dot(150, 259, 2.6) + dot(170, 256, 2.6) + dot(190, 248, 2.6); } }
    ] },
  'back-eid-01': { name: 'Eid Crescent Vine', placement: 'Back of hand', difficulty: 'Easy', min: 14, styles: 'Arabic', occasions: 'Eid', vb: '0 0 300 400',
    steps: (function () {
      var V = [[90, 386], [130, 300], [120, 230], [150, 170]];
      return [
        { name: 'Crescent & vine', svg: function () { return crescent(162, 104, 52) + path(curve(V)); } },
        { name: 'Star & leaves', svg: function () { var s = star8(196, 98, 14), i, p; for (i = 1; i < 7; i++) { p = along(V, i / 7); s += leaf(p.x, p.y, 30, p.a + (i % 2 ? -58 : 58)); } return s; } },
        { name: 'Dots', svg: function () { return dotRing(150, 104, 72, 20, 2, 190) .replace(/^/, '') + dot(196, 98, 2.6) + dot(110, 40, 2) + dot(230, 160, 2); } }
      ];
    })() }
};
var PATTERN_ORDER = ['palm-lotus-01', 'palm-bridal-01', 'back-paisley-01', 'back-leaf-01', 'finger-caps-01', 'finger-jaal-01', 'wrist-peacock-01', 'wrist-dots-01', 'foot-moroccan-01', 'foot-rose-01', 'palm-diya-01', 'back-eid-01'];

/* render: opts {step (1-based, default all), color, width, height, stroke, prevOpacity, cls} */
function pattern(id, o) {
  o = o || {};
  var p = PATTERNS[id], n = p.steps.length, step = o.step || n, i, out = '';
  var pv = o.prevOpacity == null ? (o.step ? 0.5 : 1) : o.prevOpacity;
  for (i = 0; i < step; i++) {
    out += '<g opacity="' + (i < step - 1 ? pv : 1) + '">' + p.steps[i].svg() + '</g>';
  }
  return '<svg class="ht-pattern' + (o.cls ? ' ' + o.cls : '') + '" viewBox="' + p.vb + '"' + (o.width ? ' width="' + o.width + '"' : '') + (o.height ? ' height="' + o.height + '"' : '') +
    ' fill="none" stroke="' + (o.color || 'currentColor') + '" stroke-width="' + (o.stroke || 2.2) + '" stroke-linecap="round" stroke-linejoin="round" style="--pc:' + (o.color || 'currentColor') + (o.style ? ';' + o.style : '') + '" aria-hidden="true">' + out + '</svg>';
}
/* Henna Trace — UI building blocks (return HTML strings) */
var SB_ICONS = '<svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>' +
  '<svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor"><path d="M7.5 2.2c2.2 0 4.2.8 5.7 2.2l1.2-1.3A10 10 0 0 0 7.5.4 10 10 0 0 0 .6 3.1l1.2 1.3a8.3 8.3 0 0 1 5.7-2.2zm0 3.4c1.3 0 2.5.5 3.4 1.3l1.2-1.3a6.6 6.6 0 0 0-9.2 0l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM9.6 8.2a3 3 0 0 0-4.2 0l2.1 2.3z"/></svg>' +
  '<svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="15" height="8" rx="2" fill="currentColor"/><rect x="23" y="4" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".45"/></svg>';

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function statusBar(tone, time) { return '<div class="ht-sb' + (tone ? ' ' + tone : '') + '"><span>' + (time || '9:41') + '</span><span class="r">' + SB_ICONS + '</span></div>'; }
function homeBar(tone) { return '<div class="ht-home' + (tone ? ' ' + tone : '') + '"><i></i></div>'; }

/* o: {theme, cls, size:'sm', tone (status bar), body (string), tab (index or -1), overlay (string), xl} */
function phone(o) {
  var attrs = ' class="ht-phone' + (o.size === 'sm' ? ' sm' : '') + (o.xl ? ' xl2' : '') + (o.cls ? ' ' + o.cls : '') + '"' + (o.theme ? ' data-theme="' + o.theme + '"' : '');
  var raw = o.raw; /* full-bleed screens manage their own bars */
  if (raw) return '<div' + attrs + '>' + o.body + (o.overlay || '') + '</div>';
  return '<div' + attrs + '>' + statusBar(o.tone) + '<div class="ht-body">' + o.body + '</div>' + (o.tab != null && o.tab >= 0 ? tabbar(o.tab) : '') + homeBar() + (o.overlay || '') + '</div>';
}
function shot(caption, phoneHtml) { return '<div class="ht-shot"><div class="ht-cap">' + caption + '</div>' + phoneHtml + '</div>'; }
function board(items) { return '<div class="ht-board">' + items.join('') + '</div>'; }

function tabbar(active) {
  var t = [['library', 'Library'], ['heart', 'Favorites'], ['hand', 'My henna'], ['settings', 'Settings']], s = '', i;
  for (i = 0; i < 4; i++) s += '<div class="ht-tab' + (i === active ? ' on' : '') + '"><span class="pill">' + icon(i === active && i === 1 ? 'heartFill' : t[i][0], 24) + '</span>' + t[i][1] + '</div>';
  return '<div class="ht-tabbar">' + s + '</div>';
}
function appbar(left, title, right) {
  return '<div class="ht-appbar">' + (left ? '<span class="ht-iconbtn">' + icon(left) + '</span>' : '<span style="width:8px"></span>') + '<h1>' + (title || '') + '</h1>' + (right || '') + '</div>';
}
function ibtn(name, cls) { return '<span class="ht-iconbtn' + (cls ? ' ' + cls : '') + '">' + icon(name) + '</span>'; }
function chip(label, on, ic) { return '<span class="ht-chip' + (on ? ' on' : '') + '">' + (on && ic !== false ? icon('check', 16) : (ic ? icon(ic, 16) : '')) + label + '</span>'; }
function btn(label, cls, ic) { return '<div class="ht-btn' + (cls ? ' ' + cls : '') + '">' + (ic ? icon(ic, 22) : '') + label + '</div>'; }
function sw(on) { return '<span class="ht-switch' + (on ? ' on' : '') + '"></span>'; }
function seg(items, on) { return '<div class="ht-seg">' + items.map(function (x, i) { return '<span class="' + (i === on ? 'on' : '') + '">' + x + '</span>'; }).join('') + '</div>'; }
function slider(v) { return '<div class="ht-slider" style="--v:' + v + '%"><i></i><b></b><u></u></div>'; }
function meta(id) { var p = PATTERNS[id]; return p.placement + ' · ' + p.difficulty + ' · ~' + p.min + ' min'; }
function card(id, o) {
  o = o || {};
  return '<div class="ht-card"><div class="ht-thumb">' + pattern(id) + (o.noHeart ? '' : '<span class="ht-heart">' + icon(o.fav ? 'heartFill' : 'heart', 20) + '</span>') + '</div><div class="ht-card-b"><div class="ht-card-t">' + (o.name || PATTERNS[id].name) + '</div><div class="ht-card-m">' + (o.meta || meta(id)) + '</div></div></div>';
}
function grid(ids, o) { return '<div class="ht-grid">' + ids.map(function (id, i) { return card(id, { fav: o && o.favs && o.favs.indexOf(i) >= 0 }); }).join('') + '</div>'; }
function li(o) {
  return '<div class="ht-li' + (o.danger ? ' danger' : '') + '">' + (o.ic ? '<span class="ic">' + icon(o.ic, 22) + '</span>' : '') + '<div class="tx"><div class="t">' + o.t + '</div>' + (o.s ? '<div class="s">' + o.s + '</div>' : '') + '</div>' + (o.v != null ? '<span class="v">' + o.v + (o.chev !== false ? icon('chevR', 18) : '') + '</span>' : '') + (o.sw != null ? sw(o.sw) : '') + (o.go ? icon('chevR', 20) : '') + '</div>';
}
function list(items) { return '<div class="ht-list">' + items.map(li).join('') + '</div>'; }
function dialog(title, text, actions) { return '<div class="ht-scrim"></div><div class="ht-dialog"><h3>' + title + '</h3><p>' + text + '</p><div class="ht-btnrow">' + actions + '</div></div>'; }
function toast(text, act, bottom) { return '<div class="ht-toast"' + (bottom != null ? ' style="bottom:' + bottom + 'px"' : '') + '>' + icon('check', 20) + '<span>' + text + '</span>' + (act ? '<span class="a">' + act + '</span>' : '') + '</div>'; }
function empty(art, title, text, action) { return '<div class="ht-empty"><div class="art">' + art + '</div><h3>' + title + '</h3><p>' + text + '</p>' + (action || '') + '</div>'; }

/* ---------- camera scene: hand on wooden table, or paper sheet ---------- */
var HAND_RECTS = '<rect x="108" y="560" width="150" height="300" rx="56"/>' +
  '<rect x="88" y="260" width="40" height="190" rx="20" transform="rotate(-12 108 440)"/>' +
  '<rect x="128" y="196" width="44" height="240" rx="22" transform="rotate(-4 150 430)"/>' +
  '<rect x="176" y="186" width="46" height="250" rx="23" transform="rotate(2 199 430)"/>' +
  '<rect x="222" y="214" width="44" height="226" rx="22" transform="rotate(9 244 430)"/>' +
  '<rect x="256" y="410" width="48" height="166" rx="24" transform="rotate(42 280 560)"/>' +
  '<rect x="84" y="380" width="196" height="246" rx="84"/>';
function skinHand(dx, dy, s, mirror) {
  var tr = 'translate(' + dx + ' ' + dy + ') scale(' + (mirror ? -s : s) + ' ' + s + ')' + (mirror ? ' translate(-360 0)' : '');
  return '<g transform="' + tr + '">' +
    '<g fill="#9C6444" stroke="#9C6444" stroke-opacity=".5" stroke-width="3">' + HAND_RECTS + '</g>' +
    '<g fill="url(#skin)">' + HAND_RECTS + '</g>' +
    '<g fill="none" stroke="#8E5A3C" stroke-opacity=".38" stroke-width="2" stroke-linecap="round">' +
    '<path d="M110 470Q170 452 236 486"/><path d="M118 520Q176 500 262 470"/><path d="M226 600Q206 540 232 470"/>' +
    '<path d="M150 300h22M196 290h22M240 316h20M110 338h20" stroke-opacity=".28"/>' +
    '</g></g>';
}
function sceneDefs() {
  return '<defs><linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6E4A33"/><stop offset=".55" stop-color="#4A2F20"/><stop offset="1" stop-color="#2E1D14"/></linearGradient>' +
    '<radialGradient id="skin" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="#E2AC86"/><stop offset=".7" stop-color="#C98D66"/><stop offset="1" stop-color="#A8704F"/></radialGradient>' +
    '<radialGradient id="glow" cx=".5" cy=".42" r=".65"><stop offset="0" stop-color="#FFE9C9" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>' +
    '<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter></defs>';
}
function woodLines() {
  var s = '', i;
  for (i = 0; i < 9; i++) s += '<path d="M-20 ' + (60 + i * 92) + 'Q180 ' + (40 + i * 92 + (i % 2 ? 18 : -14)) + ' 380 ' + (70 + i * 92) + '" stroke="#2A1A10" stroke-opacity=".16" stroke-width="' + (1 + i % 3) + '" fill="none"/>';
  return s;
}
function scene(mode, o) {
  o = o || {};
  var h = o.h || 800, inner;
  if (mode === 'paper') {
    inner = '<rect width="360" height="' + h + '" fill="url(#wood)"/>' + woodLines() +
      '<g transform="rotate(-3 180 ' + h / 2 + ')"><rect x="34" y="' + (h * 0.14 + 8) + '" width="292" height="' + (h * 0.7) + '" fill="#000" opacity=".35" filter="url(#soft)"/>' +
      '<rect x="30" y="' + h * 0.14 + '" width="300" height="' + (h * 0.7) + '" rx="3" fill="#F7F3EC"/></g>' +
      (o.drawn ? '<g transform="translate(70 ' + (h * 0.24) + ') rotate(-3 110 150)" color="#7A3B12" opacity=".9">' + pattern(o.drawn, { step: o.drawnStep || 1, width: 220, height: 293, prevOpacity: 1, stroke: 2.6 }) + '</g>' : '') +
      '<rect width="360" height="' + h + '" fill="url(#glow)"/>';
  } else {
    inner = '<rect width="360" height="' + h + '" fill="url(#wood)"/>' + woodLines() +
      '<g opacity=".45" filter="url(#soft)" transform="translate(14 22)">' + skinHand(0, h === 800 ? 30 : -30, 1, o.mirror).replace(/url\(#skin\)/g, '#000') + '</g>' +
      skinHand(0, h === 800 ? 20 : -40, 1, o.mirror) +
      (o.drawn ? '<g transform="translate(70 ' + (h === 800 ? 330 : 250) + ')" color="#6B2E0E" opacity=".85">' + pattern(o.drawn, { step: o.drawnStep || 1, width: 220, height: 293, prevOpacity: 1, stroke: 3 }) + '</g>' : '') +
      '<rect width="360" height="' + h + '" fill="url(#glow)"/>';
  }
  return '<div class="ht-scene"><svg viewBox="0 0 360 ' + h + '" preserveAspectRatio="xMidYMid slice">' + sceneDefs() + inner + '</svg></div>';
}
/* a "photo" of a finished result for galleries: pattern drawn on paper or hand */
function resultPhoto(id, kind, o) {
  o = o || {};
  var vb = '0 0 300 300', bg, art;
  if (kind === 'hand') {
    bg = '<rect width="300" height="300" fill="#5A3B28"/>';
    art = '<g transform="translate(-36 -330)">' + skinHand(0, 0, 1) + '<g transform="translate(70 330)" color="#5E260A">' + pattern(id, { width: 220, height: 293, stroke: 3 }) + '</g></g>';
  } else {
    bg = '<rect width="300" height="300" fill="#EFE6D8"/><rect x="18" y="14" width="264" height="276" rx="3" fill="#FBF8F2" transform="rotate(' + (o.rot || -2) + ' 150 150)"/>';
    art = '<g transform="translate(60 24) scale(.6)" color="#7A3B12">' + pattern(id, { width: 300, height: 400, stroke: 3 }) + '</g>';
  }
  return '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="skin" cx=".45" cy=".4" r=".8"><stop offset="0" stop-color="#E2AC86"/><stop offset=".7" stop-color="#C98D66"/><stop offset="1" stop-color="#A8704F"/></radialGradient></defs>' + bg + art + '</svg>';
}
function overlay(id, o) {
  o = o || {};
  var w = o.w || 220, p = PATTERNS[id], ratio = p.vb === '0 0 300 300' ? 1 : 4 / 3, hh = w * ratio;
  return '<div class="ht-overlay" style="left:' + (o.x != null ? o.x : (360 - w) / 2) + 'px;top:' + (o.y || 300) + 'px;width:' + w + 'px;height:' + hh + 'px;opacity:' + (o.op != null ? o.op : 0.55) + ';' + (o.flip ? 'transform:scaleX(-1)' + (o.rot ? ' rotate(' + o.rot + 'deg)' : '') + ';' : (o.rot ? 'transform:rotate(' + o.rot + 'deg);' : '')) + '">' +
    (o.grid ? gridSvg(o.color || '#FFFFFF', p.vb) : '') +
    pattern(id, { step: o.step, color: o.color || '#FFFFFF', width: w, height: hh, stroke: o.stroke || 2.4, style: 'position:absolute;inset:0' }) + '</div>';
}
function gridSvg(color, vb) {
  var W = 300, H = vb === '0 0 300 300' ? 300 : 400, d = '', i;
  for (i = 1; i < 6; i++) d += 'M' + (W * i / 6) + ' 0V' + H;
  for (i = 1; i < 8; i++) d += 'M0 ' + (H * i / 8) + 'H' + W;
  return '<svg viewBox="' + vb + '" style="position:absolute;inset:0;width:100%;height:100%;opacity:.35" fill="none" stroke="' + color + '"><path d="' + d + '" stroke-width=".8"/><path d="M' + W / 2 + ' 0V' + H + 'M0 ' + H / 2 + 'H' + W + '" stroke-width="2"/></svg>';
}
/* Screens A: brand, onboarding, library, filters, detail */
var IDS = PATTERN_ORDER;
function cap(code, name, note) { return '<b>' + code + '</b> ' + name + (note ? ' · ' + note : ''); }

function handOutline(stroke) {
  return '<g fill="currentColor" stroke="currentColor" stroke-width="' + (stroke || 3) * 2 + '" stroke-linejoin="round">' + HAND_RECTS + '</g><g fill="var(--paper-raised)" stroke="none">' + HAND_RECTS + '</g>';
}
function appIcon(size, flat) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 108 108" aria-label="Henna Trace app icon">' +
    (flat ? '' : '<rect width="108" height="108" rx="24" fill="#9A4A1C"/>') +
    '<g fill="none" stroke="#FBF6EE" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M38 86V60l-7-9a4.5 4.5 0 0 1 7-5.5l4 5V27a4.5 4.5 0 0 1 9 0v20V22a4.5 4.5 0 0 1 9 0v25V25a4.5 4.5 0 0 1 9 0v23V33a4.5 4.5 0 0 1 9 0v32c0 12-8 21-20 21z"/>' +
    '</g><g fill="none" stroke="#F2C063" stroke-width="2" stroke-linecap="round">' +
    petals(58, 66, 4.5, 13, 8, 16).replace('<path', '<path') + '</g><circle cx="58" cy="66" r="2.2" fill="#F2C063"/>' +
    '<g fill="#F2C063">' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var p = pol(58, 66, 17, a + 22.5); return '<circle cx="' + f1(p[0]) + '" cy="' + f1(p[1]) + '" r="1.3"/>'; }).join('') + '</g></svg>';
}

var S = {};

S.brand = function () {
  var splash = '<div class="ht-phone" style="background:#9A4A1C;color:#FBF6EE">' + statusBar('light') +
    '<div class="ht-body" style="align-items:center;justify-content:center;gap:18px">' +
    '<div style="position:absolute;inset:0;color:#F2C063;opacity:.16;display:grid;place-items:center">' + pattern('palm-bridal-01', { width: 340 }) + '</div>' +
    '<div style="position:relative;filter:drop-shadow(0 10px 24px rgba(0,0,0,.25))">' + appIcon(112) + '</div>' +
    '<div style="position:relative;font:600 34px/40px var(--font-display)">Henna Trace</div>' +
    '<div style="position:relative;font:500 15px/20px var(--font-sans);opacity:.85">Pick a design, prop your phone, trace it.</div></div>' + homeBar('') + '</div>';
  var sizes = '<div class="ht-kit-box" style="width:420px"><div class="ht-kit-lbl">App icon · adaptive (Android) / iOS</div><div style="display:flex;gap:22px;align-items:flex-end">' +
    appIcon(108) + appIcon(72) + appIcon(48) + '<div style="width:48px;height:48px;border-radius:50%;overflow:hidden">' + appIcon(48) + '</div></div>' +
    '<div class="ht-help">108 / 72 / 48 px. Bàn tay mở + hoa sen nghệ trên nền henna #9A4A1C. Vẫn đọc rõ ở 48 px; mặt nạ tròn Android giữ trọn bàn tay.</div>' +
    '<div class="ht-kit-lbl" style="margin-top:8px">Monochrome (themed icon)</div><div style="display:flex;gap:16px"><div style="width:72px;height:72px;border-radius:22px;background:#E8DCCB;color:#2A1A10;display:grid;place-items:center">' + appIcon(64, true).replace(/#FBF6EE|#F2C063/g, '#2A1A10') + '</div><div style="width:72px;height:72px;border-radius:22px;background:#2A1A10;display:grid;place-items:center">' + appIcon(64, true).replace(/#FBF6EE|#F2C063/g, '#F3E9DD') + '</div></div></div>';
  return board([shot('<b>Splash</b> · nền henna, hiện ≤ 1 s', splash), shot('<b>App icon</b>', sizes)]);
};

function onbIllo(n) {
  if (n === 1) return '<svg viewBox="0 0 360 420" width="300" height="350" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' +
    '<g transform="translate(66 66) scale(.42)">' + handOutline(6) + '<g transform="translate(70 330)">' + pattern('palm-lotus-01', { width: 220, height: 293, stroke: 5 }) + '</g></g>' +
    '<path d="M248 70h70l-8 120a8 8 0 0 1-8 7h-38a8 8 0 0 1-8-7z" fill="var(--paper-raised)"/><path d="M252 112h62" opacity=".5"/>' +
    '<rect x="150" y="34" width="186" height="38" rx="8" fill="var(--paper-raised)" transform="rotate(-4 243 53)"/><circle cx="168" cy="54" r="5" fill="currentColor" stroke="none"/>' +
    '<path d="M168 80v70" stroke-dasharray="3 8" opacity=".6"/><path d="M158 150l10 12 10-12" opacity=".6"/></svg>';
  if (n === 3) return '<svg viewBox="0 0 200 200" width="190" height="190" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="100" cy="100" r="78" stroke-dasharray="2 7"/>' + leaf(100, 160, 78, -90, true) + leaf(100, 132, 50, -138) + leaf(100, 132, 50, -42) + leaf(100, 104, 34, -150) + leaf(100, 104, 34, -30) + dotRing(100, 100, 92, 24, 2) + '</svg>';
  return '';
}
function onbPage(n) {
  var top = '<div class="ht-appbar" style="justify-content:flex-end;padding-right:8px">' + (n < 3 ? '<span class="ht-lnk" style="height:48px;padding:0 12px">Skip</span>' : '<span style="height:48px"></span>') + '</div>';
  var body;
  if (n === 1) body = '<div style="flex:1;display:grid;place-items:center;color:var(--pattern-ink)"><div style="width:300px;height:330px;border-radius:40px;background:var(--paper-sunken);display:grid;place-items:center;overflow:hidden">' + onbIllo(1) + '</div></div>' +
    '<div style="padding:0 28px;text-align:center"><div class="display">Trace henna like a pro</div><p class="ht-p" style="margin-top:10px">Pick a design. Prop your phone. Follow the lines.</p></div>';
  if (n === 2) body = '<div style="padding:8px 28px 0"><div class="display">Set up in 10 seconds</div></div>' +
    '<ul class="ht-bul" style="padding:28px 24px 0;gap:22px">' +
    '<li><span class="dotc" style="width:48px;height:48px">' + icon('glass', 24) + '</span><span><b style="display:block;font-weight:600">Stand your phone on a glass or stand</b><span style="color:var(--ink-muted)">About 25–35 cm above your hand</span></span></li>' +
    '<li><span class="dotc" style="width:48px;height:48px">' + icon('sun', 24) + '</span><span><b style="display:block;font-weight:600">Good light, no glare</b><span style="color:var(--ink-muted)">Daylight from the side works best</span></span></li>' +
    '<li><span class="dotc" style="width:48px;height:48px">' + icon('lock', 24) + '</span><span><b style="display:block;font-weight:600">Lock the screen so nothing moves</b><span style="color:var(--ink-muted)">Hold the lock for 2 s to unlock</span></span></li></ul>' +
    '<div style="flex:1"></div><div style="margin:0 24px 8px" class="ht-note"><span class="ic">' + icon('camera', 20) + '</span><span>We’ll ask for the camera when you start tracing.</span></div>';
  if (n === 3) body = '<div style="display:grid;place-items:center;color:var(--leaf);padding-top:4px">' + onbIllo(3) + '</div>' +
    '<div style="padding:8px 28px 0"><div class="display" style="text-align:center">Natural henna only</div></div>' +
    '<ul class="ht-bul" style="padding:20px 28px 0;gap:14px">' +
    '<li><span style="color:var(--henna-text)">' + icon('check', 22) + '</span><span>Use natural henna — it stains orange-brown.</span></li>' +
    '<li><span style="color:var(--danger-text)">' + icon('alert', 22) + '</span><span>Avoid “black henna”. It may contain PPD, which can cause serious reactions.</span></li>' +
    '<li><span style="color:var(--henna-text)">' + icon('clock', 22) + '</span><span>Patch test a small dot and wait 24–48 hours.</span></li></ul>' +
    '<div style="text-align:center;margin-top:14px"><span class="ht-lnk">More safety tips ' + icon('chevR', 16) + '</span></div><div style="flex:1"></div>';
  var foot = '<div style="padding:16px 24px 18px;display:flex;flex-direction:column;gap:18px;flex:none"><div class="ht-dots">' + [1, 2, 3].map(function (i) { return '<i class="' + (i === n ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
    btn(n === 3 ? 'Start browsing designs' : 'Next') + '</div>';
  return phone({ body: top + '<div style="flex:1;display:flex;flex-direction:column;min-height:0">' + body + '</div>' + foot });
}
S.onboarding = function () {
  return board([shot(cap('S-01', 'Onboarding 1/3', '"Skip" góc phải'), onbPage(1)), shot(cap('S-01', 'Onboarding 2/3'), onbPage(2)), shot(cap('S-01', 'Onboarding 3/3', 'an toàn henna'), onbPage(3)),
    shot(cap('S-01', 'Onboarding 1/3', 'Dark'), onbPage(1).replace('class="ht-phone"', 'class="ht-phone" data-theme="dark"'))]);
};

function filterChip() { return '<span class="ht-chip">' + icon('filters', 18) + 'Filters<span class="ht-badge">3</span></span>'; }
function libTop(o) {
  o = o || {};
  return '<div class="ht-bigtitle" style="margin-top:6px">Henna Trace</div>' +
    '<div class="ht-search' + (o.q ? ' typed' : '') + '">' + icon('search', 22) + '<span>' + (o.q || 'Search designs (lotus, paisley…)') + '</span>' + (o.q ? ibtn('close') : '') + '</div>' +
    '<div class="ht-chips" style="margin-top:14px">' + (o.filtered ? filterChip() : '<span class="ht-chip">' + icon('filters', 18) + 'Filters</span>') +
    chip('All', !o.placement, false) + chip('Palm', o.placement === 'palm') + chip('Back of hand') + chip('Finger') + '</div>';
}
function occCard(o) {
  o = o || {};
  return '<div class="ht-occ"><div class="art">' + pattern(o.art || 'palm-bridal-01', { width: 190, height: 200, stroke: 2 }) + '</div><div style="position:relative"><div class="ov">' + (o.ov || 'Now in season') + '</div><h3>' + (o.title || 'Wedding season is here') + '</h3></div><span class="go" style="position:relative">' + (o.cta || 'See 14 designs') + icon('chevR', 16) + '</span></div>';
}
function ownCard() { return '<div class="ht-rowcard"><span class="tile">' + icon('imagePlus', 24) + '</span><div class="tx"><b>Trace your own image</b><span>Turn a photo or drawing into lines</span></div><span style="color:var(--ink-muted)">' + icon('chevR', 20) + '</span></div>'; }
function colls() {
  var c = [['Wedding', 'palm-bridal-01'], ['Eid', 'back-eid-01'], ['Diwali', 'palm-diya-01'], ['Karva Chauth', 'wrist-peacock-01']];
  return '<div class="ht-colls">' + c.map(function (x) { return '<div class="ht-coll"><div class="ht-thumb">' + pattern(x[1]) + '</div><b>' + x[0] + '</b></div>'; }).join('') + '</div>';
}
function libHome(theme) {
  return phone({ theme: theme, tab: 0, body: '<div class="ht-fill">' + libTop() + '<div style="height:16px"></div>' + occCard() + '<div style="height:12px"></div>' + ownCard() +
    '<div class="ht-sec"><h2>Collections</h2></div>' + colls() +
    '<div class="ht-sec"><h2>All designs · 48</h2><span class="lnk">Featured' + icon('chevD', 16) + '</span></div>' + grid(IDS.slice(0, 2), { favs: [0] }) + '</div>' });
}
S.library = function () {
  var scrolled = phone({ tab: 0, body: '<div class="ht-fill"><div class="ht-sec" style="margin-top:8px"><h2>All designs · 48</h2><span class="lnk">Featured' + icon('chevD', 16) + '</span></div>' + grid(IDS.slice(0, 6), { favs: [0, 3] }) + '</div>',
    overlay: toast('Added to Favorites', null, 92) });
  var emptyQ = phone({ tab: 0, body: '<div class="ht-fill">' + libTop({ q: 'peacock gold', filtered: true }) +
    empty(pattern('palm-lotus-01', { width: 96, height: 128 }), 'No designs match', 'Try fewer filters or a different word.', '<div class="ht-btn sec auto">Clear all</div>') + '</div>' });
  return board([shot(cap('S-02', 'Library', 'Light · đầu trang, mùa cưới'), libHome()), shot(cap('S-02', 'Library', 'cuộn xuống lưới + toast yêu thích'), scrolled),
    shot(cap('S-02', 'Library', 'Dark'), libHome('dark')), shot(cap('S-02', 'Library', 'rỗng: tìm + lọc không ra'), emptyQ)]);
};
S.collection = function () {
  function coll(theme) {
    return phone({ theme: theme, tab: 0, body: appbar('back', '', ibtn('sort')) + '<div class="ht-fill"><div class="ht-bigtitle" style="margin-top:0">Wedding<small>Bold, full-hand bridal designs for the big day</small></div>' +
      '<div class="ht-sec" style="margin-top:6px"><h2>14 designs</h2><span class="lnk">Featured' + icon('chevD', 16) + '</span></div>' + grid(['palm-bridal-01', 'palm-lotus-01', 'back-paisley-01', 'foot-moroccan-01', 'finger-jaal-01', 'palm-diya-01'], { favs: [1] }) + '</div>' });
  }
  var hero = function () {
    return phone({ tab: 0, body: '<div class="ht-fill"><div class="ht-bigtitle" style="margin-top:6px">Henna Trace</div><div class="ht-search">' + icon('search', 22) + '<span>Search designs (lotus, paisley…)</span></div><div style="height:16px"></div>' +
      occCard({ ov: 'Coming up', title: 'Diwali · in 12 days', cta: 'See 10 designs', art: 'palm-diya-01' }) + '<div style="height:12px"></div>' +
      occCard({ ov: 'Coming up', title: 'Karva Chauth · in 1 day', cta: 'See 9 designs', art: 'wrist-peacock-01' }).replace('class="ht-occ"', 'class="ht-occ" style="background:var(--turmeric);color:var(--on-turmeric)"').replace('class="go"', 'class="go" style="background:var(--on-turmeric);color:var(--turmeric)"').replace('class="art"', 'class="art" style="color:var(--on-turmeric);opacity:.3"') + '<div class="ht-help" style="margin:10px 20px 0">Biến thể thẻ dịp: henna (mặc định) · nghệ khi dịp ≤ 3 ngày.</div></div>' });
  };
  return board([shot(cap('S-02a', 'Collection · Wedding'), coll()), shot(cap('S-02a', 'Collection', 'Dark'), coll('dark')), shot(cap('S-02', 'Thẻ dịp', '"Coming up · in N days"'), hero())]);
};

function filterSheet() {
  function grp(t, items, on) { return '<div style="margin-bottom:18px"><div class="heading" style="margin-bottom:10px">' + t + '</div><div class="ht-chips wrap">' + items.map(function (x, i) { return chip(x, on.indexOf(i) >= 0); }).join('') + '</div></div>'; }
  return '<div class="ht-scrim"></div><div class="ht-sheet" style="top:96px"><div class="ht-grab"></div><div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px"><h3 style="margin:0">Filters</h3>' + ibtn('close') + '</div>' +
    '<div style="flex:1;overflow:hidden">' + grp('Placement', ['Palm', 'Back of hand', 'Finger', 'Wrist', 'Foot'], [0, 3]) + grp('Difficulty', ['Easy', 'Medium', 'Hard'], [0]) + grp('Style', ['Arabic', 'Indian', 'Pakistani', 'Moroccan', 'Minimal'], []) + grp('Occasion', ['Wedding', 'Eid', 'Diwali', 'Karva Chauth', 'Everyday'], []) + '</div>' +
    '<div style="display:flex;align-items:center;gap:12px;padding:12px 0 8px;border-top:1px solid var(--line);margin:0 -16px;padding-left:16px;padding-right:16px"><span class="ht-lnk" style="height:48px;padding:0 8px">Clear all</span><div class="ht-btn" style="flex:1">Show 14 designs</div></div>' + homeBar() + '</div>';
}
S.filters = function () {
  var base = '<div class="ht-fill">' + libTop({ filtered: true }) + '<div style="height:16px"></div>' + occCard() + '</div>';
  var sort = phone({ tab: 0, body: '<div class="ht-fill"><div class="ht-sec" style="margin-top:8px"><h2>All designs · 48</h2><span class="lnk">Featured' + icon('chevD', 16) + '</span></div>' + grid(IDS.slice(0, 6)) + '</div>',
    overlay: '<div class="ht-menu" style="right:16px;top:92px"><div class="on">' + icon('check', 20) + 'Featured</div><div><span style="width:20px"></span>Easiest first</div><div><span style="width:20px"></span>Quickest</div></div>' });
  var filtered = phone({ tab: 0, body: '<div class="ht-fill"><div class="ht-chips" style="margin-top:8px">' + filterChip() + chip('Palm', true) + chip('Wrist', true) + chip('Easy', true) + '</div>' +
    '<div class="ht-sec"><h2>14 designs</h2><span class="lnk">Clear all</span></div>' + grid(['palm-lotus-01', 'wrist-dots-01', 'palm-diya-01', 'wrist-peacock-01']) + '</div>' });
  return board([shot(cap('S-03', 'Filters sheet', 'AND giữa nhóm, OR trong nhóm'), phone({ tab: 0, body: base, overlay: filterSheet() })), shot(cap('S-02', 'Sort menu', '3 lựa chọn'), sort), shot(cap('S-02', 'Đã lọc', 'chip vàng nghệ'), filtered)]);
};

function detailTop(id, o) {
  o = o || {};
  var p = PATTERNS[id];
  return '<div style="position:relative;height:' + (o.h || 330) + 'px;flex:none;aspect-ratio:auto;width:100%" class="ht-thumb">' +
    (o.step ? pattern(id, { step: o.step, width: 230, height: 300 }) : pattern(id, { width: 230, height: 300 })) +
    '<div style="position:absolute;left:4px;right:4px;top:0;display:flex;justify-content:space-between">' + ibtn('back') + '<span style="display:flex">' + ibtn(o.fav ? 'heartFill' : 'heart', 'accent') + ibtn('more') + '</span></div>' +
    (o.step ? '<div style="position:absolute;left:16px;right:16px;bottom:12px;display:flex;align-items:center;justify-content:space-between"><span class="ht-tag" style="background:var(--paper-raised)">Step ' + o.step + ' of ' + p.steps.length + ' · ' + p.steps[o.step - 1].name + '</span><div class="ht-dots">' + p.steps.map(function (s, i) { return '<i class="' + (i === o.step - 1 ? 'on' : '') + '"></i>'; }).join('') + '</div></div>'
      : '<span class="ht-tag" style="position:absolute;right:16px;bottom:12px;background:var(--paper-raised);height:40px;padding:0 14px">' + icon('steps', 18) + 'Steps</span>') + '</div>';
}
function detailInfo(id) {
  var p = PATTERNS[id];
  return '<div style="padding:16px 16px 0"><div class="title ht-dtitle">' + p.name + '</div><div class="ht-chips wrap" style="margin-top:10px;gap:6px"><span class="ht-tag">' + icon('hand', 16) + p.placement + '</span><span class="ht-tag">' + p.difficulty + '</span><span class="ht-tag">' + icon('clock', 16) + '~' + p.min + ' min</span><span class="ht-tag">' + icon('steps', 16) + p.steps.length + ' steps</span></div>' +
    '<p class="ht-p" style="margin-top:10px">' + p.styles + ' · ' + p.occasions + '</p></div>';
}
function detailActions() {
  return '<div class="ht-btns" style="padding:18px 16px 0">' + btn('Trace on hand', '', 'hand') + btn('Practice on paper', 'sec', 'paper') + btn('Lightbox (no camera)', 'ghost', 'lightbox') + '</div>';
}
function detail(theme, id) {
  return phone({ theme: theme, body: '<div class="ht-fill">' + detailTop(id, { fav: true }) + detailInfo(id) + detailActions() + '</div>' });
}
S.detail = function () {
  var id = 'palm-lotus-01';
  var lower = phone({ body: '<div class="ht-appbar">' + ibtn('back') + '<h1>Lotus Palm Bloom</h1>' + ibtn('heartFill', 'accent') + '</div><div class="ht-fill" style="padding:0 16px">' +
    btn('Trace on hand', '', 'hand') + '<div style="height:10px"></div>' + btn('Practice on paper', 'sec', 'paper') + '<div style="height:4px"></div>' + btn('Lightbox (no camera)', 'ghost', 'lightbox') +
    '<div class="ht-li" style="padding:0;margin-top:6px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)"><span class="ic">' + icon('hand', 22) + '</span><div class="tx"><div class="t">Drawing on</div><div class="s">Flips the design for your left hand</div></div><span class="v">Right hand' + icon('chevD', 18) + '</span></div>' +
    '<div class="heading" style="margin:20px 0 10px">Tips for this design</div><ul class="ht-bul">' +
    '<li><span class="dotc">1</span><span>Start with the outline, then fill the petals.</span></li><li><span class="dotc">2</span><span>Keep the cone moving — short, steady strokes.</span></li><li><span class="dotc">3</span><span>Add dots last so you don’t smudge them.</span></li></ul>' +
    '<div class="ht-sec" style="padding:0;margin:22px 0 10px"><h2>Your results (2)</h2><span class="lnk">See all</span></div><div style="display:flex;gap:8px"><div class="ht-photo" style="width:96px;height:96px;border-radius:12px">' + resultPhoto(id, 'paper') + '</div><div class="ht-photo" style="width:96px;height:96px;border-radius:12px">' + resultPhoto(id, 'hand') + '<span class="ht-vbadge">' + icon('play', 10) + '0:21</span></div></div>' +
    '<p class="ht-help" style="margin:20px 0 0">Design: Henna Trace original · <span class="ht-lnk" style="font-size:13px">Free for personal henna</span></p></div>' });
  return board([shot(cap('S-04', 'Pattern detail', 'Light'), detail(null, id)), shot(cap('S-04', 'Pattern detail', 'cuộn: tay vẽ, mẹo, kết quả'), lower),
    shot(cap('S-04', 'Steps', 'xem từng bước, nét bước trước mờ 50 %'), phone({ body: '<div class="ht-fill">' + detailTop('palm-bridal-01', { step: 3, h: 360 }) + detailInfo('palm-bridal-01') + detailActions() + '</div>' })),
    shot(cap('S-04', 'Pattern detail', 'Dark'), detail('dark', 'back-paisley-01'))]);
};
/* Screens B: Trace, Lightbox, Import, Save result, Timelapse */
function tTop(name, mode, o) {
  o = o || {};
  return '<div class="ht-tbar">' + ibtn('back') + '<span class="nm">' + name + '</span><div class="ht-tseg' + (o.dimSeg ? ' dim' : '') + '"><span class="' + (mode === 'hand' ? 'on' : '') + '">' + icon('hand', 16) + 'Hand</span><span class="' + (mode === 'paper' ? 'on' : '') + '">' + icon('paper', 16) + 'Paper</span></div>' + ibtn('more') + '</div>';
}
function tCol(o) {
  o = o || {};
  var top = o.top || 150;
  var flashZoom = (o.noFlash ? '' : '<span class="ht-tbtn">' + icon(o.flashOn ? 'flash' : 'flashOff', 22) + '</span>') + '<span class="ht-tbtn' + (o.rec ? ' dim' : '') + '">' + (o.zoom || '1×') + '</span>';
  var rest = '<span class="ht-tbtn' + (o.flip ? ' on' : '') + (o.rec ? ' dim' : '') + '">' + icon('flip', 22) + '</span>' +
    '<span class="ht-tbtn' + (o.grid ? ' on' : '') + '">' + icon('grid', 22) + '</span>' +
    '<span class="ht-tbtn"><span class="sw" style="background:' + (o.color || '#FFFFFF') + '"></span></span>' +
    '<span class="ht-tbtn' + (o.pin ? ' on' : '') + '">' + icon('pin', 22) + '</span>' +
    '<span class="ht-tbtn">' + icon('lock', 22) + '</span>';
  if (o.compact) return '<div style="position:absolute;left:10px;top:92px;display:flex;gap:6px;z-index:4">' + flashZoom + '</div><div class="ht-tcol" style="top:92px;gap:4px"><span class="ht-tbtn">' + icon('eyeOff', 22) + '</span>' + rest + '</div>';
  return '<span class="ht-tbtn" style="position:absolute;right:10px;top:94px;z-index:4">' + icon('eyeOff', 22) + '</span>' +
    '<div class="ht-tcol" style="top:' + top + 'px">' + flashZoom + rest + '</div>';
}
function tBottom(id, o) {
  o = o || {};
  var p = PATTERNS[id], st = o.step || 1, n = p.steps.length;
  return '<div class="ht-tbottom"><div class="ht-op"><span>' + icon('eye', 22) + '</span>' + slider(o.op || 55) + '<span class="pc">' + (o.op || 55) + '%</span></div>' +
    (n > 1 ? '<div class="ht-steprow">' + ibtn('chevL') + '<span class="lb">Step ' + st + ' of ' + n + ' · ' + p.steps[st - 1].name + '</span>' + ibtn('chevR') + '<span class="all' + (o.all ? ' on' : '') + '">All</span></div>' : '') +
    '<div class="ht-caprow">' + (o.rec ? '<span style="display:flex;gap:10px"><span class="ht-tl" style="box-shadow:none">' + icon('pause', 24) + '</span><span class="ht-tl" style="box-shadow:none">' + icon('stop', 24) + '</span></span>' : '<span class="ht-tl"><i></i></span>') +
    '<span class="ht-shutter"><i></i></span><span class="ht-last">' + (o.last ? resultPhoto('back-leaf-01', 'paper') : icon('image', 22)) + '</span></div></div>';
}
function traceScreen(o) {
  o = o || {};
  var id = o.id || 'palm-lotus-01', mode = o.mode || 'hand';
  var body = scene(mode === 'paper' ? 'paper' : 'hand', { drawn: o.drawn ? id : null, drawnStep: o.drawnStep, mirror: o.mirror }) +
    overlay(id, { step: o.all ? null : (o.step || 1), op: (o.op || (mode === 'paper' ? 75 : 55)) / 100, color: o.color || (mode === 'paper' ? '#1A1A1A' : '#FFFFFF'), y: mode === 'paper' ? 210 : 330, w: 220, grid: o.grid, flip: o.flip });
  if (o.locked) {
    return phone({ raw: true, cls: 'ht-trace', body: statusBar('light') + body + '<span class="ht-lockfab">' + (o.ring ? '<svg class="ring" viewBox="0 0 68 68"><circle cx="34" cy="34" r="31" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="4"/><circle cx="34" cy="34" r="31" fill="none" stroke="#F2C063" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + f1(2 * Math.PI * 31 * o.ring) + ' 400" transform="rotate(-90 34 34)"/></svg>' : '') + icon('lock', 24) + '</span>' + (o.overlay || '') + homeBar('light') });
  }
  if (o.hidden) {
    return phone({ raw: true, cls: 'ht-trace', body: statusBar('light') + body + '<span class="ht-tbtn" style="position:absolute;right:12px;top:44px;z-index:4;opacity:.75">' + icon('eye', 22) + '</span>' + homeBar('light') });
  }
  return phone({ raw: true, cls: 'ht-trace', body: statusBar('light').replace('class="ht-sb light"', 'class="ht-sb light" style="position:absolute;top:0;left:0;right:0"') + body + tTop(PATTERNS[id].name, mode, { dimSeg: o.rec }) + tCol({ pin: o.pin || o.rec, grid: o.grid, flip: o.flip, color: o.color, rec: o.rec, zoom: o.zoom, compact: o.compact }) + tBottom(id, { step: o.step || 1, op: o.op || (mode === 'paper' ? 75 : 55), all: o.all, rec: o.rec, last: o.last }) + (o.overlay || '') + homeBar('light') });
}
S.trace = function () {
  return board([
    shot(cap('S-05', 'Trace · On hand', 'nét trắng 55 %, bước 2/3'), traceScreen({ step: 2, last: true })),
    shot(cap('S-05', 'Trace · On paper', 'nét đen 75 %, bảng 4 màu nét'), traceScreen({ mode: 'paper', id: 'back-leaf-01', step: 2, drawn: true, drawnStep: 1, color: '#1A1A1A', last: true,
      overlay: '<div class="ht-pal" style="right:66px;top:342px"><i style="background:#1A1A1A" class="on"></i><i style="background:#FFFFFF"></i><i style="background:#7A3B12"></i><i style="background:#C62828"></i></div>' })),
    shot(cap('S-05', 'Hide controls', 'chỉ còn mẫu + nút Show mờ'), traceScreen({ step: 2, hidden: true })),
    shot(cap('S-05', 'Khoá màn', 'giữ ổ khoá 2 s · vòng tiến độ'), traceScreen({ step: 2, locked: true, ring: 0.62, overlay: '<div class="ht-ttoast" style="bottom:110px">Hold the lock to unlock</div>' }))
  ]);
};
S.traceStates = function () {
  function st(art, title, text, btns) { return phone({ raw: true, cls: 'ht-trace', body: statusBar('light') + '<div class="ht-tstate"><div class="art">' + art + '</div><h3>' + title + '</h3><p>' + text + '</p><div class="ht-btns" style="width:100%">' + btns + '</div></div><span class="ht-iconbtn" style="position:absolute;left:6px;top:40px;z-index:8;color:#F3E9DD">' + icon('back') + '</span>' + homeBar('light') }); }
  var perm = st(icon('camera', 44), 'Show the design over your hand', 'Henna Trace needs your camera to show the design over your hand. Photos stay on your phone.', btn('Allow camera'));
  var off = st(icon('eyeOff', 44), 'Camera is off', 'Turn on camera access in Settings to trace on your hand or paper.', btn('Open settings') + btn('Use Lightbox instead', 'ghost', 'lightbox'));
  var busy = st(icon('alert', 44), 'Camera unavailable', 'Close other camera apps and try again.', btn('Try again', '', 'rotate'));
  var rec = traceScreen({ step: 2, rec: true, drawn: true, drawnStep: 1, overlay: '<div class="ht-rec"><i></i>03:24</div><div class="ht-ttoast" style="top:150px">Stop recording to change this</div>' });
  var paused = traceScreen({ step: 2, pin: true, drawn: true, drawnStep: 1, overlay: '<div class="ht-tbanner">' + icon('pause', 20) + 'Recording paused<span class="b">' + icon('play', 14) + 'Resume</span></div>' });
  var first = traceScreen({ step: 1, overlay: '<div class="ht-scrim" style="background:rgba(0,0,0,.35);z-index:5"></div><div class="ht-tcard ar-n" style="left:14px;right:68px;top:150px"><b>' + '<span style="color:#5E6B3A;display:inline-flex;vertical-align:-4px;margin-right:6px">' + icon('shield', 20) + '</span>Natural henna only · Patch test first</b>Avoid “black henna”. Try a small dot and wait 24–48 hours before a full design.<div class="act"><span>Got it</span></div></div>' });
  var coach = traceScreen({ step: 1, overlay: '<div class="ht-tcard ar-b" style="left:30px;right:70px;top:236px;text-align:center"><b>Pinch to resize · Twist to rotate</b>Double-tap to reset<div style="display:flex;justify-content:center;gap:12px;margin-top:8px;color:#9A4A1C">' + icon('pinch', 26) + icon('rotate', 26) + '</div></div>' +
    '<div class="ht-tcard ar-r" style="right:68px;top:436px;width:170px"><b>Pin the design</b>so it can’t move</div><div class="ht-tbtn on" style="position:absolute;right:10px;top:430px;z-index:7;box-shadow:0 0 0 4px rgba(242,192,99,.45)">' + icon('pin', 22) + '</div>' });
  var focus = traceScreen({ step: 3, op: 70, overlay: '<div class="ht-focus" style="left:150px;top:470px"></div><div class="ht-aelabel" style="left:154px;top:446px">AE/AF LOCK</div>' });
  return board([shot(cap('S-05', 'Xin quyền camera', 'lần đầu'), perm), shot(cap('S-05', 'Từ chối quyền'), off), shot(cap('S-05', 'Camera bận / lỗi'), busy),
    shot(cap('S-05', 'Đang quay timelapse', 'ghim tự bật; Hand|Paper, lật, zoom bị khoá'), rec), shot(cap('S-05', 'Tạm dừng do ra nền'), paused),
    shot(cap('S-05', 'Lần đầu On hand', 'thẻ an toàn, không chặn'), first), shot(cap('S-05', 'Coach marks', '1 lần'), coach), shot(cap('S-05', 'Giữ 1 s', 'khoá lấy nét + phơi sáng'), focus)]);
};

function lightbox(o) {
  o = o || {};
  var id = o.id || 'back-paisley-01', p = PATTERNS[id], st = o.step || 2;
  var stroke = { Thin: 1.6, Normal: 2.4, Bold: 3.6 }[o.weight || 'Normal'];
  var pat = '<div style="flex:1;display:grid;place-items:center;position:relative">' + (o.grid ? '<div style="position:absolute;width:280px;height:373px">' + gridSvg('#1A1A1A', p.vb) + '</div>' : '') + pattern(id, { step: st, color: '#1A1A1A', width: 280, height: 373, stroke: stroke, prevOpacity: 0.5 }) + '</div>';
  if (o.locked) return phone({ cls: 'ht-lightbox', theme: 'light', raw: true, body: statusBar('ink') + pat + '<span class="ht-lockfab" style="background:rgba(42,26,16,.12);color:rgba(42,26,16,.55)">' + icon('lock', 24) + '</span>' + homeBar('') });
  return phone({ cls: 'ht-lightbox', theme: 'light', raw: true, body: statusBar('ink') + '<div class="ht-lbar">' + ibtn('back') + '<span class="nm">' + p.name + '</span>' + ibtn('more') + '</div>' + pat +
    '<div class="ht-lbottom"><div class="ht-lsteps">' + ibtn('chevL') + '<span class="lb">Step ' + st + ' of ' + p.steps.length + ' · ' + p.steps[st - 1].name + '</span>' + ibtn('chevR') + '</div>' +
    '<div style="display:flex;align-items:center;gap:8px"><span class="ht-lbtn">' + icon('flip', 22) + '</span><span class="ht-lbtn' + (o.grid ? ' on' : '') + '">' + icon('grid', 22) + '</span><div class="ht-lseg" style="flex:1">' + ['Thin', 'Normal', 'Bold'].map(function (w) { return '<span class="' + (w === (o.weight || 'Normal') ? 'on' : '') + '" style="flex:1;justify-content:center">' + w + '</span>'; }).join('') + '</div><span class="ht-lbtn">' + icon('lock', 22) + '</span></div></div>' + (o.overlay || '') + homeBar('') });
}
S.lightbox = function () {
  var tip = lightbox({ overlay: '<div class="ht-scrim" style="background:rgba(42,26,16,.35)"></div><div class="ht-dialog" style="text-align:center"><div style="width:72px;height:72px;border-radius:50%;background:#F3E0D0;color:#9A4A1C;display:grid;place-items:center;margin:0 auto 14px">' + icon('paper', 34) + '</div><h3 style="color:#2A1A10">Trace through paper</h3><p style="color:#6E5646">Place thin paper over the screen and trace. Lock the screen first so touches don’t move the design.</p><div class="ht-btns">' + btn('Lock screen', '', 'lock').replace('ht-btn"', 'ht-btn" style="background:#9A4A1C;color:#fff"') + btn('Got it', 'ghost').replace('ht-btn ghost"', 'ht-btn ghost" style="color:#9A4A1C"') + '</div></div>' });
  return board([shot(cap('S-06', 'Lightbox', 'nền trắng, sáng tối đa, nét đen 100 %'), lightbox()), shot(cap('S-06', 'Lightbox', 'lưới + nét Bold'), lightbox({ grid: true, weight: 'Bold', step: 3 })),
    shot(cap('S-06', 'Lần đầu', 'hướng dẫn đặt giấy'), tip), shot(cap('S-06', 'Khoá màn'), lightbox({ locked: true, step: 3 }))]);
};

function stepper(n) {
  var names = ['Choose', 'Crop', 'Make lines'], s = '', i;
  for (i = 0; i < 3; i++) s += (i ? '<hr>' : '') + '<span class="s' + (i + 1 === n ? ' on' : (i + 1 < n ? ' done' : '')) + '"><i>' + (i + 1 < n ? icon('check', 14) : i + 1) + '</i>' + (i + 1 === n ? names[i] : '') + '</span>';
  return '<div class="ht-stepper" style="height:44px">' + s + '</div>';
}
function srcPhoto(lines, inv) {
  /* a sketched rangoli drawing on notebook paper */
  var art = '<g transform="translate(40 40)" color="' + (lines ? (inv ? '#FFFFFF' : '#1A1A1A') : '#5A4636') + '">' + pattern('palm-diya-01', { width: 200, height: 266, stroke: lines ? 2.2 : 3 }) + '</g>';
  var bg = lines ? (inv ? '<rect width="280" height="346" fill="#1A1A1A"/>' : '<rect width="280" height="346" fill="#FFFFFF"/>') :
    '<rect width="280" height="346" fill="#E7DCCB"/><rect x="10" y="8" width="262" height="330" fill="#F8F3E8" transform="rotate(-1.5 140 173)"/>' + [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return '<path d="M10 ' + (i * 32) + 'H272" stroke="#9FB7CF" stroke-opacity=".5"/>'; }).join('');
  return '<svg viewBox="0 0 280 346" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">' + bg + art + '</svg>';
}
S.import = function () {
  var a = phone({ body: appbar('back', 'Import your image') + stepper(1) + '<div class="ht-fill" style="padding:24px 16px 0;display:flex;flex-direction:column;gap:12px">' +
    '<div class="ht-big"><span class="tile">' + icon('image', 28) + '</span><div><b>Choose from photos</b><span>Pick a drawing, a stencil or a henna photo</span></div></div>' +
    '<div class="ht-big"><span class="tile">' + icon('camera', 28) + '</span><div><b>Take a photo</b><span>Snap a sketch on paper</span></div></div>' +
    '<div class="ht-note" style="margin-top:6px"><span class="ic">' + icon('shield', 20) + '</span><span>No photo-library permission needed. Your image stays on this phone.</span></div>' +
    '<div style="flex:1;display:grid;place-items:center;color:var(--pattern-ink);opacity:.5">' + pattern('back-leaf-01', { width: 120, height: 160 }) + '</div></div>' });
  var b = phone({ body: appbar('back', 'Crop') + stepper(2) + '<div class="ht-fill" style="padding:16px;display:flex;flex-direction:column;gap:14px">' +
    '<div style="position:relative;height:420px;border-radius:16px;overflow:hidden;background:#1A1410">' + srcPhoto() +
    '<div style="position:absolute;left:34px;top:46px;right:34px;bottom:46px;box-shadow:0 0 0 999px rgba(0,0,0,.5);border:2px solid #FFFFFF"><span style="position:absolute;left:-4px;top:-4px;width:22px;height:22px;border-left:4px solid #fff;border-top:4px solid #fff"></span><span style="position:absolute;right:-4px;top:-4px;width:22px;height:22px;border-right:4px solid #fff;border-top:4px solid #fff"></span><span style="position:absolute;left:-4px;bottom:-4px;width:22px;height:22px;border-left:4px solid #fff;border-bottom:4px solid #fff"></span><span style="position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-right:4px solid #fff;border-bottom:4px solid #fff"></span>' +
    '<span style="position:absolute;left:33%;top:0;bottom:0;border-left:1px solid rgba(255,255,255,.4)"></span><span style="position:absolute;left:66%;top:0;bottom:0;border-left:1px solid rgba(255,255,255,.4)"></span><span style="position:absolute;top:33%;left:0;right:0;border-top:1px solid rgba(255,255,255,.4)"></span><span style="position:absolute;top:66%;left:0;right:0;border-top:1px solid rgba(255,255,255,.4)"></span></div></div>' +
    '<div style="display:flex;gap:8px;align-items:center">' + seg(['Free', 'Square', '3:4'], 2).replace('class="ht-seg"', 'class="ht-seg" style="flex:1"') + '<span class="ht-iconbtn" style="background:var(--paper-sunken)">' + icon('rotate', 22) + '</span></div>' + btn('Next') + '</div>' });
  var c = phone({ body: appbar('back', 'Make lines') + stepper(3) + '<div class="ht-fill" style="padding:12px 16px 0;display:flex;flex-direction:column;gap:12px">' +
    '<div style="height:250px;border-radius:16px;overflow:hidden;box-shadow:inset 0 0 0 1px var(--line);background:#fff">' + srcPhoto(true) + '</div>' +
    '<div><div style="display:flex;justify-content:space-between" class="ht-flabel"><span>Detail</span><span>6</span></div><div style="display:flex;align-items:center;gap:10px;font:500 13px var(--font-sans);color:var(--ink-muted)">Less' + slider(56) + 'More</div></div>' +
    '<div class="ht-list" style="margin:0">' + li({ t: 'Invert', s: 'For dark henna photos', sw: false }) + li({ t: 'Keep photo (no lines)', sw: false }) + '</div>' +
    '<div class="ht-field"><span class="ht-flabel">Name</span><div class="ht-input">My design 1</div></div>' +
    '<div style="display:flex;gap:8px;margin-top:2px"><div class="ht-btn sec" style="flex:0 0 108px">Save</div><div class="ht-btn" style="flex:1">' + icon('paper', 20) + 'Save & trace</div></div></div>' });
  var proc = phone({ body: appbar('back', 'Make lines') + stepper(3) + '<div class="ht-fill" style="padding:12px 16px 0;display:flex;flex-direction:column;gap:12px">' +
    '<div style="height:250px;border-radius:16px;overflow:hidden;position:relative">' + srcPhoto() + '<div style="position:absolute;inset:0;background:rgba(251,246,238,.6);display:grid;place-items:center"><svg width="52" height="52" viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="var(--line)" stroke-width="5"/><path d="M26 4a22 22 0 0 1 22 22" fill="none" stroke="var(--henna)" stroke-width="5" stroke-linecap="round"/></svg></div></div>' +
    '<div class="ht-note" style="background:var(--paper-sunken)"><span class="ic" style="color:var(--danger-text)">' + icon('alert', 20) + '</span><span><b>This image is too small to trace clearly</b><br>Pick a photo at least 300 px wide.</span></div>' +
    '<div class="ht-note" style="background:var(--paper-sunken)"><span class="ic" style="color:var(--danger-text)">' + icon('alert', 20) + '</span><span><b>Couldn’t open this image</b><br>Try another photo.</span></div></div>' });
  var discard = phone({ body: appbar('back', 'Crop') + stepper(2) + '<div class="ht-fill" style="padding:16px"><div style="height:420px;border-radius:16px;overflow:hidden">' + srcPhoto() + '</div></div>',
    overlay: dialog('Discard this image?', 'You’ll lose the crop and line settings.', '<div class="ht-btn ghost">Keep editing</div><div class="ht-btn danger">Discard</div>') });
  return board([shot(cap('S-07', 'Import · 1 Choose'), a), shot(cap('S-07', 'Import · 2 Crop'), b), shot(cap('S-07', 'Import · 3 Make lines'), c), shot(cap('S-07', 'Đang xử lý / lỗi ảnh'), proc), shot(cap('S-07', 'Huỷ giữa chừng'), discard)]);
};

function saveForm(o) {
  o = o || {};
  var who = ['Me', 'Aisha', 'Priya'];
  return '<div class="ht-field"><span class="ht-flabel">For</span>' + (o.typing ? '<div class="ht-input focus">Am<span style="width:2px;height:22px;background:var(--henna);margin-left:1px"></span></div><div class="ht-chips wrap">' + chip('Amira', false) + '</div>' :
    '<div class="ht-chips wrap">' + who.map(function (w, i) { return chip(w, i === (o.who == null ? 1 : o.who)); }).join('') + '<span class="ht-chip quiet">' + icon('plus', 16) + 'Someone else</span></div>') + '</div>' +
    '<div class="ht-field"><span class="ht-flabel">Occasion</span><div class="ht-chips wrap">' + ['Wedding', 'Eid', 'Diwali', 'Karva Chauth', 'Everyday', 'Other'].map(function (w, i) { return chip(w, i === (o.occ == null ? 0 : o.occ)); }).join('') + '</div></div>' +
    '<div class="ht-field"><span class="ht-flabel">Drawn on</span>' + seg([icon('hand', 18) + 'Hand', icon('paper', 18) + 'Paper', 'Other'], o.on || 0) + '</div>' +
    '<div style="display:flex;gap:10px"><div class="ht-field" style="flex:1"><span class="ht-flabel">Date</span><div class="ht-input">' + icon('calendar', 20) + '8 Dec 2026</div></div></div>' +
    '<div class="ht-field"><span class="ht-flabel">Note</span><div class="ht-input area ph">' + (o.note || 'Mehndi night, cone from Sana’s shop…') + '</div></div>';
}
S.save = function () {
  var bg = traceScreen({ step: 2 });
  function sheet(o) {
    return '<div class="ht-scrim"></div><div class="ht-sheet" style="top:' + (o.top || 64) + 'px"><div class="ht-grab"></div><div style="display:flex;gap:14px;align-items:center;margin-bottom:16px"><div class="ht-photo" style="width:72px;height:72px;border-radius:12px;flex:none">' + resultPhoto('palm-lotus-01', 'hand') + '</div><div><h3>Save result</h3><div class="ht-help">Lotus Palm Bloom · Tap photo to zoom</div></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:16px;flex:1;overflow:hidden">' + saveForm(o) + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:6px;padding:12px 0 4px">' + btn('Save') + '<div style="display:flex;gap:8px"><div class="ht-btn sec sm" style="flex:1">' + icon('download', 18) + 'Save & add to Photos</div><div class="ht-btn ghost sm auto">Retake</div></div></div>' + homeBar() + '</div>';
  }
  var a = bg.replace(/<\/div>$/, sheet({}) + '</div>');
  var b = bg.replace(/<\/div>$/, sheet({ typing: true, occ: 1 }) + '</div>');
  var c = bg.replace(/<\/div>$/, sheet({}) + dialog('Discard photo?', 'Your photo and notes won’t be saved.', '<div class="ht-btn ghost">Keep</div><div class="ht-btn danger">Discard</div>').replace('class="ht-scrim"', 'class="ht-scrim" style="z-index:10"').replace('class="ht-dialog"', 'class="ht-dialog" style="z-index:11"') + '</div>');
  var d = traceScreen({ step: 2, last: true, overlay: '<div class="ht-ttoast" style="top:150px;display:flex;gap:8px;align-items:center">' + icon('check', 18) + 'Saved to My henna and Photos</div>' });
  return board([shot(cap('S-08', 'Save result', 'sheet sau khi chụp'), a), shot(cap('S-08', 'Gõ tên', 'gợi ý tên đã dùng'), b), shot(cap('S-08', 'Vuốt đóng khi đã gõ'), c), shot(cap('S-08', 'Đã lưu', 'về Trace, mẫu nguyên chỗ'), d)]);
};

S.timelapse = function () {
  var making = phone({ body: '<div class="ht-fill" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;padding:0 32px;text-align:center">' +
    '<div style="position:relative;width:160px;height:160px"><svg width="160" height="160" viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" fill="none" stroke="var(--paper-sunken)" stroke-width="10"/><circle cx="80" cy="80" r="70" fill="none" stroke="var(--henna)" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + f1(2 * Math.PI * 70 * 0.42) + ' 999" transform="rotate(-90 80 80)"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center;font:600 34px/1 var(--font-display)">42%</div></div>' +
    '<div class="title">Making your timelapse…</div><p class="ht-p">12 min of tracing → about 24 s of video. Keep the app open.</p></div><div style="padding:0 24px 16px">' + btn('Cancel', 'sec') + '</div>' });
  var prev = phone({ body: appbar('close', 'Timelapse') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:14px">' +
    '<div class="ht-photo" style="height:300px;border-radius:16px">' + resultPhoto('palm-lotus-01', 'hand') + '<span style="position:absolute;inset:0;display:grid;place-items:center"><span style="width:64px;height:64px;border-radius:50%;background:rgba(16,10,6,.55);color:#fff;display:grid;place-items:center">' + icon('pause', 28) + '</span></span><span class="ht-vbadge" style="font-size:12px;padding:5px 8px">0:21</span><div style="position:absolute;left:12px;right:12px;bottom:36px;height:4px;border-radius:2px;background:rgba(255,255,255,.4)"><div style="width:38%;height:4px;border-radius:2px;background:#fff"></div></div></div>' +
    '<div class="ht-field"><span class="ht-flabel">For</span><div class="ht-chips wrap">' + chip('Me', true) + chip('Aisha') + chip('Priya') + '</div></div>' +
    '<div class="ht-field"><span class="ht-flabel">Occasion</span><div class="ht-chips wrap">' + chip('Wedding') + chip('Eid') + chip('Diwali', true) + chip('Everyday') + '</div></div>' +
    '<div class="ht-field"><span class="ht-flabel">Drawn on</span>' + seg(['Hand', 'Paper', 'Other'], 0) + '</div></div>' +
    '<div style="padding:10px 16px 6px;display:flex;flex-direction:column;gap:8px">' + btn('Save') + '<div style="display:grid;grid-template-columns:1fr auto auto;gap:6px"><div class="ht-btn sec sm">' + icon('download', 18) + 'Save & add to Photos</div><div class="ht-btn ghost sm auto">' + icon('share', 18) + 'Share</div><div class="ht-btn ghost sm auto" style="color:var(--danger-text)">Discard</div></div></div>' });
  var err = phone({ body: '<div class="ht-fill">' + empty(icon('alert', 56), 'Couldn’t make the video', 'Your frames are kept — try again.', '<div class="ht-btns" style="width:260px">' + btn('Try again', '', 'rotate') + btn('Discard video', 'ghost') + '</div>') + '</div>' }).replace('class="ht-fill"', 'class="ht-fill" style="display:grid;place-items:center"');
  var storage = traceScreen({ step: 2, overlay: dialog('Not enough storage', 'Timelapse needs at least 300 MB free. Free up some space and try again.', '<div class="ht-btn">OK</div>') });
  var leave = traceScreen({ step: 2, rec: true, overlay: '<div class="ht-rec"><i></i>12:08</div>' + dialog('Stop recording and leave?', 'We’ll make your timelapse from what you’ve recorded so far.', '<div class="ht-btn ghost">Keep recording</div><div class="ht-btn danger">Stop & leave</div>') });
  return board([shot(cap('S-09', 'Đang ghép video'), making), shot(cap('S-09', 'Timelapse preview'), prev), shot(cap('S-09', 'Ghép lỗi'), err), shot(cap('S-05', 'Thiếu bộ nhớ'), storage), shot(cap('S-05', 'Back khi đang quay'), leave)]);
};
/* Screens C: Favorites, My henna, Result detail, Settings, Backup, Help, Delete, small + large text */
S.favorites = function () {
  var favs = phone({ tab: 1, body: '<div class="ht-bigtitle" style="margin-top:6px">Favorites</div><div style="padding:0 16px 14px">' + seg(['Favorites', 'My designs'], 0) + '</div><div class="ht-fill">' +
    '<div class="ht-grid">' + ['palm-lotus-01', 'back-eid-01', 'wrist-peacock-01', 'foot-rose-01'].map(function (id) { return card(id, { fav: true }); }).join('') + '</div></div>' });
  function mine(withMenu) {
    var add = '<div class="ht-card" style="display:grid;place-items:center;background:transparent;box-shadow:inset 0 0 0 2px var(--line);color:var(--henna-text)"><div style="display:flex;flex-direction:column;align-items:center;gap:10px;font:600 15px var(--font-sans)"><span style="width:56px;height:56px;border-radius:50%;background:var(--henna-soft);display:grid;place-items:center">' + icon('plus', 28) + '</span>Import image</div></div>';
    var my = function (n, d, id) { return '<div class="ht-card"><div class="ht-thumb" style="background:#FFFFFF;color:#1A1A1A">' + pattern(id) + '<span class="ht-heart" style="background:var(--paper-raised);color:var(--ink)">' + icon('more', 20) + '</span></div><div class="ht-card-b"><div class="ht-card-t">' + n + '</div><div class="ht-card-m">' + d + '</div></div></div>'; };
    return phone({ tab: 1, body: '<div class="ht-bigtitle" style="margin-top:6px">Favorites</div><div style="padding:0 16px 14px">' + seg(['Favorites', 'My designs'], 1) + '</div><div class="ht-fill"><div class="ht-grid">' + add + my('Sana’s bridal sketch', '6 Dec 2026', 'palm-diya-01') + my('Nani’s jaal', '28 Nov 2026', 'finger-jaal-01') + my('My design 1', '2 Nov 2026', 'back-leaf-01') + '</div></div>',
      overlay: withMenu ? '<div class="ht-scrim" style="background:transparent"></div><div class="ht-menu" style="right:20px;top:300px"><div>' + icon('paper', 20) + 'Trace on paper</div><div>' + icon('edit', 20) + 'Rename</div><div style="color:var(--danger-text)">' + icon('trash', 20) + 'Delete</div></div>' : '' });
  }
  var e1 = phone({ tab: 1, body: '<div class="ht-bigtitle" style="margin-top:6px">Favorites</div><div style="padding:0 16px">' + seg(['Favorites', 'My designs'], 0) + '</div><div class="ht-fill" style="display:grid;place-items:center">' + empty('<span style="color:var(--henna-text)">' + icon('heart', 56) + '</span>', 'No favorites yet', 'Tap ♡ on any design to keep it here.', '<div class="ht-btn auto">Browse designs</div>') + '</div>' });
  var e2 = phone({ tab: 1, body: '<div class="ht-bigtitle" style="margin-top:6px">Favorites</div><div style="padding:0 16px">' + seg(['Favorites', 'My designs'], 1) + '</div><div class="ht-fill" style="display:grid;place-items:center">' + empty(pattern('back-leaf-01', { width: 90, height: 120 }), 'Trace any picture', 'Import a photo or drawing and turn it into lines.', '<div class="ht-btn auto">' + icon('imagePlus', 20) + 'Import image</div>') + '</div>' });
  var del = mine(false).replace(/<div class="ht-home">/, dialog('Delete “Nani’s jaal”?', 'Results traced with it keep their photos and show “Deleted design”.', '<div class="ht-btn ghost">Cancel</div><div class="ht-btn danger">Delete</div>') + '<div class="ht-home">');
  return board([shot(cap('S-10', 'Favorites'), favs), shot(cap('S-10', 'My designs', 'menu "⋯"'), mine(true)), shot(cap('S-10', 'Favorites rỗng'), e1), shot(cap('S-10', 'My designs rỗng'), e2), shot(cap('S-10', 'Xoá mẫu nhập'), del)]);
};

var RESULTS = [
  ['palm-lotus-01', 'hand', 'Aisha', 'Wedding'], ['back-leaf-01', 'paper', 'Me', 'Everyday'], ['palm-diya-01', 'hand', 'Priya', 'Diwali', '0:21'],
  ['back-eid-01', 'hand', 'Me', 'Eid'], ['finger-caps-01', 'paper', 'Me', 'Everyday'], ['palm-bridal-01', 'paper', 'Aisha', 'Wedding']
];
function gallery(items) { return '<div class="ht-g3">' + items.map(function (r) { return '<div class="ht-photo">' + resultPhoto(r[0], r[1]) + (r[4] ? '<span class="ht-vbadge">' + icon('play', 10) + r[4] + '</span>' : '') + '</div>'; }).join('') + '</div>'; }
function henHead(n) {
  return '<div class="ht-bigtitle" style="margin-top:6px">My henna<small>' + n + ' results</small></div><div class="ht-chips">' + chip('All', true, false) + chip('Wedding') + chip('Eid') + chip('Diwali') + chip('Karva Chauth') + '</div>' +
    '<div style="padding:10px 16px 0"><span class="ht-tag" style="height:36px;background:transparent;box-shadow:inset 0 0 0 1px var(--line-strong)">' + icon('user', 16) + 'For: Anyone' + icon('chevD', 16) + '</span></div>';
}
S.myhenna = function () {
  var gal = phone({ tab: 2, body: henHead(12) + '<div class="ht-fill"><div class="ht-gt" style="margin-left:16px">December 2026</div>' + gallery(RESULTS.slice(0, 5)) + '<div class="ht-gt" style="margin-left:16px">November 2026</div>' + gallery(RESULTS.slice(2).concat(RESULTS.slice(0, 4))) + '</div>' });
  var forSheet = phone({ tab: 2, body: henHead(12) + '<div class="ht-fill"><div class="ht-gt" style="margin-left:16px">December 2026</div>' + gallery(RESULTS) + '</div>',
    overlay: '<div class="ht-scrim"></div><div class="ht-sheet"><div class="ht-grab"></div><h3 style="margin-bottom:10px">For</h3>' + ['Anyone', 'Me', 'Aisha', 'Priya'].map(function (n, i) { return '<div class="ht-li" style="padding:0 4px;border-top:' + (i ? '1px solid var(--line)' : '0') + '"><span class="ht-radio' + (i === 2 ? ' on' : '') + '"></span><div class="tx"><div class="t">' + n + '</div></div><span class="v">' + ['12', '6', '4', '2'][i] + '</span></div>'; }).join('') + '<div style="height:8px"></div>' + homeBar() + '</div>' });
  var emp = phone({ tab: 2, body: '<div class="ht-bigtitle" style="margin-top:6px">My henna</div><div class="ht-fill" style="display:grid;place-items:center">' + empty('<svg viewBox="0 0 360 420" width="130" height="150"><g transform="translate(20 -60) scale(.55)">' + handOutline(5) + '<g transform="translate(70 330)">' + pattern('palm-lotus-01', { width: 220, height: 293, stroke: 5 }) + '</g></g></svg>', 'Your henna gallery', 'Snap a photo when you finish tracing — it’ll appear here.', '<div class="ht-btn auto">' + icon('camera', 20) + 'Start tracing</div>') + '</div>' });
  return board([shot(cap('S-11', 'My henna', 'lưới 3 cột theo tháng'), gal), shot(cap('S-11', 'Lọc "For"'), forSheet), shot(cap('S-11', 'Rỗng'), emp)]);
};

function resultDetail(o) {
  o = o || {};
  var r = o.r || RESULTS[0];
  return phone({ theme: o.theme, body: appbar('back', '', '<span class="ht-iconbtn">' + icon('edit') + '</span>' + ibtn('share')) + '<div class="ht-fill">' +
    '<div class="ht-photo" style="height:270px">' + resultPhoto(r[0], r[1]) + (o.video ? '<span style="position:absolute;inset:0;display:grid;place-items:center"><span style="width:64px;height:64px;border-radius:50%;background:rgba(16,10,6,.55);color:#fff;display:grid;place-items:center">' + icon('play', 28) + '</span></span><span class="ht-vbadge" style="font-size:12px;padding:5px 8px">0:21</span>' : '') + '<div class="ht-dots" style="position:absolute;bottom:10px;left:0;right:0"><i></i><i class="on"></i><i></i></div></div>' +
    '<div style="padding:16px">' + (o.deleted ? '<div class="ht-rowcard" style="margin:0 0 16px;box-shadow:inset 0 0 0 1px var(--line)"><span class="tile" style="background:var(--paper-sunken);color:var(--ink-muted)">' + icon('trash', 22) + '</span><div class="tx"><b style="color:var(--ink-muted)">Deleted design</b><span>The design was removed from My designs</span></div></div>' :
      '<div class="ht-rowcard" style="margin:0 0 16px"><span class="tile" style="background:var(--paper-sunken);color:var(--pattern-ink)">' + pattern(r[0], { width: 40, height: 44 }) + '</span><div class="tx"><b>' + PATTERNS[r[0]].name + '</b><span>' + meta(r[0]) + '</span></div><span style="color:var(--ink-muted)">' + icon('chevR', 20) + '</span></div>') +
    '<dl class="ht-meta" style="margin:0"><dt>For</dt><dd>' + r[2] + '</dd><dt>Occasion</dt><dd>' + r[3] + '</dd><dt>Drawn on</dt><dd>' + (r[1] === 'hand' ? 'Hand' : 'Paper') + '</dd><dt>Date</dt><dd>6 Dec 2026</dd><dt>Note</dt><dd style="font-weight:400">Mehndi night — took 14 min, cone was a bit thick.</dd></dl>' +
    '<div class="ht-actions" style="margin-top:18px"><div class="' + (o.saved ? 'dim' : '') + '"><span class="c">' + icon(o.saved ? 'check' : 'download', 22) + '</span>' + (o.saved ? 'Saved ✓' : 'Save to Photos') + '</div><div><span class="c">' + icon('camera', 22) + '</span>Trace again</div><div><span class="c">' + icon('share', 22) + '</span>Share</div><div><span class="c" style="color:var(--danger-text)">' + icon('trash', 22) + '</span>Delete</div></div></div></div>', overlay: o.overlay });
}
S.result = function () {
  var edit = phone({ body: appbar('close', 'Edit result', '<span class="ht-lnk" style="padding:0 14px">Save</span>') + '<div class="ht-fill" style="padding:4px 16px 0;display:flex;flex-direction:column;gap:16px">' + saveForm({ who: 1, occ: 0, note: 'Mehndi night — took 14 min, cone was a bit thick.' }).replace('class="ht-input area ph"', 'class="ht-input area"') + '</div>' });
  return board([shot(cap('S-12', 'Result detail', 'ảnh'), resultDetail()), shot(cap('S-12', 'Video timelapse', 'đã lưu vào Ảnh · Dark'), resultDetail({ video: true, saved: true, r: RESULTS[2], theme: 'dark' })),
    shot(cap('S-12', 'Mẫu đã xoá'), resultDetail({ deleted: true, r: RESULTS[1] })),
    shot(cap('S-12', 'Xoá kết quả'), resultDetail({ overlay: dialog('Delete this result?', 'It’s removed from My henna. Copies already saved to Photos are not deleted.', '<div class="ht-btn ghost">Cancel</div><div class="ht-btn danger">Delete</div>') })), shot(cap('S-12', 'Edit', 'form như S-08'), edit)]);
};

function settingsBody(part) {
  if (part === 1) return '<div class="ht-bigtitle" style="margin-top:6px">Settings</div><div class="ht-fill"><div class="ht-gt" style="margin-top:4px">Tracing</div>' +
    list([{ ic: 'hand', t: 'Default mode', v: 'Hand' }, { ic: 'flip', t: 'Drawing hand', v: 'Right' }, { ic: 'drop', t: 'Default line colour', v: 'Auto by mode' }, { ic: 'sun', t: 'Keep screen on while tracing', sw: true }, { ic: 'sparkle', t: 'Show tips again', s: 'Replays the first-time hints', go: true }]) +
    '<div class="ht-gt">Photos & timelapse</div>' + list([{ ic: 'layers', t: 'Include design in photos', sw: false }, { ic: 'timelapse', t: 'Include design in timelapse', sw: false }, { ic: 'clock', t: 'Timelapse speed', v: 'Every 1 s' }]) + '</div>';
  return '<div class="ht-appbar"><h1 style="margin-left:12px">Settings</h1></div><div class="ht-fill"><div class="ht-gt" style="margin-top:0">Photos & timelapse</div>' +
    list([{ ic: 'download', t: 'Auto-save to Photos', sw: false }, { ic: 'camera', t: 'Shutter sound', sw: true }]) +
    '<div class="ht-gt">Your data</div>' + list([{ ic: 'archive', t: 'Backup & restore', s: 'Last backup: 3 Dec 2026', go: true }, { ic: 'trash', t: 'Delete all data', s: 'Using 184 MB', go: true, danger: true }]) +
    '<div class="ht-gt">Help</div>' + list([{ ic: 'help', t: 'How to trace', go: true }, { ic: 'shield', t: 'Henna safety tips', go: true }, { ic: 'tag', t: 'Design credits & licences', go: true }, { ic: 'info', t: 'Privacy & about', go: true }]) +
    '<p class="ht-help" style="text-align:center;margin:18px 0">Henna Trace 1.0.0 (1)</p></div>';
}
S.settings = function () {
  var pick = phone({ tab: 3, body: settingsBody(1), overlay: '<div class="ht-scrim"></div><div class="ht-sheet"><div class="ht-grab"></div><h3 style="margin-bottom:10px">Default line colour</h3>' +
    [['Auto by mode', 'White on hand · Black on paper', null], ['Black', '', '#1A1A1A'], ['White', '', '#FFFFFF'], ['Henna', '', '#7A3B12'], ['Red', '', '#C62828']].map(function (x, i) { return '<div class="ht-li" style="padding:0 4px;border-top:' + (i ? '1px solid var(--line)' : '0') + '"><span class="ht-radio' + (i === 0 ? ' on' : '') + '"></span><div class="tx"><div class="t">' + x[0] + '</div>' + (x[1] ? '<div class="s">' + x[1] + '</div>' : '') + '</div>' + (x[2] ? '<span style="width:24px;height:24px;border-radius:50%;background:' + x[2] + ';box-shadow:inset 0 0 0 1px var(--line-strong)"></span>' : '') + '</div>'; }).join('') + '<div style="height:8px"></div>' + homeBar() + '</div>' });
  return board([shot(cap('S-13', 'Settings', 'Light'), phone({ tab: 3, body: settingsBody(1) })), shot(cap('S-13', 'Settings', 'cuộn xuống · Dark'), phone({ tab: 3, theme: 'dark', body: settingsBody(2) })), shot(cap('S-13', 'Chọn màu nét'), pick)]);
};

function backupBody(o) {
  o = o || {};
  return appbar('back', 'Backup & restore') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:16px">' +
    '<div class="ht-big" style="padding:16px"><span class="tile">' + icon('archive', 28) + '</span><div><span>Last backup</span><b>' + (o.never ? 'Never' : '3 Dec 2026') + '</b></div></div>' +
    '<div class="ht-list" style="margin:0">' + li({ t: 'Include videos', s: 'About 152 MB', sw: true }) + '</div>' +
    '<div class="ht-field"><span class="ht-flabel">Password (optional)</span><div class="ht-input' + (o.pw ? '' : ' ph') + '"><span class="grow">' + (o.pw ? '••••••••' : 'Add a password') + '</span>' + icon('eye', 20) + '</div><span class="ht-help">If you forget it, the backup can’t be opened.</span></div>' +
    (o.progress != null ? '<div style="display:flex;flex-direction:column;gap:8px;margin-top:4px"><div style="display:flex;justify-content:space-between;font:600 14px var(--font-sans)"><span>Backing up…</span><span>' + o.progress + '%</span></div><div class="ht-progress"><b style="width:' + o.progress + '%"></b></div><span class="ht-help">Keep this screen open.</span></div>' :
      '<div class="ht-btns" style="margin-top:4px">' + btn('Back up now', '', 'archive') + btn('Restore from file', 'sec', 'download') + '</div>') +
    '<div class="ht-note" style="background:var(--paper-sunken)"><span class="ic">' + icon('info', 20) + '</span><span>Saved as a .hennabackup file. Keep it in Files, Drive or send it to yourself.</span></div></div>';
}
S.backup = function () {
  var errs = phone({ body: backupBody(), overlay: '<div class="ht-toast" style="background:var(--danger);color:var(--on-danger);bottom:110px">' + icon('alert', 20) + '<span>This backup is from a newer version — update the app first</span></div>' });
  return board([shot(cap('S-14', 'Backup & restore'), phone({ body: backupBody({ pw: true }) })), shot(cap('S-14', 'Đang sao lưu', 'Back → "Backup in progress"'), phone({ body: backupBody({ pw: true, progress: 64 }), overlay: '<div class="ht-toast" style="bottom:40px">' + icon('info', 20) + 'Backup in progress</div>' })),
    shot(cap('S-14', 'Khôi phục', 'xác nhận thay toàn bộ'), phone({ body: backupBody(), overlay: dialog('Replace everything on this phone?', 'Your current results, designs, favorites and settings will be replaced by this backup from 3 Dec 2026.', '<div class="ht-btn ghost">Cancel</div><div class="ht-btn danger">Replace</div>') })),
    shot(cap('S-14', 'Hỏi mật khẩu', 'sai mật khẩu'), phone({ body: backupBody(), overlay: '<div class="ht-scrim"></div><div class="ht-dialog"><h3>Enter password</h3><p style="margin-bottom:14px">This backup is protected.</p><div class="ht-input err">••••••</div><div class="ht-help err" style="margin:8px 0 16px">' + icon('alert', 16) + 'Wrong password</div><div class="ht-btnrow"><div class="ht-btn ghost">Cancel</div><div class="ht-btn">Open</div></div></div>' })),
    shot(cap('S-14', 'Lỗi', 'toast lỗi; cũng: "Not enough storage…", "This file isn’t a Henna Trace backup"'), errs)]);
};

S.help = function () {
  var how = phone({ body: appbar('back', 'How to trace') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:10px">' +
    [['glass', 'Prop your phone', 'On a glass, a stack of books or a stand — 25–35 cm up, parallel to your hand.'], ['sun', 'Light it well', 'Daylight from the side. Avoid glare on the screen.'], ['pinch', 'Line up the design', 'Pinch to resize, twist to rotate, then pin it.'], ['lock', 'Lock the screen', 'Nothing moves until you hold the lock for 2 s.'], ['flip', 'Other hand?', 'Choose Left hand to flip the design.'], ['paper', 'Paper first, skin later', 'Practise on paper before tracing on skin.']].map(function (x) { return '<div class="ht-big" style="padding:12px 14px"><span class="tile" style="width:48px;height:48px;border-radius:14px">' + icon(x[0], 24) + '</span><div><b style="font-size:15px;line-height:20px">' + x[1] + '</b><span style="font-size:13px;line-height:18px">' + x[2] + '</span></div></div>'; }).join('') +
    btn('Replay onboarding', 'ghost') + '</div>' });
  var safe = phone({ body: appbar('back', 'Henna safety tips') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:14px">' +
    '<div style="color:var(--leaf);display:grid;place-items:center">' + onbIllo(3).replace('width="190" height="190"', 'width="120" height="120"') + '</div><ul class="ht-bul">' +
    [['check', 'Use natural henna. It stains orange to brown.'], ['alert', 'Avoid “black henna” — it may contain PPD, which can cause severe allergic reactions.'], ['clock', 'Patch test: a small dot on your skin, then wait 24–48 hours.'], ['close', 'Don’t apply on cuts, scratches or irritated skin.'], ['user', 'Children: ask an adult first.'], ['drop', 'Any reaction? Wash it off and see a doctor.']].map(function (x, i) { return '<li><span class="dotc"' + (i === 1 ? ' style="background:var(--paper-sunken);color:var(--danger-text)"' : '') + '>' + icon(x[0], 18) + '</span><span>' + x[1] + '</span></li>'; }).join('') +
    '</ul><p class="ht-help">This is general information, not medical advice.</p></div>' });
  var cred = phone({ body: appbar('back', 'Design credits & licences') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:14px">' +
    '<div class="ht-note"><span class="ic">' + icon('sparkle', 20) + '</span><span>All 48 designs are original artwork made for Henna Trace. You may use them for personal henna and practice.</span></div>' +
    '<div class="ht-gt" style="margin:6px 12px 0">Open-source libraries</div>' + list([{ t: 'react-native', s: 'MIT License', go: true }, { t: 'react-native-vision-camera', s: 'MIT License', go: true }, { t: 'react-native-svg', s: 'MIT License', go: true }, { t: 'op-sqlite', s: 'MIT License', go: true }, { t: 'Fraunces', s: 'SIL Open Font License 1.1', go: true }, { t: 'Figtree', s: 'SIL Open Font License 1.1', go: true }]).replace('class="ht-list"', 'class="ht-list" style="margin:0"') + '<p class="ht-help">Danh sách sinh tự động khi build.</p></div>' });
  var priv = phone({ body: appbar('back', 'Privacy & about') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:16px">' +
    '<div style="display:flex;align-items:center;gap:14px">' + appIcon(64) + '<div><div class="title">Henna Trace</div><div class="ht-help">Version 1.0.0 (1)</div></div></div>' +
    '<div class="ht-chips wrap"><span class="ht-tag">' + icon('user', 16) + 'No account</span><span class="ht-tag">' + icon('close', 16) + 'No ads</span><span class="ht-tag">' + icon('shield', 16) + 'No internet</span></div>' +
    '<p class="ht-p" style="color:var(--ink)">Your photos, videos and designs stay on this phone unless you share or back them up.</p>' +
    '<p class="ht-p">The camera is only used while you’re on the tracing screen. We never ask for your photo library — the system picker shares only the photo you choose.</p>' +
    list([{ ic: 'mail', t: 'Contact the developer', s: 'M&A Global VN', go: true }]).replace('class="ht-list"', 'class="ht-list" style="margin:0"') + '</div>' });
  return board([shot(cap('S-15', 'How to trace'), how), shot(cap('S-16', 'Henna safety tips'), safe), shot(cap('S-17', 'Design credits & licences'), cred), shot(cap('S-18', 'Privacy & about'), priv)]);
};

S.deleteAll = function () {
  function d(typed) {
    return phone({ body: appbar('back', 'Delete all data') + '<div class="ht-fill" style="padding:0 16px;display:flex;flex-direction:column;gap:16px">' +
      '<div style="width:64px;height:64px;border-radius:50%;background:var(--paper-sunken);color:var(--danger-text);display:grid;place-items:center">' + icon('trash', 30) + '</div>' +
      '<div class="title">This deletes everything in Henna Trace</div><ul class="ht-bul">' +
      [['image', 'Results — photos and videos in the app'], ['imagePlus', 'Imported designs'], ['heart', 'Favorites'], ['settings', 'Settings']].map(function (x) { return '<li><span class="dotc" style="background:var(--paper-sunken);color:var(--ink-muted)">' + icon(x[0], 18) + '</span><span>' + x[1] + '</span></li>'; }).join('') + '</ul>' +
      '<div class="ht-note" style="background:var(--paper-sunken)"><span class="ic">' + icon('info', 20) + '</span><span>Copies already saved to Photos are not deleted.</span></div>' +
      '<div class="ht-field"><span class="ht-flabel">Type DELETE to confirm</span><div class="ht-input' + (typed ? ' focus' : ' ph') + '">' + (typed ? 'DELETE' : 'DELETE') + '</div></div><div style="flex:1"></div>' + btn('Delete everything', 'danger' + (typed ? '' : ' dis')) + '<div style="height:8px"></div></div>' });
  }
  return board([shot(cap('S-19', 'Delete all data', 'nút đỏ tắt'), d(false)), shot(cap('S-19', 'Đã gõ DELETE', 'nút bật → xoá → Onboarding'), d(true))]);
};

S.compact = function () {
  var lib = phone({ size: 'sm', tab: 0, body: '<div class="ht-fill">' + libTop() + '<div style="height:14px"></div>' + occCard() + '<div class="ht-sec"><h2>All designs · 48</h2><span class="lnk">Featured' + icon('chevD', 16) + '</span></div>' + grid(IDS.slice(0, 2)) + '</div>' });
  var tr = traceScreen({ step: 2, compact: true }).replace('class="ht-phone ht-trace"', 'class="ht-phone sm ht-trace"').replace('top:330px', 'top:250px');
  var det = phone({ size: 'sm', body: '<div class="ht-fill">' + detailTop('palm-lotus-01', { h: 250 }) + detailInfo('palm-lotus-01') + detailActions() + '</div>' });
  return board([shot(cap('320×640', 'Library'), lib), shot(cap('320×640', 'Trace', 'đèn + zoom chuyển sang trái để đủ chỗ'), tr), shot(cap('320×640', 'Pattern detail'), det)]);
};

S.largeText = function () {
  var lib = phone({ xl: true, tab: 0, body: '<div class="ht-fill"><div class="ht-bigtitle" style="margin-top:6px">Henna Trace</div><div class="ht-search">' + icon('search', 28) + '<span>Search designs</span></div><div class="ht-chips" style="margin-top:14px">' + chip('All', true, false) + chip('Palm') + '</div><div class="ht-sec"><h2>All designs · 48</h2></div>' + grid(IDS.slice(0, 2)) + '</div>' });
  var det = phone({ xl: true, body: '<div class="ht-fill">' + detailTop('palm-lotus-01', { h: 220 }) + '<div style="padding:14px 16px 0"><div class="title ht-dtitle">Lotus Palm Bloom</div><div class="ht-chips wrap" style="margin-top:10px;gap:6px"><span class="ht-tag">Palm</span><span class="ht-tag">Easy</span><span class="ht-tag">~10 min</span></div></div>' + detailActions() + '</div>' });
  var save = phone({ xl: true, body: '<div class="ht-sheet" style="top:8px;position:absolute;box-shadow:none"><div class="ht-grab"></div><h3>Save result</h3><div style="display:flex;flex-direction:column;gap:14px;margin-top:10px"><div class="ht-field"><span class="ht-flabel">For</span><div class="ht-chips wrap">' + chip('Me').replace('ht-chip', 'ht-chip') + chip('Aisha', true) + '</div></div><div class="ht-field"><span class="ht-flabel">Occasion</span><div class="ht-chips wrap">' + chip('Wedding', true) + chip('Eid') + '</div></div><div class="ht-field"><span class="ht-flabel">Note</span><div class="ht-input area ph">Mehndi night…</div></div>' + btn('Save') + '</div></div>' });
  return board([shot(cap('Chữ 200 %', 'S-02 · lưới 1 cột'), lib), shot(cap('Chữ 200 %', 'S-04'), det), shot(cap('Chữ 200 %', 'S-08'), save)]);
};
/* Kit: component sheets */
var K = {};
function box(label, inner, w) { return '<div class="ht-kit-box"' + (w ? ' style="width:' + w + 'px"' : '') + '><div class="ht-kit-lbl">' + label + '</div>' + inner + '</div>'; }
function kit(items) { return '<div class="ht-kit">' + items.join('') + '</div>'; }

K.icons = function () {
  return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px;padding:20px">' + Object.keys(ICONS).map(function (k) {
    return '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 4px;border-radius:12px;background:var(--paper-raised);border:1px solid var(--line);color:var(--ink)">' + icon(k, 28) + '<span style="font:500 11px/14px var(--font-sans);color:var(--ink-muted)">' + k + '</span></div>';
  }).join('') + '</div>';
};
K.patterns = function () {
  return '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;padding:20px">' + PATTERN_ORDER.map(function (id) {
    var p = PATTERNS[id];
    return '<div class="ht-card"><div class="ht-thumb" style="aspect-ratio:auto;height:240px">' + pattern(id, { width: 180, height: 220 }) + '</div><div class="ht-card-b"><div class="ht-card-t">' + p.name + '</div><div class="ht-card-m">' + meta(id) + ' · ' + p.steps.length + ' steps</div>' +
      '<div style="display:flex;gap:6px;margin-top:10px">' + p.steps.map(function (s, i) { return '<div title="' + s.name + '" style="flex:1;aspect-ratio:3/4;border-radius:8px;background:var(--paper-sunken);color:var(--pattern-ink);display:grid;place-items:center">' + pattern(id, { step: i + 1, width: 40, height: 50, stroke: 3.4 }) + '</div>'; }).join('') + '</div><div class="ht-card-m" style="margin-top:6px">' + p.steps.map(function (s) { return s.name; }).join(' → ') + '</div></div></div>';
  }).join('') + '</div>';
};
K.buttons = function () {
  return kit([box('Primary · Secondary · Soft · Ghost', '<div class="ht-btns">' + btn('Trace on hand', '', 'hand') + btn('Practice on paper', 'sec', 'paper') + btn('Import image', 'soft', 'imagePlus') + btn('Lightbox (no camera)', 'ghost', 'lightbox') + '</div>', 320),
    box('Destructive · Disabled · Focus', '<div class="ht-btns">' + btn('Delete everything', 'danger') + btn('Delete everything', 'danger dis') + btn('Save', 'focus') + '<div class="ht-btnrow"><div class="ht-btn ghost sm auto">Cancel</div><div class="ht-btn danger sm auto">Delete</div></div></div>', 320),
    box('Icon buttons (48 dp)', '<div style="display:flex;gap:4px">' + ibtn('back') + ibtn('search') + ibtn('heart', 'accent') + ibtn('heartFill', 'accent') + ibtn('more') + ibtn('share') + '</div>', 330)]);
};
K.chips = function () {
  return kit([box('Placement chips · Filters', '<div class="ht-chips wrap">' + filterChip() + chip('All', true, false) + chip('Palm') + chip('Back of hand') + chip('Finger') + '</div>', 360),
    box('Multi-select (filter sheet)', '<div class="ht-chips wrap">' + chip('Easy', true) + chip('Medium') + chip('Hard') + chip('Arabic', true) + chip('Indian') + '</div>', 360),
    box('Info tags', '<div class="ht-chips wrap"><span class="ht-tag">' + icon('hand', 16) + 'Palm</span><span class="ht-tag">Easy</span><span class="ht-tag">' + icon('clock', 16) + '~10 min</span><span class="ht-tag">' + icon('steps', 16) + '4 steps</span></div>', 360)]);
};
K.inputs = function () {
  return kit([box('Search', '<div class="ht-search" style="margin:0">' + icon('search', 22) + '<span>Search designs (lotus, paisley…)</span></div><div class="ht-search typed" style="margin:0">' + icon('search', 22) + '<span>lot</span>' + ibtn('close') + '</div>', 340),
    box('Text field', '<div class="ht-field"><span class="ht-flabel">Name</span><div class="ht-input focus">My design 1</div></div><div class="ht-field"><span class="ht-flabel">Password (optional)</span><div class="ht-input err"><span class="grow">••••••</span>' + icon('eye', 20) + '</div><span class="ht-help err">' + icon('alert', 16) + 'Wrong password</span></div>', 340),
    box('Switch · Segmented · Slider · Radio', '<div style="display:flex;gap:12px;align-items:center">' + sw(true) + sw(false) + '<span class="ht-radio on"></span><span class="ht-radio"></span></div>' + seg(['Favorites', 'My designs'], 0) + seg([icon('hand', 18) + 'Hand', icon('paper', 18) + 'Paper', 'Other'], 1) + '<div style="display:flex;align-items:center;gap:10px;font:500 13px var(--font-sans);color:var(--ink-muted)">Less' + slider(56) + 'More</div>', 340)]);
};
K.cards = function () {
  return kit([box('Pattern card', '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:330px">' + card('palm-lotus-01', { fav: true }) + card('back-paisley-01') + '</div>', 362),
    box('Occasion card · Row card · Collections', '<div style="width:360px;margin:0 -16px;display:flex;flex-direction:column;gap:12px">' + occCard() + ownCard() + colls() + '</div>', 362)]);
};
K.nav = function () {
  return kit([box('App bar · large title', '<div style="width:360px;margin:0 -16px;background:var(--paper)">' + appbar('back', 'Backup & restore') + '<div class="ht-bigtitle">My henna<small>12 results</small></div></div>', 362),
    box('Tab bar', '<div style="width:360px;margin:0 -16px">' + tabbar(0) + '<div style="height:8px"></div>' + tabbar(2) + '</div>', 362),
    box('Settings list', '<div style="width:360px;margin:0 -16px">' + list([{ ic: 'hand', t: 'Default mode', v: 'Hand' }, { ic: 'sun', t: 'Keep screen on while tracing', sw: true }, { ic: 'trash', t: 'Delete all data', s: 'Using 184 MB', go: true, danger: true }]) + '</div>', 362),
    box('Import stepper', '<div style="width:360px;margin:0 -16px">' + stepper(2) + '</div>', 362)]);
};
K.feedback = function () {
  var rel = function (h, inner) { return '<div style="position:relative;height:' + h + 'px;width:360px;margin:0 -16px;border-radius:16px;overflow:hidden;background:var(--paper)">' + inner + '</div>'; };
  return kit([box('Toast · Banner · Note', rel(70, toast('Added to Favorites', null, 10)) + '<div class="ht-banner">' + icon('pause', 20) + 'Recording paused<span class="ht-lnk" style="margin-left:auto">Resume</span></div><div class="ht-note"><span class="ic">' + icon('camera', 20) + '</span><span>We’ll ask for the camera when you start tracing.</span></div>', 362),
    box('Dialog (destructive right, red)', rel(250, dialog('Delete this result?', 'Copies already saved to Photos are not deleted.', '<div class="ht-btn ghost">Cancel</div><div class="ht-btn danger">Delete</div>')), 362),
    box('Empty state', rel(330, empty('<span style="color:var(--henna-text)">' + icon('heart', 56) + '</span>', 'No favorites yet', 'Tap ♡ on any design to keep it here.', '<div class="ht-btn auto">Browse designs</div>')), 362)]);
};
K.traceControls = function () {
  var dark = function (w, h, inner) { return '<div class="ht-trace" style="position:relative;width:' + w + 'px;height:' + h + 'px;border-radius:16px;overflow:hidden;background:#3B271B">' + inner + '</div>'; };
  return kit([box('Tool column · on / dim', dark(120, 420, '<div class="ht-tcol" style="top:14px;right:36px">' + '<span class="ht-tbtn">' + icon('flash', 22) + '</span><span class="ht-tbtn">1×</span><span class="ht-tbtn dim">' + icon('flip', 22) + '</span><span class="ht-tbtn on">' + icon('grid', 22) + '</span><span class="ht-tbtn"><span class="sw" style="background:#FFFFFF"></span></span><span class="ht-tbtn on">' + icon('pin', 22) + '</span><span class="ht-tbtn">' + icon('lock', 22) + '</span></div>'), 152),
    box('Top bar · bottom controls', dark(360, 300, '<div class="ht-tbar" style="padding-top:8px">' + ibtn('back') + '<span class="nm">Lotus Palm Bloom</span><div class="ht-tseg"><span class="on">' + icon('hand', 16) + 'Hand</span><span>' + icon('paper', 16) + 'Paper</span></div></div>' + tBottom('palm-lotus-01', { step: 2 }).replace('padding: 40px', '')), 392),
    box('Recording · locked · palette', dark(360, 160, '<div class="ht-rec" style="top:14px"><i></i>03:24</div><div class="ht-pal" style="left:20px;top:64px"><i style="background:#1A1A1A"></i><i style="background:#FFFFFF" class="on"></i><i style="background:#7A3B12"></i><i style="background:#C62828"></i></div><span class="ht-lockfab" style="bottom:20px"><svg class="ring" viewBox="0 0 68 68"><circle cx="34" cy="34" r="31" fill="none" stroke="#F2C063" stroke-width="4" stroke-linecap="round" stroke-dasharray="120 400" transform="rotate(-90 34 34)"/></svg>' + icon('lock', 24) + '</span>'), 392)]);
};
window.HennaTrace = {
  icon: icon, icons: ICONS, pattern: pattern, patterns: PATTERNS, patternOrder: PATTERN_ORDER, appIcon: appIcon,
  phone: phone, shot: shot, board: board, screens: S, kit: typeof K !== 'undefined' ? K : {},
  render: function (html, el) { (el || document.getElementById('root')).innerHTML = html; }
};

})();
