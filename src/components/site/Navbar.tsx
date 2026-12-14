"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { LinkButton, Logo, InstagramIcon } from "./ui";
import { ChevronDown } from "lucide-react";
import { CATEGORIES, NAV, SITE } from "./data";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dd, setDd] = useState(false);
  // On the gallery page the booking form is on the same page, so stay here
  const onGallery = usePathname() === "/gallery";
  const book = onGallery ? "#contact" : "/#contact";
  const to = (h: string) => (h === "/#contact" ? book : h);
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
      <header className="sticky top-0 z-50 bg-gradient-to-b from-canvas from-70% to-transparent py-3">
        <div
          data-progress
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-saffron"
        />
        <div className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
          {/* Three zones: links left, logo centred, actions right. On phones: Instagram, logo, menu. */}
          <div
            className={`grid grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-2xl bg-white px-3 py-2 transition-shadow duration-300 sm:px-5 lg:px-7 ${
              scrolled ? "shadow-[0_12px_32px_-16px_rgba(31,36,25,0.4)]" : "shadow-[0_1px_0_var(--color-line)]"
            }`}
          >
            {/* Left */}
            <div className="flex items-center justify-self-start">
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Shirdi Sai Events on Instagram"
                className="grid h-11 w-11 place-items-center rounded-full bg-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-sage-l lg:hidden"
              >
                <InstagramIcon />
              </a>
              <nav aria-label="Main" className="hidden items-center gap-1 text-[15px] font-medium lg:flex">
                {NAV.filter((l) => l.label !== "Contact").map((l) =>
                  l.children ? (
                    <div
                      key={l.href}
                      className="relative"
                      onMouseEnter={() => setDd(true)}
                      onMouseLeave={() => setDd(false)}
                      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setDd(false)}
                      onKeyDown={(e) => e.key === "Escape" && setDd(false)}
                    >
                      <div className="flex items-center rounded-full transition-colors hover:bg-sage-l">
                        <Link href={l.href} className="rounded-full py-2.5 pr-1 pl-4">{l.label}</Link>
                        <button
                          type="button"
                          aria-label="Gallery categories"
                          aria-expanded={dd}
                          aria-controls="gallery-menu"
                          onClick={() => setDd((v) => !v)}
                          className="grid h-9 w-8 cursor-pointer place-items-center rounded-full"
                        >
                          <ChevronDown size={16} className={`transition-transform duration-200 ${dd ? "rotate-180" : ""}`} />
                        </button>
                      </div>
                      <div
                        id="gallery-menu"
                        className={`absolute top-full left-0 z-10 w-60 pt-2 transition duration-200 ${
                          dd ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                        }`}
                      >
                        <ul className="rounded-xl bg-white p-1.5 shadow-[0_18px_40px_-16px_rgba(31,36,25,0.4),inset_0_0_0_1px_var(--color-line)]">
                          {CATEGORIES.map((c) => (
                            <li key={c.slug}>
                              <Link href={`/gallery?cat=${c.slug}`} onClick={() => setDd(false)} className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-sage-l">
                                {c.label}
                              </Link>
                            </li>
                          ))}
                          <li className="mt-1 border-t border-line pt-1">
                            <Link href="/gallery" onClick={() => setDd(false)} className="block rounded-lg px-3.5 py-2.5 text-mute transition-colors hover:bg-sage-l hover:text-ink">
                              All photos
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <Link key={l.href} href={to(l.href)} className="rounded-full px-4 py-2.5 transition-colors hover:bg-sage-l">
                      {l.label}
                    </Link>
                  ),
                )}
              </nav>
            </div>

            {/* Centre: the logo, large, shrinking a little once the page scrolls */}
            <Link href="/#home" aria-label="Shirdi Sai Events home" onClick={() => setOpen(false)} className="justify-self-center">
              <Logo className={`transition-all duration-300 ${scrolled ? "h-12 lg:h-14" : "h-14 lg:h-[76px]"}`} />
            </Link>

            {/* Right */}
            <div className="flex items-center gap-2 justify-self-end">
              <Link href={book} className="hidden rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors hover:bg-sage-l lg:block">
                Contact
              </Link>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Shirdi Sai Events on Instagram"
                className="hidden h-11 w-11 place-items-center rounded-full bg-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-sage-l lg:grid"
              >
                <InstagramIcon />
              </a>
              <span className="hidden lg:block">
                <LinkButton href={book} look="saffron">Book Now</LinkButton>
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
        className={`fixed inset-0 z-40 flex flex-col bg-canvas px-6 pt-32 pb-8 transition-all duration-300 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center gap-1">
          {NAV.map((l) => (
            <div key={l.href} data-menu-item className="border-b border-line">
              <Link
                href={to(l.href)}
                onClick={() => setOpen(false)}
                className="block py-3.5 font-display text-4xl font-bold tracking-tight transition-colors hover:text-sage-d sm:text-5xl"
              >
                {l.label}
              </Link>
              {l.children && (
                <div className="flex flex-wrap gap-2 pb-4">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/gallery?cat=${c.slug}`}
                      onClick={() => setOpen(false)}
                      className="rounded-lg bg-white px-3.5 py-2 text-sm font-medium shadow-[inset_0_0_0_1px_var(--color-line)] active:scale-95"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <div data-menu-item className="flex flex-col gap-3 sm:flex-row">
          <LinkButton href={book} look="saffron" className="w-full sm:w-auto">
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
