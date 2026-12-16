"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Review } from "./data";

const GOLD = "#d9a441";

function Stars({ n }: { n: number }) {
  return (
    <span className="flex justify-center gap-1" role="img" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-[18px] w-[18px]" aria-hidden="true" fill={i < n ? GOLD : "rgba(255,255,255,.25)"}>
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" />
        </svg>
      ))}
    </span>
  );
}

/** One review at a time on a frosted card. Swipe, use the arrows, or the dots. No auto-play. */
export default function ReviewSlider({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [i, setI] = useState(0);
  const many = reviews.length > 1;

  const go = (n: number) => {
    const t = track.current;
    if (!t) return;
    const next = (n + reviews.length) % reviews.length;
    t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
    setI(next);
  };
  const arrow =
    "grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-white/80 transition duration-200 hover:bg-white/10 hover:text-white active:scale-95";

  return (
    <div>
      <ul
        ref={track}
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r, k) => (
          <li key={r.who + k} className="w-full shrink-0 snap-center px-1" aria-label={`Review ${k + 1} of ${reviews.length}`}>
            {/* No card: the words sit straight on the background */}
            <figure className="mx-auto max-w-[760px] text-center">
              <Stars n={r.rating} />
              <blockquote className="mt-4 font-display text-[17px] leading-[1.5] font-semibold tracking-tight lg:text-xl text-pretty [text-shadow:0_2px_24px_rgba(0,0,0,.55)]">
                <span aria-hidden="true" style={{ color: GOLD }} className="mr-2 align-[-0.15em] text-[1.6em] leading-none font-bold">“</span>
                {r.quote}”
              </blockquote>
              <figcaption className="mt-4 text-[15px] text-white/80 [text-shadow:0_1px_12px_rgba(0,0,0,.6)]">
                <span className="font-semibold text-white">{r.who}</span>
                <span className="block text-sm">Google review{r.when ? `, ${r.when}` : ""}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {many && (
        <div className="mt-6 flex items-center justify-between">
          <button type="button" aria-label="Previous review" onClick={() => go(i - 1)} className={arrow}><ChevronLeft size={22} /></button>
          <div className="flex gap-2" aria-hidden="true">
            {reviews.map((_, k) => (
              <span key={k} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-7 bg-[#d9a441]" : "w-1.5 bg-white/35"}`} />
            ))}
          </div>
          <button type="button" aria-label="Next review" onClick={() => go(i + 1)} className={arrow}><ChevronRight size={22} /></button>
        </div>
      )}
    </div>
  );
}
