import "server-only";
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { imageSize } from "image-size";
import { BASE_GALLERY, CATEGORIES, type GalleryShot } from "@/components/site/data";

const EXT = /\.(jpe?g|png|webp|avif)$/i;
const VID = /\.(mp4|webm|mov|m4v)$/i;

/** Video size via ffprobe when it exists, else a phone-portrait 9:16 guess. */
function videoSize(file: string): { w: number; h: number } {
  try {
    const out = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height:stream_side_data=rotation", "-of", "json", file], { timeout: 5000 }).toString();
    const st = JSON.parse(out).streams?.[0];
    let { width: w, height: h } = st ?? {};
    const rot = Math.abs(Number(st?.side_data_list?.[0]?.rotation ?? 0));
    if (rot === 90 || rot === 270) [w, h] = [h, w];
    if (w && h) return { w, h };
  } catch {
    /* no ffprobe: use the default */
  }
  return { w: 720, h: 1280 };
}

/**
 * Photos we already have, plus anything dropped into public/gallery/<slug>/.
 * Size is read from each file so the masonry keeps its real proportions.
 */
export function getGallery(): GalleryShot[] {
  const found: GalleryShot[] = [];
  for (const c of CATEGORIES) {
    const dir = path.join(process.cwd(), "public", "gallery", c.slug);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir).filter((n) => EXT.test(n) || VID.test(n)).sort()) {
      if (VID.test(f)) {
        const { w, h } = videoSize(path.join(dir, f));
        found.push({ src: `/gallery/${c.slug}/${f}`, w, h, alt: `${c.label} decoration video by Shirdi Sai Events`, cat: c.slug, video: true });
        continue;
      }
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
