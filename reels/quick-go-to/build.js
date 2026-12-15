// Builds the "Go-to reel" composition in EffectCraft (After Effects-style scripting).
// Run with reels/quick-go-to/build.sh: it creates or clears the comp, pastes the logo, then runs this file.
// Times follow the voiceover (assets/quick-go-to.flac); source times follow quick-go-to/goto.mp4.

var PAPER = hex('FFF9FA'), BLUSH = hex('FFE5D8'), PEACH = hex('FFC4AD'), WINE = hex('7F0032'),
  INK = hex('230008'), INK_MUTED = hex('524D4E'), LINE = hex('EADCDF');
var DISPLAY = 'Bricolage Grotesque 96pt ExtraBold', BODY = 'DM Sans 9pt';
var W = 1080, H = 1920, DUR = 25;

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

var comp = item('Go-to reel');
comp.duration = DUR;
comp.bgColor = PAPER;
var logo = comp.layer('Logo');

// ---- Voice: quiet (-26 LUFS) but peaky: compress it with makeup gain and limit it,
// render.sh then masters the export to -14 LUFS, -1.5 dBTP.
var audio = comp.layers.add(item('quick-go-to.flac')); audio.name = 'Voice'; audio.startTime = 0;
audio.property('Audio').property('Audio Levels').setValue([0, 0]);
var cmp = audio.property('Effects').addProperty('ec.audio.compressor');
cmp.property('Threshold (dB)').setValue(-28); cmp.property('Ratio (x:1)').setValue(4); cmp.property('Knee (dB)').setValue(8);
cmp.property('Attack (ms)').setValue(3); cmp.property('Makeup Gain (dB)').setValue(10); cmp.property('Output Limit (dB)').setValue(-2);

// ---- Screen and phone: reel-only copies of Screen 3D and Phone 3D, playing goto.mp4
var oldP = item('Phone 3D · Go-to'); if (oldP) oldP.remove();
var oldS = item('Screen 3D · Go-to'); if (oldS) oldS.remove();
var SRC_END = 29.5;  // goto.mp4 is 29.62 s: never map past its last frame
var screenComp = item('Screen 3D').duplicate(); screenComp.name = 'Screen 3D · Go-to';
screenComp.parentFolder = item('Screen 3D').parentFolder;
screenComp.layer('tabs.mp4').replaceSource(item('goto.mp4'), false);
var phoneComp = item('Phone 3D').duplicate(); phoneComp.name = 'Phone 3D · Go-to'; phoneComp.duration = DUR;
phoneComp.parentFolder = item('Phone 3D').parentFolder;
var model = phoneComp.layer('Phone model'), screen = phoneComp.layer('Screen');
screen.replaceSource(screenComp, false);
model.outPoint = DUR; screen.outPoint = DUR;

// Reel time -> goto.mp4 time. Keys: "1" 3.0, "p" 3.5, "5" 4.5, "7" 4.75, tap 6.3, 1 Peter 5 at 6.75;
// ps11911 typed 13.2-15.5, tap 17.3, Psalm 119 at 17.5; he111 typed 23.7-25.75, tap 27.55, Hebrews 11 at 27.75.
// The empty go-to and the long holds are cut, the typing of ps and he runs about 1.6x.
screen.timeRemapEnabled = true;
var tr = screen.property('Time Remap');
while (tr.numKeys) tr.removeKey(1);
var remap = [[0, 2.75], [8.4, 2.95], [8.8, 3.45], [9.2, 4.45], [9.65, 4.75], [10.1, 6.3], [10.45, 6.75], [11.3, 7.6],
  [11.334, 13.2], [12.8, 15.5], [12.834, 16.95], [13.2, 17.55], [13.44, 17.8],
  [13.474, 23.7], [14.7, 25.75], [14.734, 27.3], [15.15, 27.75], [18.5, SRC_END], [DUR, SRC_END]];
for (var i = 0; i < remap.length; i++) tr.setValueAtTime(remap[i][0], remap[i][1]);
for (var k = 1; k <= tr.numKeys; k++) tr.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);

// Model moves. The screen is 0.377 reel px per source px at scale 100, centred on source y 1222.
// Zoomed, the go-to field and its suggestions (source y ~860) sit just above the reel's middle.
var ZS = 175, ZY = 960 + (1222 - 860) * 0.377 * ZS / 100;
function onScreen(sx, sy) { return [540 + (sx - 540) * 0.377 * ZS / 100, ZY + (sy - 1222) * 0.377 * ZS / 100]; }
var mp = T(model).property('Position'), ms = T(model).property('Scale'),
  ry = T(model).property('Y Rotation'), rx = T(model).property('X Rotation');
keys(mp, [7.7, 8.4, 15.1, 15.75, 17.85, 18.45],
  [[540, 3000, 0], [540, ZY, 0], [540, ZY, 0], [540, 1150, 0], [540, 1150, 0], [540, 3100, 0]], 85);
keys(ms, [7.7, 8.4, 15.1, 15.75], [[ZS, ZS, ZS], [ZS, ZS, ZS], [ZS, ZS, ZS], [100, 100, 100]], 85);
keys(ry, [7.7, 8.4, 15.1, 15.75, 17.85], [-30, -3, 3, -14, 10], 75);
keys(rx, [7.7, 8.4, 15.1, 15.75, 17.85, 18.45], [16, 2, 1, 4, 2, 24], 75);

// ---- Layers, bottom to top
var phone = comp.layers.add(phoneComp); phone.name = 'Phone'; span(phone, 7.6, DUR);

// Turn: "What if you could just type it?" on paper, revealed by the wipe
var turn1 = text(comp, 'What if you could', DISPLAY, 96, INK, [540, 900]);
var turn2 = centred(comp, 'just type it?', DISPLAY, 112, WINE, 540, 985);
var t2r = turn2.sourceRectAtTime(DUR / 2, false);
var hl = rect(comp, 'Type highlight', [t2r.width + 40, 64], PEACH, [540 - (t2r.width + 40) / 2, 1012], 32);
hl.property('Contents').property(1).property('Contents').property(1).property('Position').setValue([(t2r.width + 40) / 2, 0]);
T(hl).property('Anchor Point').setValue([0, 0]);
hl.moveAfter(turn2);
span(hl, 6.4, 8.3); span(turn1, 6.4, 8.3); span(turn2, 6.4, 8.3);
rise(turn1, 6.85, 40); pop(turn2, 7.2);
keys(T(hl).property('Scale'), [7.5, 7.95], [[0, 100], [100, 100]], 85);
for (var tl = 0, ls = [turn1, turn2, hl]; tl < ls.length; tl++) fadeOut(ls[tl], 7.85, 260);

// Payoff captions
function chip(label, version, t0, t1, y) {
  var tx = text(comp, label, BODY, 42, INK, [0, 0]), vb = text(comp, version, BODY, 28, PAPER, [0, 0]);
  var a = tx.sourceRectAtTime(t0, false), b = vb.sourceRectAtTime(t0, false);
  var pad = 34, gap = 18, badgeW = b.width + 26, w = pad + a.width + gap + badgeW + pad, x0 = 540 - w / 2;
  var bg = rect(comp, 'Chip ' + label, [w, 84], BLUSH, [540, y], 42);
  var badge = rect(comp, 'Badge ' + label, [badgeW, 44], WINE, [x0 + pad + a.width + gap + badgeW / 2, y], 12);
  bg.moveAfter(tx); badge.moveBefore(bg); vb.moveBefore(badge); tx.moveBefore(vb);
  T(tx).property('Position').setValue([x0 + pad + a.width / 2 - (a.left + a.width / 2), y - (a.top + a.height / 2)]);
  T(vb).property('Position').setValue([x0 + pad + a.width + gap + badgeW / 2 - (b.left + b.width / 2), y - (b.top + b.height / 2)]);
  var all = [bg, badge, tx, vb];
  for (var i = 0; i < all.length; i++) { span(all[i], t0, t1); rise(all[i], t0, 30, 0.4); fadeOut(all[i], t1 - 0.3, 20); }
}
function caption(lines, y, t0, t1, color) {
  for (var i = 0; i < lines.length; i++) {
    var l = text(comp, lines[i], DISPLAY, 76, color || INK, [540, y + i * 86]);
    span(l, t0 + i * 0.12, t1); rise(l, t0 + i * 0.12, 36, 0.45); fadeOut(l, t1 - 0.3, 20);
  }
}

// "One P, five, seven": each key pops as it is said
var typed = ['1', 'p', '5', '7'], kt = [8.49, 8.81, 9.22, 9.65], KW = 128, KG = 22;
for (var ki = 0; ki < typed.length; ki++) {
  var kx = 540 - (typed.length * KW + (typed.length - 1) * KG) / 2 + KW / 2 + ki * (KW + KG), ky = 230;
  var cap = rect(comp, 'Key ' + typed[ki], [KW, 144], BLUSH, [kx, ky], 30);
  var kl = centred(comp, typed[ki], DISPLAY, 96, WINE, kx, ky - 4);
  span(cap, kt[ki], 10.4); span(kl, kt[ki], 10.4); pop(cap, kt[ki]); pop(kl, kt[ki]);
  fadeOut(cap, 10.1, 20); fadeOut(kl, 10.1, 20);
}
chip('1 Pet 5', 'KJV', 10.45, 11.35, 130); caption(['You’re there.'], 255, 10.5, 11.35);  // voice 10.50-10.93
caption(['The right verse,', 'as fast as you type.'], 200, 11.42, 13.35);                     // voice 11.42-13.04
caption(['Short book names', 'work too.'], 200, 13.49, 15.05);                                 // voice 13.49-14.73
caption(['We built a Bible app', 'with you in mind,'], 260, 15.1, 16.75);                      // voice 15.10-16.65
caption(['to help you enjoy', 'reading the Word.'], 260, 16.76, 18.2, WINE);                    // voice 16.76-18.10

// ---- Finger dot on each suggestion it taps (source x 400; rows at source y 925, 838, 750)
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
var taps = [[10.08, 925], [13.12, 838], [14.95, 750]];
for (var ti = 0; ti < taps.length; ti++) {
  var t = taps[ti][0], p = onScreen(400, taps[ti][1]), from = [p[0] + 260, p[1] + 300];
  var shadow = disc('Tap shadow ' + t, 80, INK, 12);
  try { var bl = shadow.property('Effects').addProperty('ADBE Gaussian Blur 2'); bl.property('Blurriness').setValue(18); } catch (x) {}
  var dot = disc('Tap dot ' + t, 72, PAPER, 45);  // translucent: the suggestion stays readable under it
  var ring = dot.property('Contents').property(1).property('Contents').addProperty('ADBE Vector Graphic - Stroke');
  ring.property('Color').setValue(WINE); ring.property('Stroke Width').setValue(4); ring.property('Opacity').setValue(70);
  var fill = dot.property('Contents').property(1).property('Contents').property('ADBE Vector Graphic - Fill').property('Color');
  span(dot, t - 0.4, t + 0.35); span(shadow, t - 0.4, t + 0.35);
  keys(T(dot).property('Position'), [t - 0.4, t - 0.05, t + 0.35], [from, p, p], 80);
  keys(T(dot).property('Scale'), [t - 0.02, t + 0.04, t + 0.18], [[100, 100], [78, 78], [100, 100]], 70);
  keys(T(dot).property('Opacity'), [t - 0.4, t - 0.28, t + 0.2, t + 0.35], [0, 100, 100, 0]);
  keys(fill, [t - 0.02, t + 0.04, t + 0.18], [PAPER, PEACH, PAPER], 70);
  shadow.parent = dot; T(shadow).property('Position').setValue([0, 8]); shadow.moveAfter(dot);
  ripple(p, t + 0.02, shadow);
}

// ---- End card
if (logo) {
  var r = logo.sourceRectAtTime(22, false);
  T(logo).property('Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
  T(logo).property('Position').setValue([540, 600]);
  span(logo, 18.15, DUR);
  keys(T(logo).property('Scale'), [18.2, 18.5, 18.7], [[0, 0], [158, 158], [145, 145]], 70);
  keys(T(logo).property('Rotation'), [18.2, 18.7], [-12, 0], 80);
  keys(T(logo).property('Opacity'), [18.2, 18.35], [0, 100]);
}
var name = text(comp, 'Bible', DISPLAY, 150, WINE, [540, 905]); span(name, 18.3, DUR); rise(name, 18.3, 50, 0.5);
var by = text(comp, 'by Tout est accompli', BODY, 44, INK_MUTED, [540, 985]); span(by, 18.4, DUR); rise(by, 18.4, 30, 0.45);

// Each fact pops on its spoken word.
var facts = ['Free', 'No account', 'No ads'], ft = [18.48, 18.92, 19.73], widths = [], fl = [];
for (var f = 0; f < facts.length; f++) {
  var l = text(comp, facts[f], BODY, 40, WINE, [0, 0]); var rr = l.sourceRectAtTime(23, false);
  fl.push([l, rr]); widths.push(rr.width + 64);
}
var total = widths[0] + widths[1] + widths[2] + 2 * 20, x = 540 - total / 2;
for (f = 0; f < facts.length; f++) {
  var cx = x + widths[f] / 2, y = 1130, tl2 = fl[f][0], rr2 = fl[f][1];
  var pill = rect(comp, 'Fact ' + facts[f], [widths[f], 76], BLUSH, [cx, y], 38); pill.moveAfter(tl2);
  span(pill, ft[f], DUR); span(tl2, ft[f], DUR); pop(pill, ft[f]); pop(tl2, ft[f]);
  T(tl2).property('Anchor Point').setValue([rr2.left + rr2.width / 2, rr2.top + rr2.height / 2]);
  T(tl2).property('Position').setValue([cx, y]);
  x += widths[f] + 20;
}

var cta = centred(comp, 'Android only for now  ·  Link in bio', BODY, 42, PAPER, 540, 1300);
var cr = cta.sourceRectAtTime(DUR / 2, false);
var ctaBg = rect(comp, 'CTA', [cr.width + 110, 112], WINE, [540, 1300], 56); ctaBg.moveAfter(cta);
span(cta, 20.72, DUR); span(ctaBg, 20.72, DUR); pop(ctaBg, 20.72); pop(cta, 20.77);  // "Available on Android for now" 20.72
keys(T(ctaBg).property('Scale'), [20.72, 20.94, 21.08, 22.38, 22.68, 22.98, 23.28, 23.58],  // pulses on "tap the link in our bio" 22.38
  [[0, 0], [110, 110], [100, 100], [100, 100], [105, 105], [100, 100], [105, 105], [100, 100]], 70);
var url = text(comp, 'bible-by-tout-est-accompli.pages.dev', BODY, 34, INK_MUTED, [540, 1420]);
span(url, 22.38, DUR); rise(url, 22.38, 20, 0.4);

// ---- Hook on ink, then the ink wipe (everything on ink is parented to it and leaves with it)
function wave(color, name) {
  var pts = [[-200, -400], [1280, -400]];
  for (var xx = 1280; xx >= -200; xx -= 40) pts.push([xx, 1990 + 42 * Math.sin(xx * 0.009 + 1.3) + 22 * Math.sin(xx * 0.023)]);
  return path(comp, name, pts, color);
}
var HOOK_END = 7.1;
var peach = wave(PEACH, 'Wipe peach'), ink = wave(INK, 'Ink');
span(peach, 0, HOOK_END); span(ink, 0, HOOK_END);

var hook = [['Do you struggle', PAPER, 84, 0.1], ['to navigate to', PAPER, 84, 0.8], ['a specific verse?', PEACH, 104, 1.55]];
for (var h = 0; h < hook.length; h++) {
  var hlay = text(comp, hook[h][0], DISPLAY, hook[h][2], hook[h][1], [540, 330 + h * 104]);
  span(hlay, hook[h][3], HOOK_END); rise(hlay, hook[h][3], 44, 0.45); hlay.parent = ink;
}

// Pain: three pickers stack up, Book, then Chapter, then Verse, each picking its part of 1 Peter 5:7.
// Each panel is built in place, parented to a static null, and only then keyed (parenting compensates).
var PW = 460, PH = 560, panels = [];
function panel(title, cx, cy, rot, t) {
  var nul = comp.layers.addNull(); nul.name = 'Panel ' + title;
  T(nul).property('Anchor Point').setValue([0, 0]); T(nul).property('Position').setValue([cx, cy]);
  var parts = [], top = cy - PH / 2, left = cx - PW / 2;
  parts.push(rect(comp, title + ' page', [PW, PH], PAPER, [cx, cy], 30));
  parts.push(rect(comp, title + ' header', [PW, 110], BLUSH, [cx, top + 55], 30));
  parts.push(text(comp, title, DISPLAY, 48, WINE, [left + 36, top + 72], ParagraphJustification.LEFT_JUSTIFY));
  return { nul: nul, parts: parts, top: top + 110, left: left, cx: cx, t: t, rot: rot };
}
function finish(pn, pick, tPick) {
  for (var i = 0; i < pn.parts.length; i++) { span(pn.parts[i], pn.t, HOOK_END); pn.parts[i].parent = pn.nul; }
  span(pn.nul, pn.t, HOOK_END); pn.nul.parent = ink;
  T(pn.nul).property('Rotation').setValue(pn.rot);  // after parenting, or the children cancel it
  keys(T(pn.nul).property('Scale'), [pn.t, pn.t + 0.2, pn.t + 0.32], [[0, 0], [106, 106], [100, 100]], 70);
  if (pick) keys(pick.property('Contents').property(1).property('Contents').property('ADBE Vector Graphic - Fill').property('Color'),
    [tPick, tPick + 0.12], [LINE, PEACH], 70);
  panels.push(pn);
}
// Book: a list, 1 Peter picked
var pb = panel('Book', 320, 1060, -7, 3.42), books = ['Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John'], pickB;
for (var bi = 0; bi < books.length; bi++) {
  var by_ = pb.top + 40 + bi * 56;
  if (bi == 2) { pickB = rect(comp, 'Book pick', [PW - 40, 52], LINE, [pb.cx, by_], 14); pb.parts.push(pickB); }
  pb.parts.push(text(comp, books[bi], BODY, 36, bi == 2 ? WINE : INK_MUTED, [pb.left + 40, by_ + 13], ParagraphJustification.LEFT_JUSTIFY));
}
finish(pb, pickB, 3.95);
// Chapter: 1 to 5, 5 picked
var pc = panel('Chapter', 545, 1200, 3, 4.29), pickC;
for (var c = 0; c < 5; c++) {
  var ccx = pc.cx - 126 + (c % 3) * 126, ccy = pc.top + 100 + Math.floor(c / 3) * 126;
  var cell = rect(comp, 'Chapter ' + (c + 1), [110, 110], LINE, [ccx, ccy], 22); pc.parts.push(cell);
  if (c == 4) pickC = cell;
  pc.parts.push(centred(comp, String(c + 1), DISPLAY, 46, c == 4 ? WINE : INK, ccx, ccy));
}
finish(pc, pickC, 4.6);
// Verse: 1 to 14, 7 picked
var pv = panel('Verse', 760, 1340, 8, 4.75), pickV;
for (var v = 0; v < 14; v++) {
  var vx = pv.cx - 147 + (v % 4) * 98, vy = pv.top + 70 + Math.floor(v / 4) * 98;
  var vc = rect(comp, 'Verse ' + (v + 1), [86, 86], LINE, [vx, vy], 18); pv.parts.push(vc);
  if (v == 6) pickV = vc;
  pv.parts.push(centred(comp, String(v + 1), DISPLAY, 38, v == 6 ? WINE : INK, vx, vy));
}
finish(pv, pickV, 5.15);

var badge = centred(comp, 'Every single time.', BODY, 38, INK, 540, 1745);
var br = badge.sourceRectAtTime(DUR / 2, false);
var badgeBg = rect(comp, 'Badge bg', [br.width + 70, 80], PEACH, [540, 1745], 40); badgeBg.moveAfter(badge);
span(badge, 5.41, HOOK_END); span(badgeBg, 5.41, HOOK_END); pop(badgeBg, 5.41); pop(badge, 5.44);
badge.parent = ink; badgeBg.parent = ink;
keys(T(badgeBg).property('Rotation'), [5.41, 5.76, 5.96, 6.16], [-6, 3, -2, 0], 60);
keys(T(badge).property('Rotation'), [5.41, 5.76, 5.96, 6.16], [-6, 3, -2, 0], 60);

// The wipe is keyed last: parenting to the ink compensates for the ink's position at the app's current time,
// so the ink must still be at rest when the hook layers are parented to it.
keys(T(ink).property('Position'), [6.2, 7.05], [[0, 0], [0, -2500]], 80);
keys(T(peach).property('Position'), [6.215, 7.065], [[0, 0], [0, -2500]], 80);

// ---- Sound effects (assets/sfx, CC0 / CC BY: see assets/sfx/CREDITS.md). Levels in dB, under the voice.
function sfx(file, t, db) {
  var it = item(file); if (!it) return;
  var l = comp.layers.add(it); l.name = 'SFX ' + file + ' @' + t; l.startTime = t;
  l.property('Audio').property('Audio Levels').setValue([db, db]);
}
sfx('tick.wav', 0.1, -11);
sfx('page-flip.wav', 3.3, -9); sfx('page-flip.wav', 4.17, -9); sfx('page-flip.wav', 4.63, -9); // the pickers land
sfx('pop.wav', 5.41, -11);          // "Every single time."
sfx('whoosh.wav', 6.25, -5);        // ink wipe
sfx('pop.wav', 7.2, -11);           // "just type it?"
sfx('marker.wav', 7.5, -11);        // highlight stroke
sfx('whoosh.wav', 7.7, -7);         // phone swings in
for (var si = 0; si < kt.length; si++) sfx('tick.wav', kt[si], -9); // the keys
for (si = 0; si < taps.length; si++) sfx('tap.wav', taps[si][0], -7); // suggestion taps
sfx('pop.wav', 10.45, -13);         // 1 Pet 5 chip
sfx('whoosh.wav', 15.1, -11);       // zoom out
sfx('whoosh.wav', 17.85, -9);       // phone drops away
sfx('pop.wav', 18.2, -7);           // logo
for (si = 0; si < ft.length; si++) sfx('pop.wav', ft[si], -13); // facts
sfx('chime.wav', 20.72, -11);       // download call to action

// ---- Music bed (assets/music). The track is at -15.8 LUFS: -7 dB in the gaps, -13 dB under the voice.
var music = item('atlasaudio-background-music-630757.mp3');
if (music) {
  var ml = comp.layers.add(music); ml.name = 'Music'; ml.startTime = 0; ml.outPoint = DUR;
  var lv = ml.property('Audio').property('Audio Levels');
  // speech segments of quick-go-to.flac; the music only comes back up in gaps of 0.8 s or more
  var speech = [[0, 2.39], [3.42, 23.41]], UNDER = -13, GAP = -7, R = 0.25;
  lv.setValueAtTime(0, [-40, -40]); lv.setValueAtTime(0.5, [UNDER, UNDER]);
  for (var sp = 0; sp < speech.length; sp++) {
    if (sp > 0) lv.setValueAtTime(speech[sp][0], [UNDER, UNDER]);            // back under as the voice starts
    lv.setValueAtTime(speech[sp][1], [UNDER, UNDER]); lv.setValueAtTime(speech[sp][1] + R, [GAP, GAP]);
    if (sp + 1 < speech.length) lv.setValueAtTime(speech[sp + 1][0] - R, [GAP, GAP]); // 0.25 s ramp down
  }
  lv.setValueAtTime(23.9, [GAP, GAP]); lv.setValueAtTime(DUR, [-60, -60]);
}

audio.moveToEnd();
'built: ' + comp.numLayers + ' layers';
