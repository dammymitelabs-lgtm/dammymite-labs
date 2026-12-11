#!/usr/bin/env python3
"""Final cleanup (memory-efficient): OCR a downscaled copy for detection,
map boxes back to full size, inpaint residuals, regenerate the 4:5 thumb."""
import cv2
import numpy as np
import os
import gc
from rapidocr_onnxruntime import RapidOCR

ocr = RapidOCR()
OUT_FULL = "public/portfolio/full"
OUT_THUMB = "public/portfolio/thumbs"
OCR_MAX = 1600  # max dimension for OCR detection (keeps memory low)

def ocr_items_full(img_full, min_score=0.5):
    """Return bounding boxes in FULL-image coordinates for flagged items."""
    h, w = img_full.shape[:2]
    scale = OCR_MAX / max(h, w)
    small = cv2.resize(img_full, (max(1, int(w * scale)), max(1, int(h * scale))),
                       interpolation=cv2.INTER_AREA)
    rgb = cv2.cvtColor(small, cv2.COLOR_BGR2RGB)
    result, _ = ocr(rgb)
    del small, rgb
    items = []
    if result:
        for box, txt, score in result:
            if float(score) >= min_score:
                pts = np.array([[float(p[0]) / scale, float(p[1]) / scale] for p in box], np.int32)
                items.append(pts)
    return items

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

files = sorted([f for f in os.listdir(OUT_FULL) if f.endswith(".webp")])
print(f"Cleaning {len(files)} fulls...", flush=True)

for i, fname in enumerate(files, 1):
    n = int(fname.split("-")[1].split(".")[0])
    fp = os.path.join(OUT_FULL, fname)
    img = cv2.imread(fp)
    items = ocr_items_full(img)
    cleaned = 0
    for pts in items:
        x, y, bw, bh = cv2.boundingRect(pts)
        mask = np.zeros(img.shape[:2], np.uint8)
        cv2.rectangle(mask, (x - 3, y - 3), (x + bw + 3, y + bh + 3), 255, -1)
        img = cv2.inpaint(img, mask, 6, cv2.INPAINT_NS)
        cleaned += 1
        del mask
    img = cv2.bilateralFilter(img, 5, 30, 30)
    cv2.imwrite(fp, img, [cv2.IMWRITE_WEBP_QUALITY, 90])
    thumb = make_thumb(img)
    tp = os.path.join(OUT_THUMB, f"work-{n:02d}.webp")
    cv2.imwrite(tp, thumb, [cv2.IMWRITE_WEBP_QUALITY, 92])
    del img, thumb
    gc.collect()
    print(f"[{i}/{len(files)}] work-{n:02d}: cleaned {cleaned} residual items", flush=True)

print("CLEANUP DONE", flush=True)
