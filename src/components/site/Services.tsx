"use client";

import Image from "next/image";
import { useState } from "react";
import { LinkButton, SectionHead } from "./ui";
import { SERVICES, type Shot } from "./data";

/** Four services as a plain list. On desktop the photo beside it follows the row you point at. */
export default function Services({ shots }: { shots: Shot[] }) {
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
      <SectionHead title="What we do" text="Four services, booked together or one at a time." />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={shots.length ? "lg:col-span-7" : "lg:col-span-12"}>
          <ul className="border-t border-line">
            {SERVICES.map((s, i) => (
              <li key={s.title} data-reveal className="border-b border-line">
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="group py-8 outline-offset-[-2px] transition-[padding] duration-300 hover:pl-3 focus-visible:pl-3 sm:py-10"
                >
                  <h3 className={`text-[clamp(1.8rem,3.4vw,3rem)] transition-colors ${i === active ? "text-ink" : "text-ink lg:text-ink/55"} group-hover:text-ink`}>{s.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-mute">{s.desc}</p>
                  {shots[i] && <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-bento lg:hidden">
                    <Image src={shots[i].src} alt={shots[i].alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: "50% 40%" }} />
                  </div>}
                </div>
              </li>
            ))}
          </ul>
          <div className="pt-8"><LinkButton href="/#contact" look="saffron">Request a quote</LinkButton></div>
        </div>

        {shots.length > 0 && <div className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-bento bg-sage-l">
            <div className="relative h-full w-full">
              {SERVICES.map((s, i) => shots[i] && (
                <Image key={s.title} src={shots[i].src} alt={i === active ? shots[i].alt : ""} fill sizes="40vw"
                  className={`object-cover transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`} />
              ))}
            </div>
          </div>
        </div>}
      </div>
    </section>
  );
}
