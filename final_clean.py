#!/usr/bin/env python3
"""Final residual-text cleanup.
- Thumbs: OCR at native 720x900 (memory-safe), inpaint, re-save.
- Fulls: OCR in overlapping horizontal bands at native res, build a global
  mask, inpaint once, regenerate thumb from cleaned full.
"""
import cv2
import numpy as np
import os
import gc
from rapidocr_onnxruntime import RapidOCR

ocr = RapidOCR()
OUT_FULL = "public/portfolio/full"
OUT_THUMB = "public/portfolio/thumbs"
MIN_SCORE = 0.5
BAND = 1200
OVERLAP = 120

def boxes_from_ocr(rgb, min_score=MIN_SCORE):
    result, _ = ocr(rgb)
    out = []
    if result:
        for box, txt, score in result:
            if float(score) >= min_score:
                pts = np.array([[float(p[0]), float(p[1])] for p in box], np.int32)
                out.append(pts)
    return out

def add_box_mask(mask, pts):
    x, y, bw, bh = cv2.boundingRect(pts)
    cv2.rectangle(mask, (x - 4, y - 4), (x + bw + 4, y + bh + 4), 255, -1)

def clean_thumb_direct(tp):
    im = cv2.imread(tp)
    boxes = boxes_from_ocr(cv2.cvtColor(im, cv2.COLOR_BGR2RGB))
    if not boxes:
        return 0
    mask = np.zeros(im.shape[:2], np.uint8)
    for p in boxes:
        add_box_mask(mask, p)
    k = np.ones((3, 3), np.uint8)
    mask = cv2.dilate(mask, k, iterations=1)
    im = cv2.inpaint(im, mask, 6, cv2.INPAINT_NS)
    im = cv2.bilateralFilter(im, 5, 30, 30)
    g2 = cv2.GaussianBlur(im, (0, 0), 1.8)
    im = cv2.addWeighted(im, 1.7, g2, -0.7, 0)
    cv2.imwrite(tp, im, [cv2.IMWRITE_WEBP_QUALITY, 92])
    return len(boxes)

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

def clean_full_tiled(fp):
    img = cv2.imread(fp)
    h, w = img.shape[:2]
    mask = np.zeros((h, w), np.uint8)
    y0 = 0
    while y0 < h:
        y1 = min(y0 + BAND, h)
        # include overlap above for context
        top = max(0, y0 - OVERLAP)
        tile = img[top:y1, :]
        boxes = boxes_from_ocr(cv2.cvtColor(tile, cv2.COLOR_BGR2RGB))
        for p in boxes:
            p = p + np.array([0, top], np.int32)
            add_box_mask(mask, p)
        del tile
        y0 = y1
    if (mask > 0).sum() == 0:
        return 0, img
    k = np.ones((3, 3), np.uint8)
    mask = cv2.dilate(mask, k, iterations=1)
    img = cv2.inpaint(img, mask, 6, cv2.INPAINT_NS)
    img = cv2.bilateralFilter(img, 5, 30, 30)
    return int((mask > 0).sum()), img

files = sorted([f for f in os.listdir(OUT_FULL) if f.endswith(".webp")])
print(f"Final cleanup on {len(files)} images...", flush=True)

for i, fname in enumerate(files, 1):
    n = int(fname.split("-")[1].split(".")[0])
    fp = os.path.join(OUT_FULL, fname)
    tp = os.path.join(OUT_THUMB, f"work-{n:02d}.webp")
    mpx, img = clean_full_tiled(fp)
    if mpx > 0:
        cv2.imwrite(fp, img, [cv2.IMWRITE_WEBP_QUALITY, 90])
        thumb = make_thumb(img)
        cv2.imwrite(tp, thumb, [cv2.IMWRITE_WEBP_QUALITY, 92])
    # also direct thumb pass to catch anything at thumb scale
    tc = clean_thumb_direct(tp)
    del img
    if 'thumb' in locals():
        del thumb
    gc.collect()
    print(f"[{i}/{len(files)}] work-{n:02d}: full_mask_px={mpx} thumb_items={tc}", flush=True)

print("FINAL CLEANUP DONE", flush=True)
