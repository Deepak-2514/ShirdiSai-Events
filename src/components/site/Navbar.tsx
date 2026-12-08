"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LinkButton, Logo, InstagramIcon } from "./ui";
import { NAV, SITE } from "./data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Full-screen menu: lock scroll, Esc closes, links stagger in
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    if (open && panel.current) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce)
        gsap.fromTo(
          panel.current.querySelectorAll("[data-menu-item]"),
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.06, ease: "power3.out", delay: 0.05 },
        );
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-50 bg-gradient-to-b from-canvas from-70% to-transparent py-3.5">
        <div
          data-progress
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron"
        />
        <div className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
          <div
            className={`flex items-center justify-between rounded-full bg-white py-2 pr-2 pl-5 transition-shadow duration-300 sm:pl-6 ${
              scrolled ? "shadow-[0_10px_30px_-14px_rgba(31,36,25,0.35)]" : "shadow-[0_1px_0_var(--color-line)]"
            }`}
          >
            <Link href="/#home" aria-label="Shirdi Sai Events home" onClick={() => setOpen(false)}>
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 text-sm font-medium lg:flex">
              {NAV.map((l) => (
                <Link key={l.href} href={l.href} className="rounded-full px-4 py-2.5 transition-colors hover:bg-sage-l">
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Shirdi Sai Events on Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-sage-l"
              >
                <InstagramIcon />
              </a>
              <span className="hidden sm:block">
                <LinkButton href="/#contact" look="saffron">
                  Book Now
                </LinkButton>
              </span>
              <button
                type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                aria-controls="mobile-menu"
                onClick={() => setOpen((v) => !v)}
                className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-canvas transition-colors hover:bg-sage-l lg:hidden"
              >
                <span className="relative block h-3.5 w-5" aria-hidden="true">
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                  <span className={`absolute top-1.5 left-0 h-0.5 w-5 rounded bg-ink transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile and tablet menu */}
      <div
        id="mobile-menu"
        ref={panel}
        aria-hidden={!open}
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-canvas px-6 pt-28 pb-8 transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              data-menu-item
              onClick={() => setOpen(false)}
              className="border-b border-line py-4 font-display text-4xl font-bold tracking-tight transition-colors hover:text-sage-d sm:text-5xl"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div data-menu-item className="flex flex-col gap-3 sm:flex-row">
          <LinkButton href="/#contact" look="saffron" className="w-full sm:w-auto">
            Book Now
          </LinkButton>
          <LinkButton href={`tel:${SITE.phoneRaw}`} look="outline" className="w-full sm:w-auto">
            Call {SITE.phone}
          </LinkButton>
        </div>
      </div>
    </>
  );
}
