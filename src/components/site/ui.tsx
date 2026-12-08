import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Shot } from "./data";

/* One button system: ink or saffron fill, or outline. Square-ish corners, no pills. */
const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-6 py-3 text-[15px] font-bold whitespace-nowrap transition duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97]";
const btnLook = {
  saffron: "bg-saffron text-[#1f1307] hover:bg-saffron-d hover:text-white",
  dark: "bg-ink text-white hover:bg-sage-d",
  outline: "text-ink ring-[1.5px] ring-inset ring-ink hover:bg-ink hover:text-white",
} as const;

export function LinkButton({
  href, look = "dark", children, className = "", external,
}: { href: string; look?: keyof typeof btnLook; children: ReactNode; className?: string; external?: boolean }) {
  const cls = `${btnBase} ${btnLook[look]} ${className}`;
  if (external || href.startsWith("mailto:") || href.startsWith("tel:"))
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  return <Link href={href} className={cls}>{children}</Link>;
}

export function SubmitButton({ children }: { children: ReactNode }) {
  return <button type="submit" className={`${btnBase} ${btnLook.dark} cursor-pointer`}>{children}</button>;
}

/** Section heading: a noun, set big, with at most one plain sentence beside it. */
export function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="flex flex-col gap-3 pt-20 pb-8 md:flex-row md:items-end md:justify-between md:gap-12">
      <h2 data-reveal className="text-[clamp(2.2rem,4.8vw,4rem)] text-balance">{title}</h2>
      {text && <p data-reveal className="max-w-[42ch] text-mute">{text}</p>}
    </div>
  );
}

/** Photo in a fixed frame. Hover zooms 1.03 inside the frame. */
export function Photo({ shot, sizes, priority = false, position = "center" }: { shot: Shot; sizes: string; priority?: boolean; position?: string }) {
  return (
    <div className="group/photo absolute inset-0 overflow-hidden">
      <Image
        src={shot.src} alt={shot.alt} fill sizes={sizes} priority={priority}
        style={{ objectPosition: position }}
        className="object-cover transition-transform duration-700 ease-out group-hover/photo:scale-[1.03]"
      />
    </div>
  );
}

/** Splits a headline into masked words for the load-in animation. */
export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
          <span data-word className="inline-block">{w}{" "}</span>
        </span>
      ))}
    </>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-3 font-display text-lg font-bold tracking-tight whitespace-nowrap sm:text-xl ${light ? "text-white" : "text-ink"}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8 shrink-0" aria-hidden="true">
        <rect x="2" y="9" width="22" height="22" rx="4" fill="#cfd2c6" />
        <path d="M38 6v28L18 20z" fill="#cfd2c6" opacity=".9" />
        <path d="M18 20l6-3.4v6.8z" fill="#A3B18A" />
      </svg>
      Shirdi Sai Events
    </span>
  );
}

export function InstagramIcon({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
