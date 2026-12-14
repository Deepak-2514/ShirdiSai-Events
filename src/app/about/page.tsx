import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import WhyChoose from "@/components/site/WhyChoose";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import { LinkButton } from "@/components/site/ui";
import { SERVICES } from "@/components/site/data";

export const metadata: Metadata = {
  title: "About | Shirdi Sai Events",
  description: "Shirdi Sai Events styles birthdays, haldi, naming ceremonies, anniversaries and more from Vijayanagara, Karnataka.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid gap-8 pt-14 pb-10 lg:grid-cols-12 lg:items-end lg:gap-14">
          <h1 className="text-[clamp(3rem,8vw,7rem)] leading-[0.92] lg:col-span-7">About us</h1>
          <div className="lg:col-span-5">
            <p className="text-lg text-mute">
              Shirdi Sai Events is a decor, styling and event management studio in Vijayanagara, Karnataka. We make the stage, the entrance and the little details feel like the family&apos;s own.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <LinkButton href="#contact" look="saffron">Book a date</LinkButton>
              <LinkButton href="/gallery" look="outline">See our work</LinkButton>
            </div>
          </div>
        </div>
      </section>

      <WhyChoose />

      <section aria-labelledby="do" className="mx-auto mt-20 max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        <h2 id="do" data-reveal className="mb-6 text-[clamp(2.2rem,4.4vw,3.75rem)]">What we do</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SERVICES.map((s) => (
            <li key={s.title} data-reveal className="rounded-bento bg-sage-l p-6 sm:p-7">
              <h3 className="text-[clamp(1.3rem,1.8vw,1.6rem)]">{s.title}</h3>
              <p className="mt-3 text-mute">{s.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <Testimonials />
      <Contact />
    </SiteShell>
  );
}
