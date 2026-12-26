#!/usr/bin/env bash
# Records the video Google Play asks for the FOREGROUND_SERVICE_DATA_SYNC permission, with captions:
# a Bible download that goes on after the user leaves the app -> play-store/foreground-service.mp4
#
# Run: just play-video [emulator serial]. Needs adb and ffmpeg.
# Before: start an emulator with a 1080 px wide screen and a build of the app (0.19 or later; a debug
# one with --dart-define=E2E=true, which hides its debug bar). Open Manage Bibles > Discover, with KJV
# and LSG installed and the Malagasy Bible not. It is removed again at the end.
set -euo pipefail

APP=mg.toutestaccompli.bible
OUT=play-store/foreground-service.mp4
FONT=node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2

# Where to tap: Flutter has no view ids. Measured at 1080 px wide; check them if the screens change.
DISCOVER="810 350" DOWNLOADED="270 350"
BIBLE_BUTTON="985 1490"         # download, or delete once installed
CONFIRM_DELETE="730 1470"
EXPAND_NOTIFICATION="960 1214"  # the app's one, under the emulator's "Set a screen lock"

serial=${1:-$(adb devices | awk '/^emulator-.*device$/ {print $1; exit}')}
# Never a real phone: it installs and deletes a Bible.
[[ $serial == emulator-* ]] || { echo "no emulator running" >&2; exit 1; }
sh() { adb -s "$serial" shell "$@"; }
sh wm size | tail -1 | grep -q ' 1080x' || { echo "$serial: the screen must be 1080 px wide" >&2; exit 1; }
sh dumpsys window | grep mCurrentFocus | grep -q "$APP" || { echo "$serial: open the app on Manage Bibles > Discover" >&2; exit 1; }

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"; sh "pkill -INT screenrecord; rm -f /sdcard/play-video.mp4" || true' EXIT

sh pm grant $APP android.permission.POST_NOTIFICATIONS
sh settings put global sysui_demo_allowed 1
demo() { sh am broadcast -a com.android.systemui.demo -e command "$@" >/dev/null; }
demo enter
demo clock -e hhmm 0900
demo battery -e level 100 -e plugged false

adb -s "$serial" shell screenrecord --bit-rate 8000000 --time-limit 90 /sdcard/play-video.mp4 &
recording=$!
start=$EPOCHREALTIME
now() { awk -v a="$start" -v b="$EPOCHREALTIME" 'BEGIN {printf "%.2f", b - a}'; }

sleep 2.5
sh input tap $BIBLE_BUTTON
sleep 1.3
left=$(now)
sh input keyevent KEYCODE_HOME
sleep 1.5
working=$(now)
sh cmd statusbar expand-notifications
sleep 1
sh input tap $EXPAND_NOTIFICATION
seen=
for _ in {1..60}; do
  if sh dumpsys activity services $APP | grep -q 'isForeground=true'; then seen=1; else break; fi
  sleep 0.5
done
installed=$(now)
[ "$seen" ] || { echo "the foreground service never ran: is the Malagasy Bible already installed?" >&2; exit 1; }
sleep 3.5
closed=$(now)
sh cmd statusbar collapse
sleep 1.2
reopened=$(now)
sh am start -n $APP/.MainActivity >/dev/null 2>&1
sleep 2.5
sh input tap $DOWNLOADED
sleep 3.5
sh pkill -INT screenrecord
wait $recording || true
sleep 1
adb -s "$serial" pull -q /sdcard/play-video.mp4 "$tmp/take.mp4" >/dev/null

filters=fps=30
caption() { # from, to, text
  local file; file=$(mktemp "$tmp/XXXX.txt")
  printf '%s' "$3" >"$file"
  filters+=",drawtext=fontfile=$FONT:textfile=$file:fontcolor=white:fontsize=44:line_spacing=14:text_align=C"
  filters+=":x=(w-text_w)/2:y=h-360:box=1:boxcolor=0x230008@0.88:boxborderw=28:enable='between(t,$1,$2)'"
}
caption 0 "$left" "1. The user downloads a Bible"
caption "$left" "$working" "2. The user leaves the app"
caption "$working" "$installed" "3. The foreground service finishes the download"$'\n'"and builds the offline search index"
caption "$installed" "$closed" "4. Done: the Bible is installed"
caption "$reopened" 999 "5. It is ready to read offline"
mkdir -p "$(dirname "$OUT")"
ffmpeg -v error -y -i "$tmp/take.mp4" -vf "$filters,scale=720:-2" \
  -c:v libx264 -crf 20 -preset fast -pix_fmt yuv420p -movflags +faststart -an "$OUT"

# Back to where it started, ready for another take.
sh input tap $DISCOVER
sleep 1.5
sh input tap $BIBLE_BUTTON
sleep 1.8
sh input tap $CONFIRM_DELETE
echo "$OUT"
