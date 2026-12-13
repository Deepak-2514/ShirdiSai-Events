"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { CATEGORIES, REEL, type GalleryShot } from "./data";

/**
 * Gallery wall: photographs at their own proportions in balanced columns, the
 * studio's walkthrough video among them, and a full-screen viewer (click, arrow
 * keys, Esc). No captions under pictures.
 */
/** Column count for the current width: 2 (phone), 3 (md), 4 (2xl). Server renders 3. */
function useColumnCount() {
  return useSyncExternalStore(
    (cb) => {
      window.addEventListener("resize", cb);
      return () => window.removeEventListener("resize", cb);
    },
    () => (window.innerWidth >= 1536 ? 4 : window.innerWidth >= 768 ? 3 : 2),
    () => 3,
  );
}

export default function GalleryView({ shots }: { shots: GalleryShot[] }) {
  const params = useSearchParams();
  const cat = CATEGORIES.find((c) => c.slug === params.get("cat"))?.slug ?? "all";
  const items = cat === "all" ? shots : shots.filter((s) => s.cat === cat);
  const GALLERY = items.filter((s) => !s.video); // photos only: these open in the viewer
  const wall = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const viewer = useRef<HTMLDivElement>(null);
  const last = useRef<HTMLElement | null>(null);
  const count = GALLERY.length;

  // Arriving from the nav dropdown: bring the photos into view
  useEffect(() => {
    if (cat !== "all") requestAnimationFrame(() => wall.current?.scrollIntoView({ block: "start" }));
  }, [cat]);

  const close = useCallback(() => {
    setOpen(null);
    last.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    if (open === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  // Open animation, once per opening
  useEffect(() => {
    if (open === null || !viewer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(viewer.current, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
    gsap.fromTo("[data-viewer-img]", { scale: 0.96, y: 12 }, { scale: 1, y: 0, duration: 0.5, ease: "power3.out" });
  }, [open === null]); // eslint-disable-line react-hooks/exhaustive-deps

  const btn =
    "grid h-12 w-12 cursor-pointer place-items-center rounded-lg bg-white/10 text-white transition duration-200 hover:bg-white/20 active:scale-95";

  // Masonry: each tile goes into the currently shortest column, so columns end level
  // and reading order stays left to right.
  const colCount = useColumnCount();
  const tiles: { ratio: number; node: React.ReactNode }[] = [];
  if (cat === "all" || cat === "birthday")
    tiles.push({
      ratio: 848 / 480,
      node: (
        <div key="reel" className="overflow-hidden rounded-bento bg-ink">
          <video src={REEL.src} poster={REEL.poster} controls playsInline preload="none" className="block aspect-[480/848] w-full object-cover" aria-label="Walkthrough of a finished setup" />
        </div>
      ),
    });
  for (const s of items) {
    if (s.video) {
      tiles.push({
        ratio: s.h / s.w,
        node: (
          <div key={s.src} className="overflow-hidden rounded-bento bg-ink">
            <video src={`${s.src}#t=0.1`} controls playsInline preload="metadata" aria-label={s.alt} className="block h-auto w-full" style={{ aspectRatio: `${s.w} / ${s.h}` }} />
          </div>
        ),
      });
      continue;
    }
    const i = GALLERY.indexOf(s);
    tiles.push({
      ratio: s.h / s.w,
      node: (
        <button
          key={s.src}
          type="button"
          aria-label={`View photo ${i + 1} of ${count}: ${s.alt}`}
          onClick={(e) => { last.current = e.currentTarget; setOpen(i); }}
          className="group/tile block w-full cursor-zoom-in overflow-hidden rounded-bento bg-sage-l transition duration-200 hover:-translate-y-0.5"
        >
          <Image
            src={s.src} alt="" width={s.w} height={s.h}
            sizes="(min-width:1536px) 25vw, (min-width:768px) 33vw, 50vw"
            className="h-auto w-full transition-transform duration-700 ease-out group-hover/tile:scale-[1.03]"
          />
        </button>
      ),
    });
  }
  const columns: typeof tiles[] = Array.from({ length: colCount }, () => []);
  const heights = new Array(colCount).fill(0);
  for (const t of tiles) {
    const c = heights.indexOf(Math.min(...heights));
    columns[c].push(t);
    heights[c] += t.ratio;
  }

  return (
    <>
      <div ref={wall} className="flex flex-col gap-4 pb-6 ">
        <nav aria-label="Filter photos" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {[{ slug: "all", label: "All" }, ...CATEGORIES].map((c) => {
            const on = c.slug === cat;
            return (
              <Link
                key={c.slug}
                href={c.slug === "all" ? "/gallery" : `/gallery?cat=${c.slug}`}
                scroll={false}
                aria-current={on ? "true" : undefined}
                className={`shrink-0 rounded-lg px-4 py-2.5 text-sm font-medium transition duration-200 active:scale-95 ${
                  on ? "bg-ink text-white" : "bg-white text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-sage-l"
                }`}
              >
                {c.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {items.length === 0 && (
        <p className="rounded-bento bg-sage-l px-6 py-16 text-center text-mute">
          New photos for this event are on the way. Have a look at <Link href="/gallery" className="font-medium text-ink underline">everything we have</Link> meanwhile.
        </p>
      )}

      <div className="flex gap-[5px] md:gap-3.5">
        {columns.map((col, ci) => (
          <div key={ci} className="flex min-w-0 flex-1 flex-col gap-[5px] md:gap-3.5">
            {col.map((t) => t.node)}
          </div>
        ))}
      </div>

      {open !== null && GALLERY[open] && (
        <div ref={viewer} role="dialog" aria-modal="true" aria-label="Photo viewer"
          className="fixed inset-0 z-[70] flex flex-col bg-[#11140d]/96 p-4 sm:p-6" onClick={close}>
          <div className="flex items-center justify-between text-white" onClick={(e) => e.stopPropagation()}>
            <span className="text-sm font-medium tabular-nums">{open + 1} / {count}</span>
            <button type="button" aria-label="Close viewer" onClick={close} className={btn} autoFocus><X size={22} /></button>
          </div>
          <div className="relative my-4 min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image data-viewer-img key={GALLERY[open].src} src={GALLERY[open].src} alt={GALLERY[open].alt} fill sizes="100vw" priority className="object-contain" />
          </div>
          <div className="flex justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className={btn}><ChevronLeft size={24} /></button>
            <button type="button" aria-label="Next photo" onClick={() => step(1)} className={btn}><ChevronRight size={24} /></button>
          </div>
        </div>
      )}
    </>
  );
}
