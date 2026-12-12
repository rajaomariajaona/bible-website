// Builds the "Tabs reel" composition in EffectCraft (After Effects-style scripting).
// Run with reels/tabs/build.sh: it clears the comp, pastes the logo, then runs this file.
// Times follow the voiceover (assets/audio1.flac); source times follow tabs/tabs.mp4.

var PAPER = hex('FFF9FA'), BLUSH = hex('FFE5D8'), PEACH = hex('FFC4AD'), WINE = hex('7F0032'),
  INK = hex('230008'), INK_MUTED = hex('524D4E'), LINE = hex('EADCDF');
var DISPLAY = 'Bricolage Grotesque 96pt ExtraBold', BODY = 'DM Sans 9pt';
var W = 1080, H = 1920, DUR = 28;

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
function holdAt(prop, t) { var k = prop.nearestKeyIndex(t); prop.setInterpolationTypeAtKey(k, KeyframeInterpolationType.HOLD, KeyframeInterpolationType.HOLD); }

function text(comp, s, font, size, color, pos, just) {
  var l = comp.layers.addText(s), p = l.property('Source Text'), d = p.value;
  d.font = font; d.fontSize = size; d.fillColor = color; d.applyFill = true; d.applyStroke = false;
  d.justification = just || ParagraphJustification.CENTER_JUSTIFY; d.leading = Math.round(size * 1.08); d.autoLeading = false;
  p.setValue(d); T(l).property('Position').setValue(pos); return l;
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

var comp = item('Tabs reel');
comp.duration = DUR;
comp.bgColor = PAPER;
var audio = comp.layer('audio1.flac');
audio.property('Audio').property('Audio Levels').setValue([0, 0]);
// The voice is quiet (-24 LUFS) but peaky: compress it, add the +7 dB as makeup gain, and limit it at -1.5 dB,
// render.sh then masters the export to -14 LUFS, -1.5 dBTP.
var comp_ = audio.property('Effects').addProperty('ec.audio.compressor');
comp_.property('Threshold (dB)').setValue(-26); comp_.property('Ratio (x:1)').setValue(4); comp_.property('Knee (dB)').setValue(8);
comp_.property('Attack (ms)').setValue(3); comp_.property('Makeup Gain (dB)').setValue(8); comp_.property('Output Limit (dB)').setValue(-2);
var logo = comp.layer('Logo');

// ---- Phone: a reel-only copy of Phone 3D, so the model can move without touching the generic comp
var old = item('Phone 3D · Tabs'); if (old) old.remove();
var phoneComp = item('Phone 3D').duplicate(); phoneComp.name = 'Phone 3D · Tabs'; phoneComp.duration = DUR;
phoneComp.parentFolder = item('Phone 3D').parentFolder;
var model = phoneComp.layer('Phone model'), screen = phoneComp.layer('Screen');
model.outPoint = DUR; screen.outPoint = DUR;

// Screen video: map reel time to tabs.mp4 time (stay under 62 s: Screen 3D ends there and shows nothing after) (sped up 2-3x on the scrolls, real time on the switches)
screen.timeRemapEnabled = true;
var tr = screen.property('Time Remap');
while (tr.numKeys) tr.removeKey(1);
// Each new tab cuts from the + tap straight to the passage already open (34.6 -> 40.95 Ps 23 KJV,
// 44.45 -> 53.25 Jean 3 LSG), so the Quick go-to and the version menu never show.
var remap = [[0, 30.0], [6.3, 30.0], [8.3, 34.6], [8.334, 40.95], [10.0, 44.45],
  [10.034, 53.25], [12.2, 59.45], [13.1, 59.45], [15.55, 61.9], [DUR, 61.9]];
// Jean 3 holds while the zoom lands, then the switches play in real time: Ps 23 tap 59.58 -> 13.23, Gen 1 tap 60.78 -> 14.43.
for (var i = 0; i < remap.length; i++) tr.setValueAtTime(remap[i][0], remap[i][1]);
for (var k = 1; k <= tr.numKeys; k++) tr.setInterpolationTypeAtKey(k, KeyframeInterpolationType.LINEAR, KeyframeInterpolationType.LINEAR);

// Model moves. The tab strip sits 333 px above the phone's centre at scale 100.
var mp = T(model).property('Position'), ms = T(model).property('Scale'),
  ry = T(model).property('Y Rotation'), rx = T(model).property('X Rotation');
var ZS = 210, ZY = 960 + 333 * ZS / 100;
keys(mp, [6.3, 7.25, 12.25, 13.05, 14.95, 15.6, 18.7, 19.3],
  [[540, 2900, 0], [540, 1110, 0], [540, 1110, 0], [540, ZY, 0], [540, ZY, 0], [540, 1150, 0], [540, 1150, 0], [540, 3100, 0]], 85);
keys(ms, [6.3, 7.25, 12.25, 13.05, 14.95, 15.6],
  [[100, 100, 100], [105, 105, 105], [105, 105, 105], [ZS, ZS, ZS], [ZS, ZS, ZS], [100, 100, 100]], 85);
keys(ry, [6.3, 7.25, 12.25, 13.05, 14.95, 15.6, 18.7], [-38, -14, -6, 0, 0, -16, 10], 75);
keys(rx, [6.3, 7.25, 12.25, 13.05, 14.95, 15.6, 18.7, 19.3], [14, 4, 2, 0, 0, 4, 2, 24], 75);

// ---- Layers, bottom to top
var phone = comp.layers.add(phoneComp); phone.name = 'Phone'; span(phone, 6.2, DUR);

// Turn: "What if your Bible had tabs?" on paper, revealed by the wipe
var hl = rect(comp, 'Tabs highlight', [500, 64], PEACH, [540 - 250, 1000], 32);
hl.property('Contents').property(1).property('Contents').property(1).property('Position').setValue([250, 0]);
T(hl).property('Anchor Point').setValue([0, 0]);
var turn1 = text(comp, 'What if your Bible', DISPLAY, 96, INK, [540, 900]);
var turn2 = text(comp, 'had tabs?', DISPLAY, 112, WINE, [540, 1020]);
span(hl, 4.6, 7.0); span(turn1, 4.6, 7.0); span(turn2, 4.6, 7.0);
keys(T(hl).property('Scale'), [5.25, 5.7], [[0, 100], [100, 100]], 85);
pop(turn2, 4.95); rise(turn1, 4.7, 40);
for (var tl = 0, ls = [turn1, turn2, hl]; tl < ls.length; tl++) fadeOut(ls[tl], 6.35, 260);

// Payoff captions: a tab chip like the app's, then the line
function chip(label, version, t0, t1) {
  var y = 290;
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
chip('Gen 1', 'KJV', 6.95, 8.35); caption(['Genesis in one.'], 420, 7.0, 8.35);
chip('Ps 23', 'KJV', 8.4, 10.05); caption(['A Psalm in another.'], 420, 8.45, 10.05);
chip('Jean 3', 'LSG', 10.05, 12.25); caption(['Your French Bible', 'in a third.'], 400, 10.1, 12.25);
caption(['Each tab keeps', 'its version and its place.'], 300, 12.3, 15.0);
caption(['We built a Bible app', 'with you in mind,'], 300, 15.25, 17.2);  // voice: 15.27-17.05
caption(['to help you enjoy', 'reading the Word.'], 300, 17.15, 18.95, WINE);  // voice: 17.15-18.7

// ---- Finger dot that taps the tabs while the strip is zoomed (chip row at y 965: Gen 1 x 200, Ps 23 x 450)
function disc(name, size, fill, opacity) {
  var l = comp.layers.addShape(); l.name = name;
  var g = l.property('Contents').addProperty('ADBE Vector Group');
  g.property('Contents').addProperty('ADBE Vector Shape - Ellipse').property('Size').setValue([size, size]);
  var f = g.property('Contents').addProperty('ADBE Vector Graphic - Fill');
  f.property('Color').setValue(fill); f.property('Opacity').setValue(opacity);
  T(l).property('Position').setValue([0, 0]); return l;
}
var shadow = disc('Tap shadow', 80, INK, 12);
try { var bl = shadow.property('Effects').addProperty('ADBE Gaussian Blur 2'); bl.property('Blurriness').setValue(18); } catch (x) {}
var arrow = disc('Tap dot', 72, PAPER, 45);  // translucent: the chip label stays readable under it
var ring = arrow.property('Contents').property(1).property('Contents').addProperty('ADBE Vector Graphic - Stroke');
ring.property('Color').setValue(WINE); ring.property('Stroke Width').setValue(4); ring.property('Opacity').setValue(70);
var dotFill = arrow.property('Contents').property(1).property('Contents').property('ADBE Vector Graphic - Fill').property('Color');
span(arrow, 12.9, 15.0); span(shadow, 12.9, 15.0);
var ap = T(arrow).property('Position');
keys(ap, [12.95, 13.18, 13.6, 14.36, 14.6, 14.95],
  [[760, 1300], [450, 968], [450, 968], [200, 968], [200, 968], [380, 1200]], 80);
keys(T(arrow).property('Scale'), [12.95, 13.2, 13.26, 13.4, 14.4, 14.46, 14.6],
  [[100, 100], [100, 100], [78, 78], [100, 100], [100, 100], [78, 78], [100, 100]], 70);
keys(T(arrow).property('Opacity'), [12.95, 13.08, 14.7, 14.95], [0, 100, 100, 0]);
keys(dotFill, [13.2, 13.26, 13.4, 14.4, 14.46, 14.6], [PAPER, PEACH, PAPER, PAPER, PEACH, PAPER], 70);
shadow.parent = arrow; T(shadow).property('Position').setValue([0, 8]);
shadow.moveAfter(arrow);
function ripple(x, y, t) {
  var r = comp.layers.addShape(); r.name = 'Ripple ' + t;
  var g = r.property('Contents').addProperty('ADBE Vector Group');
  g.property('Contents').addProperty('ADBE Vector Shape - Ellipse').property('Size').setValue([70, 70]);
  var st = g.property('Contents').addProperty('ADBE Vector Graphic - Stroke');
  st.property('Color').setValue(WINE); st.property('Stroke Width').setValue(6);
  T(r).property('Position').setValue([x, y]); span(r, t, t + 0.5);
  keys(T(r).property('Scale'), [t, t + 0.45], [[40, 40], [240, 240]], 60);
  keys(T(r).property('Opacity'), [t, t + 0.45], [90, 0], 60);
  r.moveAfter(shadow);
}
ripple(450, 968, 13.22); ripple(200, 968, 14.42);

// ---- End card
if (logo) {
  var r = logo.sourceRectAtTime(22, false);
  T(logo).property('Anchor Point').setValue([r.left + r.width / 2, r.top + r.height / 2]);
  T(logo).property('Position').setValue([540, 600]);
  span(logo, 18.95, DUR);
  keys(T(logo).property('Scale'), [19.0, 19.3, 19.5], [[0, 0], [158, 158], [145, 145]], 70);
  keys(T(logo).property('Rotation'), [19.0, 19.5], [-12, 0], 80);
  keys(T(logo).property('Opacity'), [19.0, 19.15], [0, 100]);
}
var name = text(comp, 'Bible', DISPLAY, 150, WINE, [540, 905]); span(name, 19.1, DUR); rise(name, 19.1, 50, 0.5);
var by = text(comp, 'by Tout est accompli', BODY, 44, INK_MUTED, [540, 985]); span(by, 19.2, DUR); rise(by, 19.2, 30, 0.45);

// Each fact pops on its spoken word.
var facts = ['Free', 'No account', 'No ads'], ft = [19.4, 20.24, 20.85], widths = [], fl = [];
for (var f = 0; f < facts.length; f++) {
  var l = text(comp, facts[f], BODY, 40, WINE, [0, 0]); var rr = l.sourceRectAtTime(23, false);
  fl.push([l, rr]); widths.push(rr.width + 64);
}
var total = widths[0] + widths[1] + widths[2] + 2 * 20, x = 540 - total / 2;
for (f = 0; f < facts.length; f++) {
  var cx = x + widths[f] / 2, y = 1130, tl2 = fl[f][0], rr2 = fl[f][1];
  var pill = rect(comp, 'Fact ' + facts[f], [widths[f], 76], BLUSH, [cx, y], 38); pill.moveAfter(tl2);
  T(tl2).property('Position').setValue([cx - (rr2.left + rr2.width / 2), y - (rr2.top + rr2.height / 2)]);
  span(pill, ft[f], DUR); span(tl2, ft[f], DUR); pop(pill, ft[f]); pop(tl2, ft[f]);
  T(tl2).property('Anchor Point').setValue([rr2.left + rr2.width / 2, rr2.top + rr2.height / 2]);
  T(tl2).property('Position').setValue([cx, y]);
  x += widths[f] + 20;
}

var cta = text(comp, 'Android only for now  ·  Link in bio', BODY, 42, PAPER, [0, 0]);
var cr = cta.sourceRectAtTime(25, false);
T(cta).property('Anchor Point').setValue([cr.left + cr.width / 2, cr.top + cr.height / 2]);
T(cta).property('Position').setValue([540, 1300]);
var ctaBg = rect(comp, 'CTA', [cr.width + 110, 112], WINE, [540, 1300], 56); ctaBg.moveAfter(cta);
span(cta, 22.1, DUR); span(ctaBg, 22.1, DUR); pop(ctaBg, 22.1); pop(cta, 22.15);  // "Available on Android for now" 22.12
keys(T(ctaBg).property('Scale'), [22.1, 22.32, 22.46, 24.67, 24.97, 25.27, 25.57, 25.87],  // pulses on "tap the link in our bio" 24.67
  [[0, 0], [110, 110], [100, 100], [100, 100], [105, 105], [100, 100], [105, 105], [100, 100]], 70);
var url = text(comp, 'bible-by-tout-est-accompli.pages.dev', BODY, 34, INK_MUTED, [540, 1420]);
span(url, 24.67, DUR); rise(url, 24.67, 20, 0.4);

// ---- Hook on ink, then the ink wipe (everything on ink is parented to it and leaves with it)
function wave(color, name) {
  var pts = [[-200, -400], [1280, -400]];
  for (var xx = 1280; xx >= -200; xx -= 40) pts.push([xx, 1990 + 42 * Math.sin(xx * 0.009 + 1.3) + 22 * Math.sin(xx * 0.023)]);
  return path(comp, name, pts, color);
}
var peach = wave(PEACH, 'Wipe peach'), ink = wave(INK, 'Ink');
span(peach, 0, 5.6); span(ink, 0, 5.6);

var hook = [['Do you struggle too', PAPER, 0.0], ['when you want to read', PAPER, 0.95], ['several books', PEACH, 2.05],
  ['of the Bible', PAPER, 2.55], ['at the same time?', PAPER, 3.15]];
for (var h = 0; h < hook.length; h++) {
  var hlay = text(comp, hook[h][0], DISPLAY, h == 2 ? 104 : 84, hook[h][1], [540, 330 + h * 98]);
  span(hlay, hook[h][2], 5.6); rise(hlay, hook[h][2], 44, 0.45); hlay.parent = ink;
}

// Pain card: a page that keeps flipping to another book and jumping back to the top
var card = comp.layers.addNull(); card.name = 'Card'; T(card).property('Anchor Point').setValue([0, 0]); T(card).property('Position').setValue([540, 1170]);
T(card).property('Rotation').setValue(-3); span(card, 0, 5.6); card.parent = ink;
var CX = 540, CY = 1170, CW = 600, CH = 700;
var lines = comp.layers.addShape(); lines.name = 'Card lines';
for (var li = 0; li < 22; li++) {
  var g = lines.property('Contents').addProperty('ADBE Vector Group');
  var rr3 = g.property('Contents').addProperty('ADBE Vector Shape - Rect');
  var lw = 520 - ((li * 37) % 5) * 34; if (li % 6 == 5) lw = 300;
  rr3.property('Size').setValue([lw, 18]); rr3.property('Roundness').setValue(9);
  rr3.property('Position').setValue([-260 + lw / 2, -200 + li * 46]);
  g.property('Contents').addProperty('ADBE Vector Graphic - Fill').property('Color').setValue(LINE);
}
T(lines).property('Position').setValue([CX, CY]);
var head = rect(comp, 'Card header', [CW, 130], BLUSH, [CX, CY - CH / 2 + 65], 28);
var bodyBg = rect(comp, 'Card page', [CW, CH], PAPER, [CX, CY], 28);
bodyBg.moveAfter(lines); head.moveBefore(lines);
// clip the scrolling lines to the page
var clip = rect(comp, 'Card clip', [CW, CH - 150], PAPER, [CX, CY + 75], 28); clip.moveBefore(lines);
lines.trackMatteType = TrackMatteType.ALPHA; try { lines.setTrackMatte(clip, TrackMatteType.ALPHA); } catch (x) {}
var label = text(comp, 'Genesis 1', DISPLAY, 50, WINE, [CX - CW / 2 + 40, CY - CH / 2 + 82], ParagraphJustification.LEFT_JUSTIFY);
var parts = [bodyBg, lines, clip, head, label];
for (var pi = 0; pi < parts.length; pi++) {
  var pv = T(parts[pi]).property('Position').value;
  span(parts[pi], 0, 5.6); parts[pi].parent = card; T(parts[pi]).property('Position').setValue([pv[0] - CX, pv[1] - CY]);
}
var flips = [1.05, 2.0, 2.9, 3.7], names = ['Psalm 23', 'Genesis 1', 'John 3', 'Genesis 1'];
var sc = T(card).property('Scale'), src = label.property('Source Text'), lp = T(lines).property('Position');
var base = lp.value, d0 = src.value; d0.text = 'Genesis 1'; src.setValueAtTime(0, d0);
lp.setValueAtTime(0.2, base);
for (var fi = 0; fi < flips.length; fi++) {
  var t = flips[fi];
  sc.setValueAtTime(t - 0.12, [100, 100]); sc.setValueAtTime(t, [0, 100]); sc.setValueAtTime(t + 0.12, [100, 100]);
  lp.setValueAtTime(t - 0.02, [base[0], base[1] - 170]); holdAt(lp, t - 0.02); lp.setValueAtTime(t, base);
  var d = src.value; d.text = names[fi]; src.setValueAtTime(t, d);
}
lp.setValueAtTime(4.3, [base[0], base[1] - 170]);
var badge = text(comp, 'Back to the top… again.', BODY, 38, INK, [540, 1515]);
var br = badge.sourceRectAtTime(3, false);
T(badge).property('Anchor Point').setValue([br.left + br.width / 2, br.top + br.height / 2]); T(badge).property('Position').setValue([540, 1515]);
var badgeBg = rect(comp, 'Badge bg', [br.width + 70, 80], PEACH, [540, 1515], 40); badgeBg.moveAfter(badge);
span(badge, 2.05, 5.6); span(badgeBg, 2.05, 5.6); pop(badgeBg, 2.05); pop(badge, 2.08);
badge.parent = ink; badgeBg.parent = ink;
keys(T(badgeBg).property('Rotation'), [2.05, 2.4, 2.6, 2.8], [-6, 3, -2, 0], 60);
keys(T(badge).property('Rotation'), [2.05, 2.4, 2.6, 2.8], [-6, 3, -2, 0], 60);

// The wipe is keyed last: parenting to the ink compensates for the ink's position at the app's current time,
// so the ink must still be at rest when the hook layers are parented to it.
keys(T(ink).property('Position'), [4.3, 5.15], [[0, 0], [0, -2500]], 80);
keys(T(peach).property('Position'), [4.315, 5.165], [[0, 0], [0, -2500]], 80);

// ---- Sound effects (assets/sfx, CC0 / CC BY: see assets/sfx/CREDITS.md). Levels in dB, under the voice.
function sfx(file, t, db) {
  var it = item(file); if (!it) return;
  var l = comp.layers.add(it); l.name = 'SFX ' + file + ' @' + t; l.startTime = t;
  l.property('Audio').property('Audio Levels').setValue([db, db]);
}
// One tick on the first line only: more ticks under the voice clashed with the flips and the badge pop.
sfx('tick.wav', 0.0, -11);
var si;
for (si = 0; si < flips.length; si++) sfx('page-flip.wav', flips[si] - 0.12, -9); // the card flips
sfx('pop.wav', 2.05, -11);         // "Back to the top" badge
sfx('whoosh.wav', 4.35, -5);       // ink wipe
sfx('pop.wav', 4.95, -11);         // "had tabs?"
sfx('marker.wav', 5.25, -11);      // highlight stroke
sfx('whoosh.wav', 6.3, -7);       // phone swings in
sfx('pop.wav', 6.95, -13); sfx('pop.wav', 8.4, -13); sfx('pop.wav', 10.05, -13); // tab chips
sfx('tap.wav', 8.27, -7); sfx('tap.wav', 9.99, -7);   // + taps (new tab)
sfx('whoosh.wav', 12.25, -9);     // zoom onto the tab strip
sfx('tap.wav', 13.21, -7); sfx('tap.wav', 14.41, -7); // the arrow's clicks (Ps 23, then Gen 1)
sfx('whoosh.wav', 14.95, -11);     // zoom out
sfx('whoosh.wav', 18.7, -9);      // phone drops away
sfx('pop.wav', 19.0, -7);        // logo
for (si = 0; si < ft.length; si++) sfx('pop.wav', ft[si], -13); // facts
sfx('chime.wav', 22.1, -11);       // download call to action

// ---- Music bed (assets/music). The track is at -15.8 LUFS: -7 dB in the gaps, -13 dB under the voice.
var music = item('atlasaudio-background-music-630757.mp3');
if (music) {
  var ml = comp.layers.add(music); ml.name = 'Music'; ml.startTime = 0; ml.outPoint = DUR;
  var lv = ml.property('Audio').property('Audio Levels');
  // speech segments of audio1.flac; the music only comes back up in gaps of 0.8 s or more
  var speech = [[0, 14.34], [15.27, 23.62], [24.67, 26.06]], UNDER = -13, GAP = -7, R = 0.25;
  lv.setValueAtTime(0, [-40, -40]); lv.setValueAtTime(0.5, [UNDER, UNDER]);
  for (var sp = 0; sp < speech.length; sp++) {
    if (sp > 0) lv.setValueAtTime(speech[sp][0], [UNDER, UNDER]);            // back under as the voice starts
    lv.setValueAtTime(speech[sp][1], [UNDER, UNDER]); lv.setValueAtTime(speech[sp][1] + R, [GAP, GAP]);
    if (sp + 1 < speech.length) lv.setValueAtTime(speech[sp + 1][0] - R, [GAP, GAP]); // 0.25 s ramp down
  }
  lv.setValueAtTime(26.5, [GAP, GAP]); lv.setValueAtTime(DUR, [-60, -60]);
}

// Make sure the voice is at the very bottom (audio only) and the logo above the paper
audio.moveToEnd();
'built: ' + comp.numLayers + ' layers';
