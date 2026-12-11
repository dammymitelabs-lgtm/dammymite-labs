#!/usr/bin/env python3
"""Regenerate all 50 portfolio images: remove baked-in UI text via OCR+inpaint,
then upscale + sharpen. Fulls 1400px wide, thumbs exact 720x900 (4:5)."""
import cv2
import numpy as np
import os
import sys
from rapidocr_onnxruntime import RapidOCR

SRC_DIR = "src_imgs"
OUT_FULL = "public/portfolio/full"
OUT_THUMB = "public/portfolio/thumbs"
os.makedirs(OUT_FULL, exist_ok=True)
os.makedirs(OUT_THUMB, exist_ok=True)

ocr = RapidOCR()

def ocr_mask(im_bgr):
    """Return a mask of all detected text + item count."""
    rgb = cv2.cvtColor(im_bgr, cv2.COLOR_BGR2RGB)
    h, w = im_bgr.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    result, _ = ocr(rgb)
    items = 0
    if result:
        for box, txt, score in result:
            pts = np.array([[float(p[0]), float(p[1])] for p in box], np.int32)
            x, y, bw, bh = cv2.boundingRect(pts)
            cv2.rectangle(mask, (x - 2, y - 2), (x + bw + 2, y + bh + 2), 255, -1)
            items += 1
    k = np.ones((3, 3), np.uint8)
    mask = cv2.dilate(mask, k, iterations=1)
    return mask, items

def remove_text(img, max_passes=3):
    total = 0
    for _ in range(max_passes):
        mask, n = ocr_mask(img)
        total += n
        if n == 0:
            break
        img = cv2.inpaint(img, mask, 6, cv2.INPAINT_NS)
    return img, total

def upscale_sharpen(img, target_w, unsharp_sigma=2.0, amount=1.6):
    h, w = img.shape[:2]
    scale = target_w / w
    up = cv2.resize(img, (target_w, int(round(h * scale))), interpolation=cv2.INTER_LANCZOS4)
    g = cv2.GaussianBlur(up, (0, 0), unsharp_sigma)
    return cv2.addWeighted(up, amount, g, -(amount - 1.0), 0)

def make_thumb(img_up, tw=720, th=900, start_frac=0.10):
    src_ratio = tw / th
    h2, w2 = img_up.shape[:2]
    max_cw = int(h2 * src_ratio)
    if max_cw <= w2:
        x0 = (w2 - max_cw) // 2
        crop = img_up[:, x0:x0 + max_cw]
    else:
        y0 = int(h2 * start_frac)
        y0 = min(y0, max(0, h2 - int(w2 * th / tw)))
        crop = img_up[y0:y0 + int(w2 * th / tw), :]
    crop = cv2.resize(crop, (tw, th), interpolation=cv2.INTER_LANCZOS4)
    g2 = cv2.GaussianBlur(crop, (0, 0), 1.8)
    return cv2.addWeighted(crop, 1.7, g2, -0.7, 0)

files = sorted([f for f in os.listdir(SRC_DIR) if f.startswith("src-") and f.endswith(".png")])
print(f"Processing {len(files)} images...", flush=True)

for i, fname in enumerate(files, 1):
    n = int(fname.split("-")[1].split(".")[0])
    src = os.path.join(SRC_DIR, fname)
    img = cv2.imread(src)
    if img is None:
        print(f"[{i}/{len(files)}] work-{n:02d}: FAILED to read", flush=True)
        continue
    img, text_removed = remove_text(img)
    # gentle denoise to smooth inpaint seams before sharpening
    img = cv2.bilateralFilter(img, 5, 30, 30)
    full = upscale_sharpen(img, 1400)
    thumb = make_thumb(full)
    fp = os.path.join(OUT_FULL, f"work-{n:02d}.webp")
    tp = os.path.join(OUT_THUMB, f"work-{n:02d}.webp")
    cv2.imwrite(fp, full, [cv2.IMWRITE_WEBP_QUALITY, 90])
    cv2.imwrite(tp, thumb, [cv2.IMWRITE_WEBP_QUALITY, 92])
    print(f"[{i}/{len(files)}] work-{n:02d}: removed {text_removed} text items, "
          f"full={os.path.getsize(fp)//1024}KB thumb={os.path.getsize(tp)//1024}KB", flush=True)

print("ALL DONE", flush=True)
