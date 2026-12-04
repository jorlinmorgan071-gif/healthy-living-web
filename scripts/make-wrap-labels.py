#!/usr/bin/env python3
"""Generate full-wrap label textures for the 3D product models — v2.

v1 wrapped the whole product PHOTO (background included) which made the 3D
renders look broken: photo backgrounds smeared around the cylinder and the
baked-in highlights fought the 3D lighting.

v2 crops the actual front LABEL PANEL out of each photo first (bounding boxes
measured from the real photographs via VLM gridline reads, VLM composition
reads, and edge-energy detection), removes dark photography-shadow edge
columns, lifts underexposure, and only then extends sideways with the label's
own edge colours so the texture wraps ~360 deg around the 3D body. No text or
artwork is invented — only the real edge colours continue.

The generator writes both public/products/<slug>/label-wrap.webp and the
base64 mirror under assets/b64/ so `bun install` (postinstall →
scripts/restore-assets.mjs) always materialises the v2 textures.
"""
from PIL import Image, ImageFilter, ImageStat
import os
import base64

BASE = os.path.join(os.path.dirname(__file__), "..", "public", "products")
B64 = os.path.join(os.path.dirname(__file__), "..", "assets", "b64", "products")

# Wrap aspect (circumference / label height) per shape — must match the 3D
# label band dimensions in src/components/three/product-model.tsx.
WRAP_ASPECT = {
    "bottle": 1.447,  # 2*pi*0.41 / 1.78
    "jar": 7.73,      # 2*pi*0.517 / 0.42
    "tube": 1.17,     # 2*pi*0.218 / 1.17
    "pack": 1.32,     # flat sachet front (no wrap needed)
}

# Per-product label-panel crop boxes — final, merged from three measurements
# on the real photographs (VLM gridline reads, VLM composition reads, and
# edge-energy detection): (left%, top%, right%, bottom%) + per-side insets
# (%, %) that skip dark photography-shadow edges so extensions continue the
# label's true colour. Insets are 0 where they would clip the label's own
# edge text; the auto luminance trim below handles true shadow columns.
PRODUCTS = [
    # slug, shape, bbox, inset_left, inset_right
    ("shea-butter-vanilla",     "bottle", (11, 4, 84, 98),  0.0, 0.0),
    ("shea-butter-fruit-burst", "bottle", (12, 5, 86, 97),  0.0, 0.0),
    ("acne-spots",              "bottle", (8, 8, 90, 100), 0.0, 0.0),
    ("baby-oil",                "bottle", (6, 5, 90, 96),  0.0, 0.0),
    ("sunscreen",               "bottle", (3, 3, 95, 98),  0.0, 0.0),
    ("shampoo-2in1",            "bottle", (3, 10, 93, 96), 0.0, 0.0),
    ("hair-food",               "jar",    (12, 3, 85, 98),  0.0, 6.0),
    ("lip-balm-mint",           "tube",   (3, 12, 90, 92),  0.0, 0.0),
    ("lip-balm-vanilla",        "tube",   (2, 5, 92, 90),   0.0, 0.0),
    ("pads-medium",             "pack",   None, 0, 0),
    ("pads-maxi",               "pack",   None, 0, 0),
]

BLUR = 12
MAX_AUTO_TRIM = 0.12  # fraction of panel width auto-walked inward for shadows


def luminance(img):
    stat = ImageStat.Stat(img.convert("L"))
    return stat.mean[0]


def auto_trim_edges(panel):
    """Walk each side inward while its edge column is much darker than the
    panel median (photography shadow), so extensions continue true colours."""
    w, h = panel.size
    median = luminance(panel)
    max_px = int(w * MAX_AUTO_TRIM)

    def trim(side):
        step = 0
        while step < max_px:
            x0 = step if side == "left" else w - 1 - step
            col = panel.crop((x0, 0, x0 + 1, h))
            if luminance(col) > 0.62 * median:
                break
            step += 2
        return step

    return trim("left"), trim("right")


def normalize_brightness(img, target=232, max_gain=1.5):
    """Multiply RGB by a single gain so the label's bright pixels reach
    `target`. Photographs arrive underexposed; a uniform gain keeps hues."""
    lum = img.convert("L")
    hist = lum.histogram()
    total = sum(hist)
    acc = 0
    p95 = 255
    for v, c in enumerate(hist):
        acc += c
        if acc >= total * 0.95:
            p95 = v
            break
    if p95 >= target or p95 <= 0:
        return img
    gain = min(max_gain, target / p95)
    return img.point(lambda v: min(255, round(v * gain)))


def strip_average(img, x0, x1):
    """Average a horizontal strip [x0, x1) into a 1px-wide column image.
    Averaging a ~16px strip kills fine banding so the stretched extension
    reads as a smooth colour continuation instead of streaky smears."""
    strip = img.crop((x0, 0, x1, img.height))
    w = max(1, x1 - x0)
    return strip.resize((1, img.height), Image.BOX).resize((w, img.height))


def make_extension(img, x0, x1, width, blur):
    base = strip_average(img, x0, x1)
    col = base.resize((width, img.height), Image.LANCZOS)
    return col.filter(ImageFilter.GaussianBlur(blur))


def save_with_b64(img, dst_path):
    img.save(dst_path, "WEBP", quality=88)
    b64_path = os.path.join(B64, os.path.relpath(dst_path, BASE) + ".b64")
    os.makedirs(os.path.dirname(b64_path), exist_ok=True)
    with open(dst_path, "rb") as f:
        data = base64.b64encode(f.read()).decode("ascii")
    with open(b64_path, "w") as f:
        f.write(data)


def make_wrap(src_path, dst_path, wrap_aspect, bbox, inset_l, inset_r):
    img = Image.open(src_path).convert("RGB")
    W, H = img.size

    if bbox is None:
        # flat sachet front — plain copy, no smear
        save_with_b64(img, dst_path)
        return img.size[0], max(wrap_aspect and round(wrap_aspect * H) or W, W), 0

    l, t, r, b = bbox
    lpx = round(W * (l + inset_l) / 100)
    rpx = round(W * (r - inset_r) / 100)
    tpx = round(H * t / 100)
    bpx = round(H * b / 100)
    panel = img.crop((lpx, tpx, rpx, bpx))

    # auto-trim dark shadow columns at both edges
    trim_l, trim_r = auto_trim_edges(panel)
    if trim_l or trim_r:
        pw, ph = panel.size
        panel = panel.crop((trim_l, 0, pw - trim_r, ph))

    # lift underexposed photographs so label colours read true on the model
    panel = normalize_brightness(panel)

    pw, ph = panel.size
    target_w = max(pw + 2, round(wrap_aspect * ph))
    ext = (target_w - pw) // 2
    if ext < 8:
        save_with_b64(panel, dst_path)
        return pw, target_w, 0

    strip_w = max(4, min(16, pw // 12))
    left = make_extension(panel, 0, strip_w, ext, BLUR)
    right = make_extension(panel, pw - strip_w, pw, ext, BLUR)

    # averaged colour column -> both seam ends converge to the same tone so the
    # u=0/u=1 wrap seam is invisible
    lcol = strip_average(panel, 0, strip_w)
    rcol = strip_average(panel, pw - strip_w, pw)
    avg = Image.blend(lcol, rcol, 0.5).resize((ext, ph), Image.LANCZOS).filter(
        ImageFilter.GaussianBlur(BLUR)
    )

    # crossfade the last 45% of each extension toward the averaged tone
    fade = max(1, int(ext * 0.45))

    def fade_mask():
        m = Image.new("L", (ext, ph), 0)
        px = m.load()
        for x in range(ext):
            v = 0 if x < ext - fade else round(255 * (x - (ext - fade)) / fade)
            for y in range(ph):
                px[x, y] = v
        return m

    mask = fade_mask()
    left = Image.composite(avg, left, mask)
    right = Image.composite(avg, right, mask)

    canvas = Image.new("RGB", (pw + 2 * ext, ph))
    canvas.paste(left, (0, 0))
    canvas.paste(panel, (ext, 0))
    canvas.paste(right, (ext + pw, 0))

    # soften the two junctions between the panel and the extensions
    j = 6
    for x0 in (ext - j, ext + pw - j):
        region = canvas.crop((x0, 0, x0 + j, ph)).filter(ImageFilter.GaussianBlur(2))
        canvas.paste(region, (x0, 0))

    save_with_b64(canvas, dst_path)
    return pw, target_w, ext


def main():
    for slug, shape, bbox, il, ir in PRODUCTS:
        src = os.path.join(BASE, slug, "label.webp")
        dst = os.path.join(BASE, slug, "label-wrap.webp")
        if not os.path.exists(src):
            print(f"!! missing {src}")
            continue
        pw, tw, ext = make_wrap(src, dst, WRAP_ASPECT[shape], bbox, il, ir)
        print(f"{slug}: panel {pw}px -> wrap {tw}px (ext {ext}px/side) [{shape}]")


if __name__ == "__main__":
    main()
