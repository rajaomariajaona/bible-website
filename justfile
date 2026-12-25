# List the commands
default:
    @just --list

# Every image of the Google Play listing, into play-store/ (needs ImageMagick 7)
play-store:
    node scripts/play-store.ts
