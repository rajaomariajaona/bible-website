#!/usr/bin/env bash
# Rebuild the "Go-to music reel" comp in the running EffectCraft (control port 9877): cut the recordings,
# create or clear the comp, paste the logo, run build.js. Usage: build.sh [lang], a text/<lang>.json. It does not save the project.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
lang=${1:-en}
comp="Go-to music reel"; [ "$lang" = en ] || comp="Go-to music reel ($lang)"
cmd() { effectcraft-cli --bridge 9877 --json exec "$@"; }
js() { cmd script.run --params "$(python3 -c 'import json,sys;print(json.dumps({"code":sys.stdin.read()}))')"; }
json() { python3 -c 'import json,sys;print(json.dumps(sys.argv[1]))' "$1"; }
find='function f(n){for(var i=1;i<=app.project.numItems;i++)if(app.project.item(i).name==n)return app.project.item(i);return null;}'
screen=quick-go-to-$lang.mp4 music=nastelbom-cinematic-cinematic-theme-617072.mp3

[ "$here/$screen" -nt "$here/cut.sh" ] || "$here/cut.sh" "$lang"
# Import what the project does not have yet
missing=$(effectcraft-cli --bridge 9877 info --json | python3 -c '
import json,sys
have={i["name"] for i in json.load(sys.stdin)["project"]["items"]}
print(json.dumps([p for p in sys.argv[1:] if p.rsplit("/",1)[1] not in have]))' \
  "$here/$screen" "$here/../assets/music/$music" "$here"/../assets/sfx/*.wav)
[ "$missing" = "[]" ] || cmd file.import --params "{\"paths\":$missing}" >/dev/null
js <<<"$find var d=f('Footage'),m=f('Music');f('$screen').parentFolder=d;if(m)f('$music').parentFolder=m;'ok'" >/dev/null
# A new cut keeps its file name: without this the project keeps the old one's length
cmd file.reloadFootage --params "{\"item\":\"$screen\"}" >/dev/null
has=$(js <<<"$find f($(json "$comp"))?1:0" | python3 -c 'import json,sys;print(json.load(sys.stdin)["result"])')
[ "$has" != 0 ] || cmd comp.new --params "{\"name\":$(json "$comp"),\"width\":1080,\"height\":1920,\"frameRate\":30,\"duration\":36.57,\"background\":\"#FFF9FA\"}" >/dev/null
js <<<"$find var c=f($(json "$comp"));for(var j=c.numLayers;j>=1;j--)c.layer(j).remove();c.numLayers" >/dev/null
cmd comp.open --params "{\"comp\":$(json "$comp")}" >/dev/null
cmd edit.pasteSvg --params "$(python3 -c 'import json,sys;print(json.dumps({"svg":open(sys.argv[1]).read(),"name":"Logo","comp":sys.argv[2]}))' "$here/../../public/logo.svg" "$comp")" >/dev/null
# The end card has the full tour's words, unless this reel's text file changes one
text=$(python3 -c '
import json,sys
t,full=(json.load(open(p)) for p in sys.argv[1:])
t["endCard"]={**full["endCard"],**t.get("endCard",{})}
print(json.dumps(t))' "$here/text/$lang.json" "$here/../full/text/$lang.json")
{ echo "var TEXT=$text, LANG=$(json "$lang"), COMP=$(json "$comp");"; cat "$here/build.js"; } | js
