import Link from "next/link";
import { LinkButton, Photo, SectionHead } from "./ui";
import { getHomeShots } from "@/lib/homeImages";

export default function Works() {
  // public/home/recent-work/: up to 8 photos, in filename order. No files, no section.
  const ROW = getHomeShots("recent-work", 8);
  if (ROW.length === 0) return null;
  return (
    <section id="work" className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
      <SectionHead title="Recent work" text="Setups from our own events. The full set is in the gallery." />
      <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
        {ROW.map((s, i) => (
          <Link key={s.src} href="/gallery" data-reveal aria-label={`Open gallery: ${s.alt}`}
            className={`relative block overflow-hidden rounded-bento transition duration-200 hover:-translate-y-0.5 ${i % 2 ? "aspect-[3/4] lg:mt-10" : "aspect-[3/4]"}`}>
            <Photo shot={s} sizes="(min-width:1024px) 25vw, 50vw" />
          </Link>
        ))}
      </div>
      <div className="pt-10">
        <LinkButton href="/gallery" look="dark">Open the gallery</LinkButton>
      </div>
    </section>
  );
}
