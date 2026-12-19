import hashlib
import json
import os
from PIL import Image, ImageOps

SOURCE_DIR = "arts&drawings"
OUT_DIR = os.path.join("public", "artwork")
THUMB_DIR = os.path.join(OUT_DIR, "thumbs")
MANIFEST_PATH = os.path.join("src", "data", "artworkManifest.json")

# Curated room classification, frame finish, and technical display fixes.
# Original source files in arts&drawings/ are never modified.
CURATED = {
    "1.jpeg": {
        "slug": "work-01-sunflower-field",
        "num": 1,
        "room": "featured",
        "frame": "gold",
        "alt": "Hand-painted landscape with two figures reaching across golden sunflowers beneath a blue sky, green hills, and calligraphic lettering",
        "mediumNote": "Painted surface",
        "wallPos": {"x": 0.0, "y": 2.15, "z": -3.49, "rotY": 0.0, "maxH": 2.42, "maxW": 3.55},
    },
    "WhatsApp Image 2026-12-19 at 18.30.31 (1).jpeg": {
        "slug": "work-02-cultural-map",
        "num": 2,
        "room": "featured",
        "frame": "brass-thin",
        "alt": "Colored pencil map collage depicting monuments, dancers, lotus, tiger, tricolor flag, and handwritten Hindi lettering",
        "mediumNote": "Colored pencil on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -0.3, "rotY": -1.5708, "maxH": 2.18, "maxW": 3.05},
    },
    "WhatsApp Image 2026-12-19 at 18.29.25.jpeg": {
        "slug": "work-03-devotional-crimson",
        "num": 3,
        "room": "sacred",
        "frame": "gold",
        "alt": "Charcoal, crimson, and gold devotional drawing depicting a multi-armed goddess behind a meditating figure with hand-lettered poster text",
        "mediumNote": "Graphite, crimson & gold on paper",
        "alternateSource": "WhatsApp Image 2026-12-19 at 18.29.26.jpeg",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -10.0, "rotY": 1.5708, "maxH": 2.38, "maxW": 1.9},
    },
    "WhatsApp Image 2026-12-19 at 18.34.20.jpeg": {
        "slug": "work-04-cerulean-lingam",
        "num": 4,
        "room": "sacred",
        "frame": "charcoal",
        "alt": "Cerulean blue and charcoal pastel drawing of a Shiva Lingam beneath a luminous blue moon, hanging temple bells, and water reflection",
        "mediumNote": "Pastel on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -10.0, "rotY": -1.5708, "maxH": 2.32, "maxW": 1.95},
    },
    "WhatsApp Image 2026-12-19 at 18.30.26 (1).jpeg": {
        "slug": "work-05-five-faced-deity",
        "num": 5,
        "room": "sacred",
        "frame": "walnut",
        "alt": "Detailed graphite drawing of a five-faced goddess seated on a lotus blossom holding traditional emblems",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -13.7, "rotY": 1.5708, "maxH": 2.36, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.27.jpeg": {
        "slug": "work-06-seated-deity",
        "num": 6,
        "room": "sacred",
        "frame": "walnut",
        "alt": "Graphite drawing of a four-armed goddess seated on a lotus holding prayer beads and a manuscript",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -13.7, "rotY": -1.5708, "maxH": 2.36, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.25.jpeg": {
        "slug": "work-07-crowned-deity",
        "num": 7,
        "room": "sacred",
        "frame": "gold",
        "cropPhoneChrome": (0, 238, 540, 957),
        "alt": "Detailed colored and graphite drawing of an ornate crowned deity with ochre face, red lips, and intricate jeweled ornaments",
        "mediumNote": "Color & graphite on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -17.4, "rotY": 1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.27 (1).jpeg": {
        "slug": "work-08-clay-sculpture",
        "num": 8,
        "room": "sacred",
        "frame": "charcoal",
        "alt": "Photograph of a hand-sculpted dark clay Ganesha figure accented with golden ochre and vermilion markings",
        "mediumNote": "Hand-sculpted clay (photograph)",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -17.4, "rotY": -1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.25 (1).jpeg": {
        "slug": "work-09-saree-portrait",
        "num": 9,
        "room": "portraits",
        "frame": "gold",
        "alt": "Mixed-media portrait combining a graphite-shaded woman with a crimson, royal blue, and gold painted saree beside a floral garland",
        "mediumNote": "Graphite & paint on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -23.6, "rotY": 1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.29.27 (1).jpeg": {
        "slug": "work-10-color-portrait",
        "num": 10,
        "room": "portraits",
        "frame": "walnut",
        "alt": "Colored drawing portrait of a smiling bearded man wearing a dark shirt and wristwatch, resting his chin on his hand",
        "mediumNote": "Color drawing on sketchbook paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -23.6, "rotY": -1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.28.jpeg": {
        "slug": "work-11-framed-profile",
        "num": 11,
        "room": "portraits",
        "frame": "brass-thin",
        "alt": "Photograph of a framed graphite portrait of a bearded man in profile beside a plant and warm lantern",
        "mediumNote": "Graphite portrait (framed photograph)",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -27.4, "rotY": 1.5708, "maxH": 2.32, "maxW": 1.95},
    },
    "WhatsApp Image 2026-12-19 at 18.30.29 (1).jpeg": {
        "slug": "work-12-smiling-portrait",
        "num": 12,
        "room": "portraits",
        "frame": "walnut",
        "alt": "Graphite portrait of a smiling woman wearing a necklace with a small pendant",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -27.4, "rotY": -1.5708, "maxH": 2.38, "maxW": 1.62},
    },
    "WhatsApp Image 2026-12-19 at 18.30.29.jpeg": {
        "slug": "work-13-double-portrait",
        "num": 13,
        "room": "portraits",
        "frame": "walnut",
        "alt": "Graphite portrait depicting a man holding a young child",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -31.2, "rotY": 1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.30.jpeg": {
        "slug": "work-14-couple-portrait",
        "num": 14,
        "room": "portraits",
        "frame": "charcoal",
        "alt": "Photograph of a framed graphite portrait of a couple standing side by side",
        "mediumNote": "Graphite portrait (framed photograph)",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -31.2, "rotY": -1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.26.jpeg": {
        "slug": "work-15-swan-botanical",
        "num": 15,
        "room": "mixed",
        "frame": "gold",
        "alt": "Hand-painted magenta swan and crimson lilies on woven fabric stretched inside a wooden embroidery hoop",
        "mediumNote": "Fabric painting on hoop",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -38.2, "rotY": 1.5708, "maxH": 2.24, "maxW": 2.24},
    },
    "WhatsApp Image 2026-12-19 at 18.29.20.jpeg": {
        "slug": "work-16-bougainvillea-dress",
        "num": 16,
        "room": "mixed",
        "frame": "brass-thin",
        "alt": "Pencil illustration of a smiling figure in a tiara dressed with real magenta bougainvillea petals photographed over greenery",
        "mediumNote": "Pencil & real petals (photograph)",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -38.2, "rotY": -1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.24.jpeg": {
        "slug": "work-17-fabric-hoop",
        "num": 17,
        "room": "mixed",
        "frame": "charcoal",
        "alt": "Hand-painted red and blue comic character illustration on white ribbed fabric mounted in a wooden embroidery hoop",
        "mediumNote": "Paint on ribbed fabric",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -42.4, "rotY": 1.5708, "maxH": 2.32, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.22.jpeg": {
        "slug": "work-18-painted-garment",
        "num": 18,
        "room": "mixed",
        "frame": "charcoal",
        "alt": "Two-view collage showing front and back of a white polo shirt hand-painted with web motifs and a spider emblem",
        "mediumNote": "Wearable fabric painting (collage)",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -42.4, "rotY": -1.5708, "maxH": 2.32, "maxW": 1.95},
    },
    "WhatsApp Image 2026-12-19 at 18.30.23.jpeg": {
        "slug": "work-19-mandala-study",
        "num": 19,
        "room": "studies",
        "frame": "gold",
        "alt": "Intricate concentric graphite mandala drawing photographed beside warm lights, dried flowers, and pencils",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -49.0, "rotY": 1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.30 (1).jpeg": {
        "slug": "work-20-ink-guitar",
        "num": 20,
        "room": "studies",
        "frame": "charcoal",
        "alt": "Intricate black-ink patterned guitar surrounded by floral motifs and a musical staff with notes",
        "mediumNote": "Black ink on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -49.0, "rotY": -1.5708, "maxH": 2.35, "maxW": 1.85},
    },
    "WhatsApp Image 2026-12-19 at 18.30.28 (1).jpeg": {
        "slug": "work-21-eye-study",
        "num": 21,
        "room": "studies",
        "frame": "walnut",
        "rotateCCW": 90,
        "alt": "Close-up graphite study of expressive eyes with a teardrop bindi, floral brow ornaments, and hair detailing",
        "mediumNote": "Graphite on paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -53.0, "rotY": 1.5708, "maxH": 2.05, "maxW": 2.75},
    },
    "WhatsApp Image 2026-12-19 at 18.30.31.jpeg": {
        "slug": "work-22-calligraphy-eyes",
        "num": 22,
        "room": "studies",
        "frame": "walnut",
        "alt": "Graphite sketch of expressive eyes and a diamond bindi paired with handwritten Telugu calligraphy",
        "mediumNote": "Graphite & ink on paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -53.0, "rotY": -1.5708, "maxH": 2.05, "maxW": 2.75},
    },
    "WhatsApp Image 2026-12-19 at 18.30.22 (1).jpeg": {
        "slug": "work-23-narrative-montage",
        "num": 23,
        "room": "studies",
        "frame": "walnut",
        "alt": "Pencil sketchbook montage featuring Telugu calligraphy surrounded by silhouette figure vignettes and expressive hands",
        "mediumNote": "Graphite on sketchbook paper",
        "wallPos": {"x": -6.72, "y": 2.08, "z": -56.8, "rotY": 1.5708, "maxH": 2.28, "maxW": 1.75},
    },
    "WhatsApp Image 2026-12-19 at 18.29.27.jpeg": {
        "slug": "work-24-campus-sketchbook",
        "num": 24,
        "room": "studies",
        "frame": "walnut",
        "alt": "Pencil sketchbook page collage depicting a sleeping figure, classroom, computer lab, bus, and trees",
        "mediumNote": "Graphite on sketchbook paper",
        "wallPos": {"x": 6.72, "y": 2.08, "z": -56.8, "rotY": -1.5708, "maxH": 2.28, "maxW": 1.42},
    },
    "final.jpeg": {
        "slug": "work-25-final-centerpiece",
        "num": 25,
        "room": "featured",
        "frame": "gold",
        "alt": "Graphite and color devotional drawing depicting a man holding a smiling child with a red, yellow, and green garland, dark and gold attire, and Telugu lettering",
        "mediumNote": "Graphite & color on paper",
        "wallPos": {"x": 0.0, "y": 2.38, "z": -59.375, "rotY": 0.0, "maxH": 2.85, "maxW": 2.25},
    },
}

# Earlier photograph of the exact same drawing as Work 03 (no separate wall slot).
ALTERNATE_SOURCES = {
    "WhatsApp Image 2026-12-19 at 18.29.26.jpeg": "work-03-alt-unlettered",
}


def extract_palette(img, k=4):
    small = img.convert("RGB").resize((64, 64))
    quant = small.quantize(colors=k, method=Image.Quantize.MEDIANCUT)
    pal = quant.getpalette()[: k * 3]
    return [f"#{pal[i*3]:02x}{pal[i*3+1]:02x}{pal[i*3+2]:02x}" for i in range(k)]


def process_image(src_path, dest_slug, crop_box=None, rotate_ccw=0):
    with Image.open(src_path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        if crop_box:
            im = im.crop(crop_box)
        if rotate_ccw:
            im = im.rotate(rotate_ccw, expand=True)
        w, h = im.size

        out_path = os.path.join(OUT_DIR, f"{dest_slug}.jpg")
        im.save(out_path, "JPEG", quality=92, optimize=True)

        thumb = im.copy()
        thumb.thumbnail((720, 720), Image.Resampling.LANCZOS)
        thumb_path = os.path.join(THUMB_DIR, f"{dest_slug}.jpg")
        thumb.save(thumb_path, "JPEG", quality=86, optimize=True)

        pal = extract_palette(im, 4)
    return w, h, pal


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    os.makedirs(THUMB_DIR, exist_ok=True)

    for folder in (OUT_DIR, THUMB_DIR):
        for fn in os.listdir(folder):
            fp = os.path.join(folder, fn)
            if os.path.isfile(fp):
                os.remove(fp)

    alt_map = {}
    for alt_fn, alt_slug in ALTERNATE_SOURCES.items():
        p = os.path.join(SOURCE_DIR, alt_fn)
        if os.path.isfile(p):
            w, h, _ = process_image(p, alt_slug)
            alt_map[alt_fn] = {"src": f"/artwork/{alt_slug}.jpg", "width": w, "height": h}

    seen_md5 = {}
    manifest = []
    extra_idx = len(CURATED) + 1

    for fn in sorted(os.listdir(SOURCE_DIR)):
        if not fn.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
            continue
        if fn in ALTERNATE_SOURCES:
            continue
        p = os.path.join(SOURCE_DIR, fn)
        md5 = hashlib.md5(open(p, "rb").read()).hexdigest()
        if md5 in seen_md5:
            print(f"SKIP EXACT DUPLICATE: {fn} == {seen_md5[md5]}")
            continue
        seen_md5[md5] = fn

        if fn in CURATED:
            meta = CURATED[fn]
            w, h, pal = process_image(
                p,
                meta["slug"],
                crop_box=meta.get("cropPhoneChrome"),
                rotate_ccw=meta.get("rotateCCW", 0),
            )
            entry = {
                "id": meta["slug"],
                "number": f"{meta['num']:02d}",
                "label": f"Work {meta['num']:02d}",
                "sourceFile": fn,
                "src": f"/artwork/{meta['slug']}.jpg",
                "thumbSrc": f"/artwork/thumbs/{meta['slug']}.jpg",
                "alt": meta["alt"],
                "room": meta["room"],
                "frame": meta["frame"],
                "mediumNote": meta["mediumNote"],
                "width": w,
                "height": h,
                "aspectRatio": round(w / h, 4),
                "orientation": (
                    "Landscape" if w > h * 1.08 else ("Portrait" if h > w * 1.08 else "Near-square")
                ),
                "palette": pal,
                "wallPos": meta["wallPos"],
            }
            if "alternateSource" in meta and meta["alternateSource"] in alt_map:
                entry["alternateState"] = {
                    "label": "Earlier unlettered state",
                    "src": alt_map[meta["alternateSource"]]["src"],
                    "width": alt_map[meta["alternateSource"]]["width"],
                    "height": alt_map[meta["alternateSource"]]["height"],
                }
            manifest.append(entry)
        else:
            slug = f"work-{extra_idx:02d}-added"
            w, h, pal = process_image(p, slug)
            manifest.append(
                {
                    "id": slug,
                    "number": f"{extra_idx:02d}",
                    "label": f"Work {extra_idx:02d}",
                    "sourceFile": fn,
                    "src": f"/artwork/{slug}.jpg",
                    "thumbSrc": f"/artwork/thumbs/{slug}.jpg",
                    "alt": f"Original artwork from collection ({fn})",
                    "room": "studies",
                    "frame": "walnut",
                    "mediumNote": "Original artwork",
                    "width": w,
                    "height": h,
                    "aspectRatio": round(w / h, 4),
                    "orientation": (
                        "Landscape"
                        if w > h * 1.08
                        else ("Portrait" if h > w * 1.08 else "Near-square")
                    ),
                    "palette": pal,
                }
            )
            extra_idx += 1

    manifest.sort(key=lambda item: int(item["number"]))
    os.makedirs(os.path.dirname(MANIFEST_PATH), exist_ok=True)
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)

    print(f"Synced {len(manifest)} distinct artworks to {OUT_DIR} and {MANIFEST_PATH}")


if __name__ == "__main__":
    main()
