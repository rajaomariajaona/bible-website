"""Draws the book's pages for book.py: a book's name over blurred lines, so only the name can be read.
Usage: pages.py <text json> <out dir>"""
import json, random, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1000, 1420
PAPER, WINE, GREY, TERRA = "#FFF9FA", "#7F0032", "#A89C9F", "#CC5B36"
font = ImageFont.truetype(Path(__file__).parent.parent / "assets/fonts/bricolage-grotesque-variable.ttf", 136)
font.set_variation_by_axes([{b"Weight": 800, b"Width": 82}.get(a["name"], a["default"]) for a in font.get_variation_axes()])
out = Path(sys.argv[2])
for n, name in enumerate(json.load(open(sys.argv[1]))["hook"]["books"]):
    for side in ("left", "right"):
        rnd = random.Random(f"{n}{side}")
        im = Image.new("RGB", (W, H), PAPER)
        d = ImageDraw.Draw(im)
        for x in (90, 530):
            y = 300
            while y < H - 110:
                rows = rnd.randint(3, 6)
                for r in range(rows):
                    if y > H - 110:
                        break
                    x0 = x
                    if r == 0:  # a verse number
                        d.rounded_rectangle((x, y, x + 20, y + 15), 6, TERRA)
                        x0 += 34
                    end = x + 380 * (rnd.uniform(0.35, 0.8) if r == rows - 1 else rnd.uniform(0.93, 1))
                    d.rounded_rectangle((x0, y, end, y + 14), 7, GREY)
                    y += 38
                y += 14
        im = im.filter(ImageFilter.GaussianBlur(3))
        ImageDraw.Draw(im).text((W / 2, 170), name, WINE, font, anchor="mm")
        im.save(out / f"{n}-{side}.png")
