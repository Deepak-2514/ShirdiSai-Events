import "server-only";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import { BASE_GALLERY, CATEGORIES, type GalleryShot } from "@/components/site/data";

const EXT = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Photos we already have, plus anything dropped into public/gallery/<slug>/.
 * Size is read from each file so the masonry keeps its real proportions.
 */
export function getGallery(): GalleryShot[] {
  const found: GalleryShot[] = [];
  for (const c of CATEGORIES) {
    const dir = path.join(process.cwd(), "public", "gallery", c.slug);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((n) => EXT.test(n)).sort()) {
      try {
        const { width, height } = imageSize(fs.readFileSync(path.join(dir, f)));
        if (!width || !height) continue;
        found.push({ src: `/gallery/${c.slug}/${f}`, w: width, h: height, alt: `${c.label} decoration by Shirdi Sai Events`, cat: c.slug });
      } catch {
        /* unreadable file: skip it */
      }
    }
  }
  return [...found, ...BASE_GALLERY];
}
