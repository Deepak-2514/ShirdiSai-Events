"use client";

import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * One place for every GSAP animation on the page. Sections stay plain markup and
 * opt in with data attributes:
 *   data-word      hero headline words, masked slide-up on load
 *   data-hero      first-screen items, staggered fade-up on load
 *   data-reveal    batch fade-up when scrolled into view
 *   data-parallax  image layer that drifts inside its frame
 *   data-progress  scroll progress bar in the nav
 * Everything is skipped under prefers-reduced-motion, so content is never hidden.
 */
export default function MotionRoot({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const all = <T extends Element>(sel: string) =>
        gsap.utils.toArray<T>(sel, el);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Hero entrance, once on load
        const words = all("[data-word]");
        const hero = all("[data-hero]");
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (words.length)
          tl.from(words, { yPercent: 115, duration: 1, stagger: 0.07 });
        if (hero.length)
          tl.from(
            hero,
            { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, clearProps: "transform,opacity" },
            words.length ? "-=0.75" : 0,
          );

        // Scroll reveals, batched so a row of cards lands as one wave
        const reveals = all("[data-reveal]");
        if (reveals.length) {
          gsap.set(reveals, { y: 40, opacity: 0 });
          ScrollTrigger.batch(reveals, {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.85,
                stagger: 0.09,
                ease: "power3.out",
                overwrite: true,
                clearProps: "transform,opacity", // hand control back to CSS hover
              }),
          });
        }

        // Image parallax inside its frame
        all<HTMLElement>("[data-parallax]").forEach((layer) => {
          gsap.fromTo(
            layer,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: layer.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        // Scroll progress bar
        const bar = el.querySelector("[data-progress]");
        if (bar)
          gsap.fromTo(
            bar,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
            },
          );
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
