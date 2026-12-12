import Image from "next/image";
import { LinkButton, Photo, Words } from "./ui";
import { SITE } from "./data";
import { getHomeShots } from "@/lib/homeImages";

export default function Hero() {
  // public/home/hero/: 01 = large, 02 and 03 = the two below. No files, no pictures.
  const shots = getHomeShots("hero", 3);
  const [big, ...small] = shots;
  return (
    <section id="home" className="mx-auto max-w-[2000px] px-4 pt-3 sm:px-6 lg:px-8 2xl:px-12">
      <div className="grid gap-3.5 lg:h-[max(640px,calc(100svh-6.75rem))] lg:grid-cols-12">
        <div className={`flex flex-col justify-between gap-12 rounded-bento bg-sage-l p-6 sm:p-10 lg:p-12 ${big ? "lg:col-span-6 2xl:col-span-5" : "lg:col-span-12"}`}>
          <h1 className="text-[clamp(2.6rem,11vw,4.5rem)] text-balance md:text-[clamp(3.4rem,8vw,6rem)] lg:text-[clamp(2.8rem,4.6vw,6.5rem)]">
            <Words text="Decor, styling and event management in Vijayanagara." />
          </h1>
          <div>
            <p data-hero className="max-w-[44ch] text-base text-mute sm:text-lg">{SITE.blurb}</p>
            <div data-hero className="mt-7 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/#contact" look="saffron">Request a quote</LinkButton>
              <LinkButton href="/gallery" look="outline">See our work</LinkButton>
            </div>
            <p data-hero className="mt-6 text-sm text-mute">
              {SITE.location} · <a className="ul-draw font-semibold text-ink" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
            </p>
          </div>
        </div>

        {big && (
          <div data-hero className={`grid min-h-[420px] gap-3.5 lg:col-span-6 2xl:col-span-7 ${small.length ? "grid-rows-[3fr_2fr]" : ""}`}>
            <div className="relative min-h-[220px] overflow-hidden rounded-bento">
              <div className="group/photo absolute inset-0 overflow-hidden">
                <Image src={big.src} alt={big.alt} fill priority sizes="(min-width:1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover/photo:scale-[1.03]" />
              </div>
            </div>
            {small.length > 0 && (
              <div className={`grid gap-3.5 ${small.length > 1 ? "grid-cols-2" : ""}`}>
                {small.map((p) => (
                  <div key={p.src} className="relative min-h-[160px] overflow-hidden rounded-bento">
                    <Photo shot={p} sizes="(min-width:1024px) 25vw, 50vw" />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
