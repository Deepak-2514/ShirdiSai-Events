import { getReviews } from "@/lib/reviews";
import Balloons from "./Balloons";
import { SITE } from "./data";

const GOOGLE = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Shirdi Sai Events " + SITE.location)}`;

/** Google reviews on a balloon ground. Fetched on the server and refreshed hourly (see lib/reviews.ts). */
export default async function Testimonials() {
  const { reviews, rating, total } = await getReviews();
  const one = reviews.length === 1;
  return (
    <section aria-labelledby="clients" className="mx-auto mt-20 max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
      <div className="relative overflow-hidden rounded-bento bg-sage-l px-5 pt-44 pb-16 sm:px-10 sm:pt-20 md:py-24">
        <Balloons />

        <header data-reveal className="relative mx-auto mb-12 max-w-[900px] px-8 text-center sm:px-24 lg:px-0 md:mb-16">
          <h2 id="clients" className="text-[clamp(2.4rem,5.5vw,4.75rem)] text-balance">What our clients say</h2>
          <p className="mt-4 text-mute">
            {rating && total ? `${rating.toFixed(1)} out of 5 from ${total} Google reviews. ` : ""}
            <a className="ul-draw font-medium text-ink" href={GOOGLE} target="_blank" rel="noopener noreferrer">Read them on Google</a>
          </p>
        </header>

        <div className="relative mx-auto flex max-w-[1200px] flex-wrap justify-center gap-4">
          {reviews.map((r, i) => (
            <figure
              key={r.who + i}
              data-reveal
              className={`flex flex-col justify-between gap-8 rounded-bento bg-white p-6 transition duration-200 hover:-translate-y-0.5 sm:p-8 ${
                one ? "w-full max-w-[760px]" : "w-full md:w-[calc(50%-0.5rem)] xl:w-[calc(33.333%-0.7rem)]"
              }`}
            >
              <blockquote className={`text-pretty ${one ? "font-display text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.2] font-semibold tracking-tight" : "text-[17px] leading-relaxed"}`}>
                “{r.quote}”
              </blockquote>
              <figcaption className="text-sm text-mute">
                <span className="font-medium text-ink">{r.who}</span>{r.when ? `, ${r.when}` : ""}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
