// The 3D phone of every reel, defined only here. Each reel's build.sh runs this file before its own build.js.
// makePhone(name, footage, duration) builds two comps: "Screen 3D · <name>", the recording (1080 x 2444) cut to the
// screen's rounded corners with the camera pill on top, and "Phone 3D · <name>", that screen on the 3D model.
// The reel moves `model`; `screen` follows it, and takes the time remap when there is one.
function makePhone(name, footage, duration) {
  function rounded(comp, title, size, round, color, pos) {
    var l = comp.layers.addShape(), g = l.property('Contents').addProperty('ADBE Vector Group').property('Contents'); l.name = title;
    var r = g.addProperty('ADBE Vector Shape - Rect'); r.property('Size').setValue(size); r.property('Roundness').setValue(round);
    g.addProperty('ADBE Vector Graphic - Fill').property('Color').setValue(color);
    l.property('Transform').property('Position').setValue(pos); return l;
  }
  var model3d; for (var i = 1; i <= app.project.numItems; i++) if (app.project.item(i).name == 'phone-effectcraft.glb') model3d = app.project.item(i);

  var length = Math.max(duration, footage.duration);  // a time remap may read the recording past the reel's length
  var screenComp = app.project.items.addComp('Screen 3D · ' + name, 1080, 2444, 1, length, 30);
  var video = screenComp.layers.add(footage); video.name = 'Recording';
  var matte = rounded(screenComp, 'Screen matte', [1080, 2444], 97, [1, 1, 1], [540, 1222]);
  video.setTrackMatte(matte, TrackMatteType.ALPHA);
  rounded(screenComp, 'Camera pill', [314, 88.5], 43, [35 / 255, 0, 8 / 255], [540, 78]);

  var comp = app.project.items.addComp('Phone 3D · ' + name, 1080, 1920, 1, duration, 30);
  comp.bgColor = [1, 249 / 255, 250 / 255];
  comp.renderer = 'ADBE Advanced 3d';  // the model needs it
  var model = comp.layers.add(model3d), screen = comp.layers.add(screenComp);
  model.name = 'Phone model'; screen.name = 'Screen'; screen.threeDLayer = true; screen.parent = model;
  // The model is centred on its own origin; the screen sits just in front of its glass
  var m = model.property('Transform'), s = screen.property('Transform');
  m.property('Anchor Point').setValue([0, 0, 0]); m.property('Position').setValue([540, 960, 0]);
  s.property('Anchor Point').setValue([540, 1222, 0]); s.property('Position').setValue([-1, 0, -21.5]); s.property('Scale').setValue([39.25, 37.7, 39.25]);
  return { comp: comp, screenComp: screenComp, model: model, screen: screen };
}
