#!/bin/sh
# Rebuild the "Tabs reel" comp in the running EffectCraft (control port 9877): clear it, paste the logo, run build.js.
set -e
here=$(cd "$(dirname "$0")" && pwd)
run() { effectcraft-cli --bridge 9877 --json exec script.run --params "$(python3 -c 'import json,sys;print(json.dumps({"code":sys.argv[1]}))' "$1")"; }
run 'var c;for(var i=1;i<=app.project.numItems;i++)if(app.project.item(i).name=="Tabs reel")c=app.project.item(i);for(var j=c.numLayers;j>=1;j--)if(c.layer(j).name!="audio1.flac")c.layer(j).remove();c.numLayers'
# Import the sound effects once (Footage/SFX)
sfx="$here/../assets/sfx"
missing=$(effectcraft-cli --bridge 9877 info --json | python3 -c '
import json,sys,os
have={i["name"] for i in json.load(sys.stdin)["project"]["items"]}
d=sys.argv[1]
print(json.dumps([os.path.join(d,f) for f in sorted(os.listdir(d)) if f.endswith(".wav") and f not in have]))' "$sfx")
if [ "$missing" != "[]" ]; then
  ids=$(effectcraft-cli --bridge 9877 --json exec file.import --params "{\"paths\":$missing}" | python3 -c 'import json,sys;print(json.dumps(json.load(sys.stdin)["items"]))')
  effectcraft-cli --bridge 9877 --json exec project.newFolder --params "{\"name\":\"SFX\",\"parent\":\"Footage\",\"items\":$ids}" >/dev/null
fi
effectcraft-cli --bridge 9877 --json exec comp.open --params '{"comp":"Tabs reel"}' >/dev/null
effectcraft-cli --bridge 9877 --json exec edit.pasteSvg --params "$(python3 -c 'import json,sys;print(json.dumps({"svg":open(sys.argv[1]).read(),"name":"Logo","comp":"Tabs reel"}))' "$here/../../public/logo.svg")"
run "$(cat "$here/build.js")"
