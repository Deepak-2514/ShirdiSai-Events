import Image from "next/image";
import { getReviews } from "@/lib/reviews";
import { getHomeShots } from "@/lib/homeImages";
import ReviewSlider from "./ReviewSlider";
import { SITE } from "./data";

const GOOGLE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Shirdi Sai Events " + SITE.location)}`;

/** Rows of gold five-star ratings, slightly tilted: the default ground, drawn, not a stock photo. */
function StarField() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full">
      <defs>
        <pattern id="stars" width="260" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} transform={`translate(${14 + k * 34} 14) scale(1.3)`} fill="#d9a441" fillOpacity={k < 4 ? 0.34 : 0.14}
              d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <path key={k} transform={`translate(${130 + 14 + k * 34} 69) scale(1.3)`} fill="#d9a441" fillOpacity={k < 3 ? 0.24 : 0.1}
              d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15.1 4.7 18l1.1-6L1.4 7.8l6-.8z" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="#1f2419" />
      <rect width="100%" height="100%" fill="url(#stars)" />
    </svg>
  );
}

/**
 * Google reviews on a dark ground: a photo you drop into public/home/reviews-bg/,
 * or a drawn gold star pattern if the folder is empty. Reviews come from lib/reviews.ts
 * (refreshed hourly).
 */
export default async function Testimonials() {
  const { reviews, rating, total } = await getReviews();
  const [bg] = getHomeShots("reviews-bg", 1);

  return (
    <section aria-labelledby="clients" className="mx-auto mt-20 max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
      <div className="relative isolate overflow-hidden rounded-bento text-white">
        {bg ? <Image src={bg.src} alt="" fill sizes="100vw" className="-z-20 object-cover" /> : <StarField />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/85 via-ink/75 to-ink/90" />

        <div className="px-4 py-16 sm:px-10 md:py-24">
          <header data-reveal className="mx-auto mb-12 max-w-[900px] text-center md:mb-16">
            <h2 id="clients" className="text-[clamp(2.4rem,5.5vw,4.75rem)] text-balance">What our clients say</h2>
            <span aria-hidden="true" className="mx-auto mt-6 block h-3 w-3 bg-[#d9a441]" />
            <p className="mt-6 text-white/80">
              {rating && total ? `${rating.toFixed(1)} out of 5 from ${total} Google reviews. ` : ""}
              <a className="ul-draw font-medium text-white" href={GOOGLE} target="_blank" rel="noopener noreferrer">Read them on Google</a>
            </p>
          </header>
          <div data-reveal>
            <ReviewSlider reviews={reviews} />
          </div>
        </div>
      </div>
    </section>
  );
}
