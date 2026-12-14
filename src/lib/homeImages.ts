import "server-only";
import fs from "node:fs";
import path from "node:path";
import { imageSize } from "image-size";
import type { Shot } from "@/components/site/data";

const EXT = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Photos dropped into public/home/<folder>/, in filename order.
 * An empty folder returns [], and the section lays itself out without pictures.
 */
export function getHomeShots(folder: "hero" | "services" | "recent-work" | "reviews-bg", max: number): Shot[] {
  const dir = path.join(process.cwd(), "public", "home", folder);
  let own: Shot[] = [];
  if (fs.existsSync(dir)) {
    own = fs.readdirSync(dir).filter((n) => EXT.test(n)).sort().flatMap((f) => {
      try {
        const { width, height } = imageSize(fs.readFileSync(path.join(dir, f)));
        if (!width || !height) return [];
        return [{ src: `/home/${folder}/${f}`, w: width, h: height, alt: "Setup by Shirdi Sai Events" }];
      } catch {
        return [];
      }
    });
  }
  return own.slice(0, max);
}
