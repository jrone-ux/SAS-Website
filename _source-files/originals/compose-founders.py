"""Rebuild the founders group cut-out (2256x1346) so every FACE matches the reference.

Face boxes were measured with OpenCV's frontal-face detector:
- in reference/SAS-founders-hero.png (2x of 1440px; the photo spans x 400-2480, y 228-1468 there)
- in each cut-out source (scratchpad/founders/in/<name>.png, same pixel grid as out/<name>.out.png)
Each person is scaled so their face width equals the reference face width, then placed so the
face centres line up. Draw order is back to front, Ryan in front.
"""
import sys
from PIL import Image

d = sys.argv[1]
out = sys.argv[2]
W, H = 2256, 1346
FEATHER = 140                      # soften each cut-out's bottom crop edge
K = W / 2080                       # reference photo px -> composite px
OX, OY = 400, 228                  # photo origin inside the reference screenshot

# name: (reference face x, y, w) , (cut-out face x, y, w)
faces = {
    "rhezamay": ((589, 458, 251),  (625, 294, 392)),
    "reyshan":  ((2035, 376, 269), (765, 227, 418)),
    "regine":   ((1566, 380, 277), (691, 327, 407)),
    "ryan":     ((1092, 301, 278), (698, 236, 355)),
}

canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
for name, ((rx, ry, rw), (cx, cy, cw)) in faces.items():
    target_w = rw * K
    tcx = (rx + rw / 2 - OX) * K
    tcy = (ry + rw / 2 - OY) * K
    # One correction pass: ratio of reference face to the face detected on the rendered page.
    s = target_w / cw * {"rhezamay": 1.0, "ryan": 278/288, "regine": 277/280, "reyshan": 269/273}[name]

    im = Image.open(f"{d}/out/{name}.out.png").convert("RGBA")
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    a = im.getchannel("A")
    px = a.load()
    for y in range(max(0, im.height - FEATHER), im.height):
        f = (im.height - 1 - y) / FEATHER
        for x in range(im.width):
            px[x, y] = int(px[x, y] * f)
    im.putalpha(a)

    # Reyshan sits 14px left of the reference so his fingertips stay inside the image edge.
    x0 = round(tcx - (cx + cw / 2) * s) - (14 if name == "reyshan" else 0)
    y0 = round(tcy - (cy + cw / 2) * s)
    layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    layer.paste(im, (x0, y0), im)
    canvas = Image.alpha_composite(canvas, layer)
    bb = im.getbbox()
    print(f"{name:9s} visible x {x0+bb[0]}..{x0+bb[2]} of {W}; scale {s:.3f}  face {target_w:.0f}px  at ({x0},{y0})")

canvas.save(out, optimize=True)
print("saved", out, canvas.size)
