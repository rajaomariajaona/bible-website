// Builds the "Tabs music reel" composition in EffectCraft (After Effects-style scripting).
// Run with reels/tabs-music/build.sh [lang]: it cuts the recording, creates or clears the comp, pastes the logo,
// then runs this file after TEXT (text/<lang>.json with the end card), LANG and COMP (the comp's name).
// Times follow the music: 125 BPM from 59.58 s, a beat every 0.48 s, the drop at 5.76 s. cut.sh uses the same times.

var PAPER = hex('FFF9FA'), BLUSH = hex('FFE5D8'), PEACH = hex('FFC4AD'), WINE = hex('7F0032'),
  INK = hex('230008'), INK_MUTED = hex('524D4E');
var DISPLAY = 'Bricolage Grotesque 96pt ExtraBold', BODY = 'DM Sans 9pt';
var W = 1080, H = 1920, DUR = 30.24;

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

// ---- Screen and phone: this reel's copies of Screen 3D and Phone 3D, playing tabs-music-<lang>.mp4 at the reel's own times
var oldP = item('Phone 3D · ' + COMP); if (oldP) oldP.remove();
var oldS = item('Screen 3D · ' + COMP); if (oldS) oldS.remove();
var screenComp = item('Screen 3D').duplicate(); screenComp.name = 'Screen 3D · ' + COMP;
screenComp.parentFolder = item('Screen 3D').parentFolder;
screenComp.layer('tabs.mp4').replaceSource(item('tabs-music-' + LANG + '.mp4'), false);
var phoneComp = item('Phone 3D').duplicate(); phoneComp.name = 'Phone 3D · ' + COMP; phoneComp.duration = DUR;
phoneComp.parentFolder = item('Phone 3D').parentFolder;
var model = phoneComp.layer('Phone model'), screen = phoneComp.layer('Screen');
screen.replaceSource(screenComp, false);
model.outPoint = DUR; screen.outPoint = DUR;

// ---- Reading time: a text stays fully visible 1 s per 3 words, and 1.5 s at least. The build stops when one doesn't.
function readable(lines, from, to) {
  var words = 0, parts = lines.join(' ').split(/\s+/), need;
  for (var i = 0; i < parts.length; i++) if (/[^?!:…·]/.test(parts[i])) words++;  // French puts a space before "?"
  need = Math.max(1.5, words / 3);
  if (to - from < need - 0.001) throw new Error('"' + lines.join(' ') + '" shows for ' + (to - from).toFixed(2) + ' s, it needs ' + need.toFixed(2) + ' s');
}

// The screen is 0.377 reel px per source px at scale 100, centred on source y 1222. Its top stays at TOP, under the captions.
var DROP = 5.76, IN = 8.64, ZOOM = 16.8, OUT = 20.64, CTA = 24.48;
var TOP = 610, BIG = 165, CLOSE = 200;  // leaves a margin on both sides, even zoomed
function cy(s) { return TOP + 1222 * 0.377 * s / 100; }
function scaleAt(t) { return t > ZOOM ? CLOSE : BIG; }
// The capture is stretched 7% sideways to fill the 3D phone's screen.
function onScreen(t, sx, sy) { var k = 0.377 * scaleAt(t) / 100; return [540 + (sx - 540) * k * 1.07, cy(scaleAt(t)) + (sy - 1222) * k]; }
var mp = T(model).property('Position'), ms = T(model).property('Scale'),
  ry = T(model).property('Y Rotation'), rx = T(model).property('X Rotation');
keys(mp, [IN - 0.3, IN + 0.5, ZOOM - 0.1, ZOOM + 0.5, OUT - 0.1, OUT + 0.5],
  [[540, 3000, 0], [540, cy(BIG), 0], [540, cy(BIG), 0], [540, cy(CLOSE), 0], [540, cy(CLOSE), 0], [540, 3700, 0]], 85);
keys(ms, [IN - 0.3, ZOOM - 0.1, ZOOM + 0.5], [[BIG, BIG, BIG], [BIG, BIG, BIG], [CLOSE, CLOSE, CLOSE]], 85);
keys(ry, [IN - 0.3, IN + 0.5, 11.52, 13.92, ZOOM - 0.1, ZOOM + 0.5, OUT - 0.1, OUT + 0.5], [-32, -3, 3, -3, 3, 0, 0, 14], 60);
keys(rx, [IN - 0.3, IN + 0.5, ZOOM - 0.1, ZOOM + 0.5, OUT - 0.1, OUT + 0.5], [18, 1, 1, 0, 0, 24], 75);

// ---- Layers, bottom to top
var phone = comp.layers.add(phoneComp); phone.name = 'Phone'; span(phone, IN - 0.3, OUT + 0.6);

// ---- The turn, on paper: already in place when the wipe uncovers it
var turn = TEXT.turn, ty = [900, 1030], tl = [], i, j;
for (i = 0; i < turn.length; i++) tl.push(fit(text(comp, turn[i], DISPLAY, i ? 118 : 100, i ? WINE : INK, [540, ty[i]]), 820));
var tw = tl[1].sourceRectAtTime(DUR / 2, false).width + 40;
var hl = rect(comp, 'Turn highlight', [tw, 60], PEACH, [540 - tw / 2, 1016], 30); hl.moveAfter(tl[0]);
hl.property('Contents').property(1).property('Contents').property(1).property('Position').setValue([tw / 2, 0]);
T(hl).property('Anchor Point').setValue([0, 0]);
keys(T(hl).property('Scale'), [6.24, 6.7], [[0, 100], [100, 100]], 85);
for (i = 0, tl.push(hl); i < tl.length; i++) { span(tl[i], 5, IN); fadeOut(tl[i], IN - 0.3, 40); }
readable(turn, 5.95, IN - 0.3);

// ---- One caption per shot, always in the same place above the phone
var shots = [['genesis', IN, 11.52], ['psalm', 11.52, 13.92], ['third', 13.92, ZOOM], ['keep', ZOOM, OUT]];
for (i = 0; i < shots.length; i++) {
  var lines = TEXT.captions[shots[i][0]], y0 = lines.length > 1 ? 400 : 460, a = shots[i][1], b = shots[i][2];
  for (j = 0; j < lines.length; j++) {
    var cl = fit(text(comp, lines[j], DISPLAY, 88, j == lines.length - 1 ? WINE : INK, [540, y0 + j * 98]), 820), c0 = a + j * 0.08;
    span(cl, c0, b); rise(cl, c0, 36, 0.32); fadeOut(cl, b - 0.2, 16);
  }
  readable(lines, a + (lines.length - 1) * 0.08 + 0.32, b - 0.2);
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
// reel time, then where it lands in the recording (1080 x 2444): + twice, Ps 23, Gen 1
var taps = [[11.52, 1032, 345], [13.92, 1032, 345], [17.76, 345, 345], [19.2, 95, 345]];
for (i = 0; i < taps.length; i++) {
  var t = taps[i][0], p = onScreen(t, taps[i][1], taps[i][2]), q = [p[0] + (i < 2 ? -160 : 200), p[1] + 260], lead = 0.4;
  var shadow = disc('Tap shadow ' + t, 80, INK, 12);
  try { var bl = shadow.property('Effects').addProperty('ADBE Gaussian Blur 2'); bl.property('Blurriness').setValue(18); } catch (x) {}
  var dot = disc('Tap dot ' + t, 72, PAPER, 45);  // translucent: what it taps stays readable under it
  var ring = dot.property('Contents').property(1).property('Contents').addProperty('ADBE Vector Graphic - Stroke');
  ring.property('Color').setValue(WINE); ring.property('Stroke Width').setValue(4); ring.property('Opacity').setValue(70);
  var fill = dot.property('Contents').property(1).property('Contents').property('ADBE Vector Graphic - Fill').property('Color');
  span(dot, t - lead, t + 0.26); span(shadow, t - lead, t + 0.26);
  keys(T(dot).property('Position'), [t - lead, t - 0.03, t + 0.26], [q, p, p], 80);
  keys(T(dot).property('Scale'), [t - 0.03, t + 0.03, t + 0.15], [[100, 100], [78, 78], [100, 100]], 70);
  keys(T(dot).property('Opacity'), [t - lead, t - lead + 0.1, t + 0.14, t + 0.26], [0, 100, 100, 0]);
  keys(T(shadow).property('Opacity'), [t - lead, t - lead + 0.1, t + 0.14, t + 0.26], [0, 100, 100, 0]);  // it does not follow the dot's opacity
  keys(fill, [t - 0.03, t + 0.03, t + 0.15], [PAPER, PEACH, PAPER], 70);
  shadow.parent = dot; T(shadow).property('Position').setValue([0, 8]); shadow.moveAfter(dot);
  ripple(p, t + 0.01, shadow);
}

// ---- End card, as in the full tour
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
var FACTS_END = CTA + 0.1, ft = [21.12, 21.6, 22.08, 22.56], rows = [[]], rw = [0], MAXW = 800;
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
readable(E.facts, ft[0] + 0.22, FACTS_END - 0.28);
readable(E.facts.slice(-1), ft[E.facts.length - 1] + 0.22, FACTS_END - 0.28);

// One call to action: the early access, then the button that says how
var BTN = CTA + 0.96;
for (i = 0; i < E.earlyAccess.length; i++) {
  var ea = fit(text(comp, E.earlyAccess[i], DISPLAY, 108, i ? WINE : INK, [540, 1140 + i * 118]), 860);
  span(ea, CTA + i * 0.1, DUR); rise(ea, CTA + i * 0.1, 60, 0.45);
}
var cta = fit(text(comp, E.action, BODY, 48, PAPER, [0, 0]), 700), cr = cta.sourceRectAtTime(DUR / 2, false);
T(cta).property('Anchor Point').setValue([cr.left + cr.width / 2, cr.top + cr.height / 2]); T(cta).property('Position').setValue([540, 1380]);
var ctaBg = rect(comp, 'CTA', [cr.width + 120, 124], WINE, [540, 1380], 62); ctaBg.moveAfter(cta);
span(cta, BTN, DUR); span(ctaBg, BTN, DUR); pop(ctaBg, BTN); pop(cta, BTN + 0.04);
var pt = [BTN, BTN + 0.22, BTN + 0.36], pv = [[0, 0], [110, 110], [100, 100]];
for (b = BTN + 0.96; b < DUR - 0.3; b += 0.48) { pt.push(b - 0.12, b, b + 0.25); pv.push([100, 100], [106, 106], [100, 100]); }  // pulses on the beat
keys(T(ctaBg).property('Scale'), pt, pv, 70);
var plat = fit(text(comp, E.platform, BODY, 44, INK_MUTED, [540, 1505]), 820); span(plat, BTN + 0.24, DUR); rise(plat, BTN + 0.24, 20, 0.4);
readable(E.earlyAccess.concat(E.action, E.platform), CTA + 0.4, DUR);
readable([E.action, E.platform], BTN + 0.54, DUR);

// ---- Hook on ink, then the ink wipe (everything on ink is parented to it and leaves with it)
function wave(color, name) {
  var pts = [[-200, -400], [1280, -400]];
  for (var xx = 1280; xx >= -200; xx -= 40) pts.push([xx, 1990 + 42 * Math.sin(xx * 0.009 + 1.3) + 22 * Math.sin(xx * 0.023)]);
  return path(comp, name, pts, color);
}
var WIPE = DROP - 0.36, HOOK_END = DROP + 0.5, peach = wave(PEACH, 'Wipe peach'), ink = wave(INK, 'Ink');
span(peach, 0, HOOK_END); span(ink, 0, HOOK_END);
var H = TEXT.hook, SECOND = 2.4;
for (i = 0; i < 2; i++) {
  var q2 = i ? H.second : H.first;
  for (j = 0; j < q2.length; j++) {
    var h = fit(text(comp, q2[j], DISPLAY, 88, i ? PEACH : PAPER, [540, 400 + i * 230 + j * 98]), 820), h0 = i ? SECOND + j * 0.08 : 0;
    span(h, h0, HOOK_END); if (i) rise(h, h0, 44, 0.32); h.parent = ink;  // the first question is there from the first frame
  }
}
readable(H.first, 0, SECOND);
readable(H.second, SECOND + 0.4, WIPE);

// The book (book.py): its pages turn at 0.96 and 1.92 s, then riffle back and forth under the second question
var book = comp.layers.add(item('tabs-music-book-' + LANG + '.mov')); book.name = 'Book';
T(book).property('Position').setValue([540, 1200]); T(book).property('Scale').setValue([82, 82]); span(book, 0, HOOK_END); book.parent = ink;
// The wipe is keyed last: parenting to the ink compensates for the ink's position at the app's current time,
// so the ink must still be at rest when the hook layers are parented to it.
keys(T(ink).property('Position'), [WIPE, WIPE + 0.75], [[0, 0], [0, -2500]], 75);
keys(T(peach).property('Position'), [WIPE + 0.04, WIPE + 0.82], [[0, 0], [0, -2500]], 75);

// ---- Sound effects (assets/sfx, CC0 / CC BY: see assets/sfx/CREDITS.md). Levels in dB, over the music.
function sfx(file, t, db) {
  var it = item(file); if (!it) return;
  var l = comp.layers.add(it); l.name = 'SFX ' + file + ' @' + t; l.startTime = t;
  l.property('Audio').property('Audio Levels').setValue([db, db]);
}
sfx('page-flip.wav', 0.86, -9); sfx('page-flip.wav', 1.82, -10);    // the two slow pages
for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) sfx('page-flip.wav', 2.4 + i * 0.96 + j * 0.13, -11 - (j * 2 + i) % 4);  // the riffles
sfx('tick.wav', SECOND, -8);                        // the second question
sfx('whoosh.wav', WIPE, -3);                        // ink wipe, on the drop
sfx('marker.wav', 6.24, -8);                        // the brush under the tabs
sfx('whoosh.wav', IN - 0.25, -7);                   // the phone swings in
for (i = 0; i < taps.length; i++) sfx('tap.wav', taps[i][0], i % 2 ? -7 : -6);
sfx('whoosh.wav', ZOOM - 0.1, -10);                 // zoom on the tabs
sfx('whoosh.wav', OUT - 0.1, -7);                   // the phone drops away
sfx('pop.wav', OUT + 0.25, -6);                     // logo
for (i = 0; i < E.facts.length; i++) sfx('pop.wav', ft[i], i % 2 ? -11 : -9);
sfx('pop.wav', CTA, -7);                            // early access
sfx('chime.wav', BTN, -6);                          // the button

// ---- Music (assets/music): from 59.58 s the full band comes back at 5.76 s. It is mastered at -9.9 LUFS.
var music = comp.layers.add(item('hitslab-upbeat-upbeat-music-300654.mp3'));
music.name = 'Music'; music.startTime = -59.58; music.inPoint = 0; music.outPoint = DUR;
var lv = music.property('Audio').property('Audio Levels');
lv.setValueAtTime(0, [-9, -9]); lv.setValueAtTime(DUR - 1.5, [-9, -9]); lv.setValueAtTime(DUR, [-50, -50]);
'built: ' + comp.numLayers + ' layers';
