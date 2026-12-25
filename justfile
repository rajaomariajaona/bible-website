# List the commands
default:
    @just --list

# Every image of the Google Play listing, into play-store/ (needs ImageMagick 7)
play-store:
    node scripts/play-store.ts

# The video Play asks for the foreground service, recorded on an emulator: see the top of the script (needs adb, ffmpeg)
play-video *serial:
    scripts/play-video.sh {{ serial }}
