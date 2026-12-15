#!/bin/sh
# Rebuild the "Go-to reel" comp in the running EffectCraft (control port 9877): create or clear it, paste the logo, run build.js.
set -e
here=$(cd "$(dirname "$0")" && pwd)
run() { effectcraft-cli --bridge 9877 --json exec script.run --params "$(python3 -c 'import json,sys;print(json.dumps({"code":sys.argv[1]}))' "$1")"; }
# Import the recording and the voice into Footage once
missing=$(effectcraft-cli --bridge 9877 info --json | python3 -c '
import json,sys
have={i["name"] for i in json.load(sys.stdin)["project"]["items"]}
print(json.dumps([p for p in sys.argv[1:] if p.rsplit("/",1)[1] not in have]))' "$here/goto.mp4" "$here/../assets/quick-go-to.flac")
if [ "$missing" != "[]" ]; then
  effectcraft-cli --bridge 9877 --json exec file.import --params "{\"paths\":$missing}" >/dev/null
  run 'function f(n){for(var i=1;i<=app.project.numItems;i++)if(app.project.item(i).name==n)return app.project.item(i);}var d=f("Footage");if(f("goto.mp4"))f("goto.mp4").parentFolder=d;if(f("quick-go-to.flac"))f("quick-go-to.flac").parentFolder=d;"ok"'
fi
has=$(run 'var n=0;for(var i=1;i<=app.project.numItems;i++)if(app.project.item(i).name=="Go-to reel")n++;n' | python3 -c 'import json,sys;print(json.load(sys.stdin)["result"])')
if [ "$has" = "0" ]; then
  effectcraft-cli --bridge 9877 --json exec comp.new --params '{"name":"Go-to reel","width":1080,"height":1920,"frameRate":30,"duration":25,"background":"#FFF9FA"}' >/dev/null
fi
run 'var c;for(var i=1;i<=app.project.numItems;i++)if(app.project.item(i).name=="Go-to reel")c=app.project.item(i);for(var j=c.numLayers;j>=1;j--)c.layer(j).remove();c.numLayers'
effectcraft-cli --bridge 9877 --json exec comp.open --params '{"comp":"Go-to reel"}' >/dev/null
effectcraft-cli --bridge 9877 --json exec edit.pasteSvg --params "$(python3 -c 'import json,sys;print(json.dumps({"svg":open(sys.argv[1]).read(),"name":"Logo","comp":"Go-to reel"}))' "$here/../../public/logo.svg")"
run "$(cat "$here/build.js")"
