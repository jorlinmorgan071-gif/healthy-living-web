#!/usr/bin/env python3
"""Generate full-wrap label textures for the 3D product models.

Each real product photo gives us the FRONT label panel. Real bottles use
full-wrap labels, so we extend the front panel sideways with a continued
colour smear so the texture can wrap ~360 deg around the 3D body without
distortion. No text or artwork is invented — only the edge colours continue.
"""
from PIL import Image, ImageFilter
import os

BASE = os.path.join(os.path.dirname(__file__), "..", "public", "products")

# Target wrap aspect (circumference / label height) per shape, derived from the
# real packaging proportions measured on the supplied photographs.
WRAP_ASPECT = {
    "bottle": 1.43,  # tall slim 200ml-style bottle (H:W ~ 3.3:1)
    "jar": 6.04,     # squat wide jar
    "tube": 1.17,    # slim lip-balm tube
    "pack": 1.32,    # flat sachet front (no wrap needed)
}

PRODUCTS = [
    ("shea-butter-vanilla", "bottle"),
    ("shea-butter-fruit-burst", "bottle"),
    ("acne-spots", "bottle"),
    ("baby-oil", "bottle"),
    ("sunscreen", "bottle"),
    ("shampoo-2in1", "bottle"),
    ("hair-food", "jar"),
    ("lip-balm-mint", "tube"),
    ("lip-balm-vanilla", "tube"),
    ("pads-medium", "pack"),
    ("pads-maxi", "pack"),
]

BLUR = 10


def stretch_column(img, col_index, width):
    """Stretch a 1px column to `width` px."""
    col = img.crop((col_index, 0, col_index + 1, img.height))
    return col.resize((width, img.height), Image.LANCZOS)


def make_wrap(src_path, dst_path, wrap_aspect, shape=None):
    img = Image.open(src_path).convert("RGB")
    w, h = img.size
    target_w = max(w + 2, round(wrap_aspect * h))
    ext = (target_w - w) // 2
    if shape == "pack" or ext < 8:
        # flat sachet front / already wide enough — plain copy, no smear
        img.save(dst_path, "WEBP", quality=88)
        return w, target_w, 0

    left = stretch_column(img, 0, ext).filter(ImageFilter.GaussianBlur(BLUR))
    right = stretch_column(img, w - 1, ext).filter(ImageFilter.GaussianBlur(BLUR))

    # averaged colour column -> both seam ends converge to the same tone so the
    # u=0/u=1 wrap seam is invisible
    lcol = img.crop((0, 0, 1, h))
    rcol = img.crop((w - 1, 0, w, h))
    avg = Image.blend(lcol, rcol, 0.5).resize((ext, h), Image.LANCZOS).filter(
        ImageFilter.GaussianBlur(BLUR)
    )

    # crossfade the last 45% of each extension toward the averaged tone
    fade = int(ext * 0.45)

    def fade_mask():
        m = Image.new("L", (ext, h), 0)
        px = m.load()
        for x in range(ext):
            v = 0 if x < ext - fade else round(255 * (x - (ext - fade)) / fade)
            for y in range(h):
                px[x, y] = v
        return m

    mask = fade_mask()
    left = Image.composite(avg, left, mask)
    right = Image.composite(avg, right, mask)

    canvas = Image.new("RGB", (w + 2 * ext, h))
    canvas.paste(left, (0, 0))
    canvas.paste(img, (ext, 0))
    canvas.paste(right, (ext + w, 0))

    # fade the design's own edges into the smear so the panel reads as a
    # continuing print rather than a sticker cut (soft ~26px ramp each side)
    fade_w = min(26, w // 8)
    if fade_w >= 4:
        edge = Image.blend(
            canvas.crop((ext - fade_w, 0, ext, h)).filter(ImageFilter.GaussianBlur(3)),
            canvas.crop((ext - fade_w, 0, ext, h)),
            0.35,
        )
        canvas.paste(edge, (ext - fade_w, 0))
        edge_r = Image.blend(
            canvas.crop((ext + w, 0, ext + w + fade_w, h)).filter(ImageFilter.GaussianBlur(3)),
            canvas.crop((ext + w, 0, ext + w + fade_w, h)),
            0.35,
        )
        canvas.paste(edge_r, (ext + w, 0))

    # soften the two junctions between the original panel and the extensions
    j = 6
    for x0 in (ext, ext + w - j):
        region = canvas.crop((x0, 0, x0 + j, h)).filter(ImageFilter.GaussianBlur(2))
        canvas.paste(region, (x0, 0))

    canvas.save(dst_path, "WEBP", quality=88)
    return w, target_w, ext


def main():
    for slug, shape in PRODUCTS:
        src = os.path.join(BASE, slug, "label.webp")
        dst = os.path.join(BASE, slug, "label-wrap.webp")
        if not os.path.exists(src):
            print(f"!! missing {src}")
            continue
        w, tw, ext = make_wrap(src, dst, WRAP_ASPECT[shape], shape)
        print(f"{slug}: {w}px front -> {tw}px wrap (ext {ext}px/side) [{shape}]")


if __name__ == "__main__":
    main()
