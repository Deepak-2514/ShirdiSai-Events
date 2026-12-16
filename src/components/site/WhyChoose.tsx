import { getReviews } from "@/lib/reviews";
import { CATEGORIES, SERVICES } from "./data";

// Plain facts about the studio, taken from this site. Replace or add real numbers
// (years in business, events done) once you have them.
const POINTS = [
  { lead: "Many occasions.", text: "Birthdays, haldi, naming ceremonies, anniversaries, baby showers, house warming and stage decoration." },
  { lead: "Made to your theme.", text: "Backdrops, props, neon signs and photo zones built around your idea, not a copied template." },
  { lead: "One team, start to finish.", text: "We plan, set up and clear away, so you are not managing vendors on the day." },
];

const CARDS = [
  {
    title: "Styled for the occasion",
    text: "Each occasion gets its own look, colours and props. A haldi is not a baby shower, and the decor should not pretend it is.",
  },
  {
    title: "Built to your theme",
    text: "Share a Pinterest board or a few reference photos. We turn it into backdrops, props and lighting, and send a tailored quote before anything is made.",
  },
  {
    title: "Handled start to finish",
    text: "Our crew sets up, checks every detail and takes it all down afterwards, so the day runs without you managing it.",
  },
];

export default async function WhyChoose() {
  const { rating, total } = await getReviews();
  const STATS = [
    { n: String(CATEGORIES.length), label: "Occasions", sub: "naming ceremonies to stage decor" },
    { n: String(SERVICES.length), label: "Services", sub: "booked together or one at a time" },
    { n: rating ? rating.toFixed(1) : "5.0", label: "Google rating", sub: `${total ?? 10} client reviews` },
    { n: "1–2", label: "Days to reply", sub: "business days, with options" },
  ];

  return (
    <section aria-labelledby="why" className="mx-auto mt-24 max-w-[2000px] lg:mt-28 px-4 sm:px-6 lg:px-8 2xl:px-12">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        <div data-reveal className="rounded-bento bg-white p-6 sm:p-10 lg:col-span-7">
          <h2 id="why" className="text-[clamp(2.2rem,4.4vw,3.75rem)]">Why choose us</h2>
          <p className="mt-5 max-w-[60ch] text-lg text-mute">
            We style celebrations from Vijayanagara across Karnataka. Every setup is drawn up for the family and the occasion, built by our own team and delivered ready to use.
          </p>
          <ul className="mt-8 space-y-5">
            {POINTS.map((p) => (
              <li key={p.lead} className="border-t border-line pt-5">
                <span className="font-bold">{p.lead}</span> <span className="text-mute">{p.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-6">
          {STATS.map((s) => (
            <div key={s.label} data-reveal className="flex flex-col justify-between rounded-bento bg-sage-l p-5 sm:p-7">
              <span className="font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-none font-bold text-sage-d">{s.n}</span>
              <span className="mt-8 block">
                <span className="block font-bold">{s.label}</span>
                <span className="mt-1 block text-[15px] text-mute">{s.sub}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 hidden gap-4 md:grid md:grid-cols-3 lg:mt-6 lg:gap-6">
        {CARDS.map((c) => (
          <article key={c.title} data-reveal className="rounded-bento bg-white p-6 transition duration-200 hover:-translate-y-0.5 sm:p-8">
            <h3 className="text-[clamp(1.4rem,2vw,1.75rem)]">{c.title}</h3>
            <p className="mt-3 text-[17px] text-mute">{c.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
