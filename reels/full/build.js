// Builds the "Full reel" composition in EffectCraft (After Effects-style scripting).
// Run with reels/full/build.sh [lang]: it cuts the recordings, creates or clears the comp, pastes the logo,
// then runs this file after TEXT (text/<lang>.json), LANG and COMP (the comp's name).
// Times follow the music: 120 BPM from 78.15 s, a beat every 0.5 s, the drop at 2 s. cut.sh uses the same times.

var PAPER = hex('FFF9FA'), BLUSH = hex('FFE5D8'), PEACH = hex('FFC4AD'), WINE = hex('7F0032'),
  INK = hex('230008'), INK_MUTED = hex('524D4E'), LINE = hex('EADCDF');
var DISPLAY = 'Bricolage Grotesque 96pt ExtraBold', BODY = 'DM Sans 9pt';
var W = 1080, H = 1920, DUR = 48.5;

function hex(h) { return [parseInt(h.substr(0, 2), 16) / 255, parseInt(h.substr(2, 2), 16) / 255, parseInt(h.substr(4, 2), 16) / 255]; }
function item(n) { for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == n) return app.project.item(i); return null; }
function T(l) { return l.property('Transform'); }

// Keys with a smooth ease on every key (influence %, default 80).
function keys(prop, ts, vs, infl) {
  for (var i = 0; i < ts.length; i++) prop.setValueAtTime(ts[i], vs[i]);
  var e1 = [new KeyframeEase(0, infl || 80)], en = [];
  var n = prop.value instanceof Array ? prop.value.length : 1;
  for (var d = 0; d < n; d++) en.push(new KeyframeEase(0, infl || 80));
  for (var k = 1; k <= prop.numKeys; k++) { try { prop.setTemporalEaseAtKey(k, e1, e1); } catch (x) { try { prop.setTemporalEaseAtKey(k, en, en); } catch (y) {} } }
}

function text(comp, s, font, size, color, pos, just) {
  var l = comp.layers.addText(s), p = l.property('Source Text'), d = p.value;
  d.font = font; d.fontSize = size; d.fillColor = color; d.applyFill = true; d.applyStroke = false;
  d.justification = just || ParagraphJustification.CENTER_JUSTIFY; d.leading = Math.round(size * 1.08); d.autoLeading = false;
  p.setValue(d); T(l).property('Position').setValue(pos); return l;
}
// Text centred on (x, y) by its own bounds, so it can be scaled from its middle.
function centred(comp, s, font, size, color, x, y) {
  var l = text(comp, s, font, size, color, [0, 0]), r = l.sourceRectAtTime(DUR / 2, false);
  T(l).property('Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
  T(l).property('Position').setValue([x, y]); return l;
}
function rect(comp, name, size, color, pos, round) {
  var l = comp.layers.addShape(); l.name = name;
  var g = l.property('Contents').addProperty('ADBE Vector Group');
  var r = g.property('Contents').addProperty('ADBE Vector Shape - Rect');
  r.property('Size').setValue(size); r.property('Roundness').setValue(round || 0);
  g.property('Contents').addProperty('ADBE Vector Graphic - Fill').property('Color').setValue(color);
  T(l).property('Position').setValue(pos); return l;
}
function path(comp, name, pts, color) {
  var l = comp.layers.addShape(); l.name = name;
  var g = l.property('Contents').addProperty('ADBE Vector Group');
  var sh = new Shape(); sh.vertices = pts; sh.closed = true;
  g.property('Contents').addProperty('ADBE Vector Shape - Group').property('Path').setValue(sh);
  g.property('Contents').addProperty('ADBE Vector Graphic - Fill').property('Color').setValue(color);
  T(l).property('Position').setValue([0, 0]); T(l).property('Anchor Point').setValue([0, 0]); return l;
}
function span(l, a, b) { l.inPoint = a; l.outPoint = b; return l; }

// Animations
function rise(l, t, dy, d) {
  var p = T(l).property('Position'), v = p.value;
  keys(p, [t, t + (d || 0.45)], [[v[0], v[1] + (dy || 40)], v], 85);
  keys(T(l).property('Opacity'), [t, t + 0.3], [0, 100]);
}
function fadeOut(l, t, dy) {
  var p = T(l).property('Position'), v = p.valueAtTime(t, false);
  keys(p, [t, t + 0.3], [v, [v[0], v[1] - (dy || 30)]], 70);
  keys(T(l).property('Opacity'), [t, t + 0.25], [100, 0]);
}
function pop(l, t) {
  keys(T(l).property('Scale'), [t, t + 0.22, t + 0.36], [[0, 0], [110, 110], [100, 100]], 70);
  keys(T(l).property('Opacity'), [t, t + 0.12], [0, 100]);
}

// Shrinks a text to a width, whatever the language.
function fit(l, max) {
  var w = l.sourceRectAtTime(DUR / 2, false).width; if (w <= max) return l;
  var p = l.property('Source Text'), d = p.value; d.fontSize = Math.floor(d.fontSize * max / w); p.setValue(d); return l;
}
function widthOf(s, font, size) {
  var l = text(comp, s, font, size, INK, [0, 0]), w = l.sourceRectAtTime(DUR / 2, false).width; l.remove(); return w;
}

var comp = item(COMP);
comp.duration = DUR;
comp.bgColor = PAPER;
var logo = comp.layer('Logo');

// ---- Screen and phone: this reel's copies of Screen 3D and Phone 3D, playing screen-<lang>.mp4 at the reel's own times
var oldP = item('Phone 3D · ' + COMP); if (oldP) oldP.remove();
var oldS = item('Screen 3D · ' + COMP); if (oldS) oldS.remove();
var screenComp = item('Screen 3D').duplicate(); screenComp.name = 'Screen 3D · ' + COMP;
screenComp.parentFolder = item('Screen 3D').parentFolder;
screenComp.layer('tabs.mp4').replaceSource(item('screen-' + LANG + '.mp4'), false);
var phoneComp = item('Phone 3D').duplicate(); phoneComp.name = 'Phone 3D · ' + COMP; phoneComp.duration = DUR;
phoneComp.parentFolder = item('Phone 3D').parentFolder;
var model = phoneComp.layer('Phone model'), screen = phoneComp.layer('Screen');
screen.replaceSource(screenComp, false);
model.outPoint = DUR; screen.outPoint = DUR;

// The screen is 0.377 reel px per source px at scale 100, centred on source y 1222. Its top stays at TOP, under the
// captions: big for the shots whose action is in the upper part of the app, smaller to show whole screens.
var TOP = 512, BIG = 190, WHOLE = 150, OUT = 40.5;
function cy(s) { return TOP + 1222 * 0.377 * s / 100; }
var SPLIT_X = 610;  // the phone moves right in the split shot: its labels are on the left
function inSplit(t) { return t > 20.6 && t < 24.4; }
function scaleAt(t) { return inScan(t) ? SCAN : inSplit(t) || t > 29.1 && t < 36 ? WHOLE : BIG; }
// In the scan shot the whole phone moves up, over the caption's place, to bring the reference found (source y 1836) to y 1310
function inScan(t) { return t > 14.3 && t < 15.6; }
var SCAN = 165, SCAN_Y = 170 + 1222 * 0.377 * SCAN / 100;
// The capture is stretched 7% sideways to fill the 3D phone's screen.
function onScreen(t, sx, sy) { var k = 0.377 * scaleAt(t) / 100; return [(inSplit(t) ? SPLIT_X : 540) + (sx - 540) * k * 1.07, (inScan(t) ? SCAN_Y : cy(scaleAt(t))) + (sy - 1222) * k]; }
var mp = T(model).property('Position'), ms = T(model).property('Scale'),
  ry = T(model).property('Y Rotation'), rx = T(model).property('X Rotation');
keys(mp, [2, 2.85, 13.85, 14.3, 15.6, 16.05, 20.3, 20.7, 24.3, 24.7, 28.85, 29.25, 35.8, 36.2, OUT - 0.1, OUT + 0.5],
  [[540, 3000, 0], [540, cy(BIG), 0], [540, cy(BIG), 0], [540, SCAN_Y, 0], [540, SCAN_Y, 0], [540, cy(BIG), 0], [540, cy(BIG), 0], [SPLIT_X, cy(WHOLE), 0], [SPLIT_X, cy(WHOLE), 0], [540, cy(BIG), 0], [540, cy(BIG), 0], [540, cy(WHOLE), 0], [540, cy(WHOLE), 0], [540, cy(BIG), 0], [540, cy(BIG), 0], [540, 3300, 0]], 85);
keys(ms, [2, 13.85, 14.3, 15.6, 16.05, 20.3, 20.7, 24.3, 24.7, 28.85, 29.25, 35.8, 36.2], [[BIG, BIG, BIG], [BIG, BIG, BIG], [SCAN, SCAN, SCAN], [SCAN, SCAN, SCAN], [BIG, BIG, BIG], [BIG, BIG, BIG], [WHOLE, WHOLE, WHOLE], [WHOLE, WHOLE, WHOLE], [BIG, BIG, BIG], [BIG, BIG, BIG], [WHOLE, WHOLE, WHOLE], [WHOLE, WHOLE, WHOLE], [BIG, BIG, BIG]], 85);
keys(ry, [2, 2.85, 7.5, 11.5, 14.3, 15.6, 17, 20.3, 20.7, 24.3, 24.7, 28.85, 29.25, 32, 35.8, 36.2, OUT - 0.1, OUT + 0.5],
  [-32, -3, 3, -3, 0, 0, 3, -2, 0, 0, 3, -3, -10, 9, -9, 3, -2, 14], 60);
keys(rx, [2, 2.85, OUT - 0.1, OUT + 0.5], [18, 1, 1, 24], 75);

// ---- Layers, bottom to top
var phone = comp.layers.add(phoneComp); phone.name = 'Phone'; span(phone, 2, OUT + 0.6);

// ---- One caption per shot, always in the same place above the phone
var shots = [['switch', 2.6, 7.5], ['goto', 7.5, 11.5], ['scan', 11.5, 13.95], ['brush', 17, 20.5], ['split', 20.5, 24.5], ['search', 24.5, 29],
  ['daily', 29, 32], ['styles', 32, 36], ['offline', 36, OUT]];
for (var i = 0; i < shots.length; i++) {
  var lines = TEXT.captions[shots[i][0]], y0 = lines.length > 1 ? 300 : 350;
  for (var j = 0; j < lines.length; j++) {
    var cl = fit(text(comp, lines[j], DISPLAY, 82, j == lines.length - 1 ? WINE : INK, [540, y0 + j * 92]), 860), c0 = shots[i][1] + j * 0.1;
    span(cl, c0, shots[i][2]); rise(cl, c0, 36, 0.35); fadeOut(cl, shots[i][2] - 0.2, 16);
  }
}

// ---- Finger dot on each tap
function disc(name, size, fill, opacity) {
  var l = comp.layers.addShape(); l.name = name;
  var g = l.property('Contents').addProperty('ADBE Vector Group');
  g.property('Contents').addProperty('ADBE Vector Shape - Ellipse').property('Size').setValue([size, size]);
  var f = g.property('Contents').addProperty('ADBE Vector Graphic - Fill');
  f.property('Color').setValue(fill); f.property('Opacity').setValue(opacity);
  T(l).property('Position').setValue([0, 0]); return l;
}
function ripple(p, t, above) {
  var r = comp.layers.addShape(); r.name = 'Ripple ' + t;
  var g = r.property('Contents').addProperty('ADBE Vector Group');
  g.property('Contents').addProperty('ADBE Vector Shape - Ellipse').property('Size').setValue([70, 70]);
  var st = g.property('Contents').addProperty('ADBE Vector Graphic - Stroke');
  st.property('Color').setValue(WINE); st.property('Stroke Width').setValue(6);
  T(r).property('Position').setValue(p); span(r, t, t + 0.5);
  keys(T(r).property('Scale'), [t, t + 0.45], [[40, 40], [240, 240]], 60);
  keys(T(r).property('Opacity'), [t, t + 0.45], [90, 0], 60);
  r.moveAfter(above);
}
// reel time, then where it lands in the recording (1080 x 2444)
var taps = [[4.5, 350, 345], [6, 100, 345], [10, 400, 925], [12.25, 836, 748], [14.5, 420, 1186], [15.5, 400, 1836],
  [17.5, 540, 620], [18.25, 1032, 1314], [19, 547, 1314], [21, 540, 1690], [26.75, 400, 499], [37, 414, 1120]];
for (var ti = 0; ti < taps.length; ti++) {
  var t = taps[ti][0], p = onScreen(t, taps[ti][1], taps[ti][2]), near = ti && t - taps[ti - 1][0] < 1.01, lead = near ? 0.24 : 0.4;
  var q = near ? onScreen(t, taps[ti - 1][1], taps[ti - 1][2]) : [p[0] + 200, p[1] + 260];
  var shadow = disc('Tap shadow ' + t, 80, INK, 12);
  try { var bl = shadow.property('Effects').addProperty('ADBE Gaussian Blur 2'); bl.property('Blurriness').setValue(18); } catch (x) {}
  var dot = disc('Tap dot ' + t, 72, PAPER, 45);  // translucent: what it taps stays readable under it
  var ring = dot.property('Contents').property(1).property('Contents').addProperty('ADBE Vector Graphic - Stroke');
  ring.property('Color').setValue(WINE); ring.property('Stroke Width').setValue(4); ring.property('Opacity').setValue(70);
  var fill = dot.property('Contents').property(1).property('Contents').property('ADBE Vector Graphic - Fill').property('Color');
  if (LANG == 'fr' && t == 26.75) { dot.enabled = shadow.enabled = false; continue; }  // Enter there: the app's suggestion has no capital on "Dieu"
  span(dot, t - lead, t + 0.26); span(shadow, t - lead, t + 0.26);
  keys(T(dot).property('Position'), [t - lead, t - 0.03, t + 0.26], [q, p, p], 80);
  keys(T(dot).property('Scale'), [t - 0.03, t + 0.03, t + 0.15], [[100, 100], [78, 78], [100, 100]], 70);
  keys(T(dot).property('Opacity'), [t - lead, t - lead + 0.1, t + 0.14, t + 0.26], [0, 100, 100, 0]);
  keys(fill, [t - 0.03, t + 0.03, t + 0.15], [PAPER, PEACH, PAPER], 70);
  shadow.parent = dot; T(shadow).property('Position').setValue([0, 8]); shadow.moveAfter(dot);
  ripple(p, t + 0.01, shadow);
}

// ---- Split shot: a label and an arrow for each version, an outline around the compared one
function strokePath(name, pts, tin, tout, color, w, t0, d) {
  var l = comp.layers.addShape(); l.name = name;
  var c = l.property('Contents').addProperty('ADBE Vector Group').property('Contents'), sh = new Shape();
  sh.vertices = pts; sh.inTangents = tin; sh.outTangents = tout; sh.closed = false;
  c.addProperty('ADBE Vector Shape - Group').property('Path').setValue(sh);
  var tr = c.addProperty('ADBE Vector Filter - Trim'), st = c.addProperty('ADBE Vector Graphic - Stroke');
  st.property('Color').setValue(color); st.property('Stroke Width').setValue(w);
  st.property('Line Cap').setValue(2); st.property('Line Join').setValue(2);
  T(l).property('Position').setValue([0, 0]); T(l).property('Anchor Point').setValue([0, 0]);
  span(l, t0, SPLIT_END); keys(tr.property('End'), [t0, t0 + d], [0, 100], 70);
  keys(T(l).property('Opacity'), [SPLIT_END - 0.25, SPLIT_END], [100, 0]);
}
function splitLabel(lines, y, color, t0) {
  for (var i = 0; i < lines.length; i++) {
    var l = fit(text(comp, lines[i], DISPLAY, 42, color, [140, y + i * 46]), 208);
    span(l, t0 + i * 0.06, SPLIT_END); rise(l, t0 + i * 0.06, 24, 0.35); fadeOut(l, SPLIT_END - 0.25, 12);
  }
  var a = y + 72, tip = [334, y + 158];  // a curved arrow from under the label into its panel
  strokePath('Arrow ' + y, [[142, a], tip], [[0, 0], [-90, 4]], [[4, 60], [0, 0]], color, 10, t0 + 0.2, 0.35);
  strokePath('Arrow head ' + y, [[tip[0] - 30, tip[1] - 26], tip, [tip[0] - 28, tip[1] + 28]], [[0, 0], [0, 0], [0, 0]], [[0, 0], [0, 0], [0, 0]], color, 10, t0 + 0.48, 0.15);
}
var SPLIT_END = 24.3, p0 = onScreen(22, 10, 1436), p1 = onScreen(22, 1070, 2370), TERRA = hex('CC5B36');
splitLabel(TEXT.split.main, 850, INK, 20.8);
splitLabel(TEXT.split.compared, 1370, TERRA, 21.75);
function outline(name, a, b, t0, t1) {
  var l = comp.layers.addShape(); l.name = name;
  var c = l.property('Contents').addProperty('ADBE Vector Group').property('Contents'), q = c.addProperty('ADBE Vector Shape - Rect');
  q.property('Size').setValue([b[0] - a[0], b[1] - a[1]]); q.property('Roundness').setValue(26);
  var st = c.addProperty('ADBE Vector Graphic - Stroke'); st.property('Color').setValue(TERRA); st.property('Stroke Width').setValue(4);
  T(l).property('Position').setValue([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
  span(l, t0, t1); keys(T(l).property('Opacity'), [t0, t0 + 0.15, t1 - 0.2, t1], [0, 100, 100, 0]);
}
outline('Compared outline', p0, p1, 21.6, SPLIT_END);
outline('Reference found', onScreen(15, 14, 1784), onScreen(15, 1066, 1898), 14.65, 15.55);

// ---- End card
var E = TEXT.endCard, r = logo.sourceRectAtTime(DUR - 1, false);
T(logo).property('Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
T(logo).property('Position').setValue([540, 560]);
span(logo, OUT + 0.2, DUR);
keys(T(logo).property('Scale'), [OUT + 0.25, OUT + 0.5, OUT + 0.65], [[0, 0], [158, 158], [145, 145]], 70);
keys(T(logo).property('Rotation'), [OUT + 0.25, OUT + 0.65], [-12, 0], 80);
keys(T(logo).property('Opacity'), [OUT + 0.25, OUT + 0.35], [0, 100]);
var name = text(comp, E.name, DISPLAY, 150, WINE, [540, 865]); span(name, OUT + 0.35, DUR); rise(name, OUT + 0.35, 50, 0.4);
var by = text(comp, E.by, BODY, 44, INK_MUTED, [540, 945]); span(by, OUT + 0.45, DUR); rise(by, OUT + 0.45, 30, 0.4);

// The facts pop one per beat, on as many rows as they need, then leave for the call to action.
var FACTS_END = 44.05, ft = [41.25, 41.75, 42.25, 42.75], rows = [[]], rw = [0], MAXW = 800;
for (var f = 0; f < E.facts.length; f++) {
  var w = widthOf(E.facts[f], BODY, 46) + 72, n = rows.length - 1;
  if (rw[n] && rw[n] + 20 + w > MAXW) { rows.push([]); rw.push(0); n++; }
  rows[n].push([f, w]); rw[n] += (rw[n] ? 20 : 0) + w;
}
for (n = 0; n < rows.length; n++) {
  var x = 540 - rw[n] / 2, y = 1130 + n * 110;
  for (f = 0; f < rows[n].length; f++) {
    var fi = rows[n][f][0], fw = rows[n][f][1], ftx = centred(comp, E.facts[fi], BODY, 46, WINE, x + fw / 2, y);
    var pill = rect(comp, 'Fact ' + E.facts[fi], [fw, 86], BLUSH, [x + fw / 2, y], 43); pill.moveAfter(ftx);
    for (var pi = 0, both = [pill, ftx]; pi < 2; pi++) {
      span(both[pi], ft[fi], FACTS_END); pop(both[pi], ft[fi]); fadeOut(both[pi], FACTS_END - 0.28, 40);
    }
    x += fw + 20;
  }
}

// One call to action: the early access, then the button that says how
for (i = 0; i < E.earlyAccess.length; i++) {
  var ea = fit(text(comp, E.earlyAccess[i], DISPLAY, 108, i ? WINE : INK, [540, 1140 + i * 118]), 860);
  span(ea, 44 + i * 0.1, DUR); rise(ea, 44 + i * 0.1, 60, 0.45);
}
var cta = fit(text(comp, E.action, BODY, 48, PAPER, [0, 0]), 700), cr = cta.sourceRectAtTime(DUR / 2, false);
T(cta).property('Anchor Point').setValue([cr.left + cr.width / 2, cr.top + cr.height / 2]); T(cta).property('Position').setValue([540, 1400]);
var ctaBg = rect(comp, 'CTA', [cr.width + 120, 124], WINE, [540, 1400], 62); ctaBg.moveAfter(cta);
span(cta, 45, DUR); span(ctaBg, 45, DUR); pop(ctaBg, 45); pop(cta, 45.04);
var pt = [45, 45.22, 45.36], pv = [[0, 0], [110, 110], [100, 100]];
for (var b = 46; b < 48.4; b += 0.5) { pt.push(b - 0.12, b, b + 0.25); pv.push([100, 100], [106, 106], [100, 100]); }  // pulses on the beat
keys(T(ctaBg).property('Scale'), pt, pv, 70);
var plat = text(comp, E.platform, BODY, 36, INK_MUTED, [540, 1530]); span(plat, 45.25, DUR); rise(plat, 45.25, 20, 0.4);

// ---- Hook on ink, then the ink wipe (everything on ink is parented to it and leaves with it)
function wave(color, name) {
  var pts = [[-200, -400], [1280, -400]];
  for (var xx = 1280; xx >= -200; xx -= 40) pts.push([xx, 1990 + 42 * Math.sin(xx * 0.009 + 1.3) + 22 * Math.sin(xx * 0.023)]);
  return path(comp, name, pts, color);
}
var HOOK_END = 3, peach = wave(PEACH, 'Wipe peach'), ink = wave(INK, 'Ink');
span(peach, 0, HOOK_END); span(ink, 0, HOOK_END);
var H = TEXT.hook, HS = 168;
for (i = 0; i < H.lines.length; i++) HS = Math.min(HS, Math.floor(168 * 900 / widthOf(H.lines[i], DISPLAY, 168)));
for (i = 0; i < H.lines.length; i++) {
  var hy = 960 + (i - (H.lines.length - 1) / 2) * HS * 1.15, at = H.lines[i].indexOf(H.underline);
  if (at >= 0) {  // a brush stroke under the word, placed from the text's own widths
    var full = widthOf(H.lines[i], DISPLAY, HS), word = widthOf(H.underline, DISPLAY, HS),
      left = full - widthOf(H.lines[i].substr(at), DISPLAY, HS), bx = 540 - full / 2 + left - 14, bw = word + 28;
    var br = path(comp, 'Hook brush', [[0, 6], [bw * 0.3, 0], [bw * 0.7, 3], [bw, -4], [bw + 12, 10], [bw - 6, 24], [bw * 0.6, 27], [bw * 0.25, 24], [4, 30], [-10, 18]], hex('CC5B36'));
    T(br).property('Position').setValue([bx, hy + 26]); span(br, 1, HOOK_END); br.parent = ink;
    keys(T(br).property('Scale'), [1, 1.35], [[0, 100], [100, 100]], 85);
  }
  var hl = text(comp, H.lines[i], DISPLAY, HS, i ? PEACH : PAPER, [540, hy]);
  span(hl, i * 0.5, HOOK_END); if (i) rise(hl, i * 0.5, 60, 0.4); hl.parent = ink;  // the first line is there from the first frame
}
// The wipe is keyed last: parenting to the ink compensates for the ink's position at the app's current time,
// so the ink must still be at rest when the hook layers are parented to it.
keys(T(ink).property('Position'), [1.9, 2.7], [[0, 0], [0, -2500]], 75);
keys(T(peach).property('Position'), [1.95, 2.78], [[0, 0], [0, -2500]], 75);

// ---- Sound effects (assets/sfx, CC0 / CC BY: see assets/sfx/CREDITS.md). Levels in dB, over the music.
function sfx(file, t, db) {
  var it = item(file); if (!it) return;
  var l = comp.layers.add(it); l.name = 'SFX ' + file + ' @' + t; l.startTime = t;
  l.property('Audio').property('Audio Levels').setValue([db, db]);
}
sfx('tick.wav', 0, -9); sfx('tick.wav', 0.5, -8);   // the hook's lines
sfx('marker.wav', 1, -8);                           // the brush under the word
sfx('whoosh.wav', 1.9, -3);                         // ink wipe, on the drop
for (i = 0; i < taps.length; i++) sfx('tap.wav', taps[i][0], i % 2 ? -7 : -6);
for (i = 0; i < 4; i++) sfx('tick.wav', 8.25 + i * 0.25, i % 2 ? -9 : -7);   // 1 p 5 7
sfx('pop.wav', 10.25, -10);                         // 1 Peter 5:7
sfx('pop.wav', 13, -8);                             // the boxes
sfx('marker.wav', 19.05, -6);                       // highlight
sfx('page-flip.wav', 21.15, -8);                    // the second version
sfx('pop.wav', 20.8, -11); sfx('pop.wav', 21.75, -9); // its labels
for (i = 0; i < 12; i++) sfx('tick.wav', 24.75 + i * 0.125, i % 2 ? -11 : -9);  // be still and know
sfx('whoosh.wav', 28.85, -10);                      // zoom out
sfx('page-flip.wav', 28.95, -9);                    // daily verse
sfx('page-flip.wav', 31.95, -10);                   // Psalm 23
sfx('tick.wav', 33, -6); sfx('tick.wav', 34.5, -6); // dark, Crayon
sfx('whoosh.wav', 35.8, -10);                       // zoom in
sfx('whoosh.wav', OUT - 0.1, -7);                   // the phone drops away
sfx('pop.wav', OUT + 0.25, -6);                     // logo
for (i = 0; i < E.facts.length; i++) sfx('pop.wav', ft[i], i % 2 ? -11 : -9);
sfx('pop.wav', 44, -7);                             // early access
sfx('chime.wav', 45, -6);                           // the button

// ---- Music (assets/music): from 78.15 s its second drop lands at 2 s. It is mastered at -8.2 LUFS.
var music = comp.layers.add(item('jonasblakewood-positive-positive-music-300530.mp3'));
music.name = 'Music'; music.startTime = -78.15; music.inPoint = 0; music.outPoint = DUR;
var lv = music.property('Audio').property('Audio Levels');
lv.setValueAtTime(0, [-10, -10]); lv.setValueAtTime(47, [-10, -10]); lv.setValueAtTime(DUR, [-50, -50]);
'built: ' + comp.numLayers + ' layers';
