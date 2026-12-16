"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { LinkButton, SubmitButton } from "./ui";
import { FAQ, SITE } from "./data";

const field =
  "w-full rounded-lg border-[1.5px] border-transparent bg-white px-4 py-4 text-base outline-none transition-colors placeholder:text-mute/60 focus:border-sage-d";

export default function Contact() {
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  // No backend yet: the form opens the visitor's email app with the details filled in.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const phone = String(f.get("phone") ?? "").trim();
    const next: typeof errors = {};
    if (!name) next.name = "Enter your name.";
    if (phone.replace(/\D/g, "").length < 8) next.phone = "Enter a phone or WhatsApp number.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("");
      return;
    }
    const body = `Name: ${name}\nPhone: ${phone}\nEvent date: ${f.get("date") || "-"}\n\n${f.get("msg") || ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Quote request: " + name)}&body=${encodeURIComponent(body)}`;
    setStatus("Opening your email app. We reply in 1–2 business days.");
  }

  return (
    <section id="contact" className="mx-auto mt-24 max-w-[2000px] lg:mt-28 px-4 sm:px-6 lg:px-8 2xl:px-12">
      <div className="grid gap-3.5 lg:grid-cols-12">
        {/* FAQ */}
        <div data-reveal className="rounded-bento bg-white p-6 sm:p-10 lg:col-span-5 lg:self-start">
          <h2 className="mb-6 text-[clamp(2.1rem,4.4vw,3.5rem)]">Questions</h2>
          {FAQ.map((f) => (
            <details key={f.q} className="group mt-3 rounded-lg bg-canvas px-5 py-4.5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl leading-none text-sage-d transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-base text-mute">{f.a}</p>
            </details>
          ))}
        </div>

        {/* Contact */}
        <div data-reveal className="rounded-bento bg-sage-l p-6 sm:p-10 lg:col-span-7">
          <h2 className="text-[clamp(2rem,4vw,2.75rem)]">Book a date</h2>
          <p className="mt-3 mb-8 text-[17px] text-mute">Send the date, guest count, venue and budget. We reply with options within 1–2 business days.</p>
          <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-bold">
              Full name
              <input name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="e-name" />
              <span id="e-name" className="min-h-0 text-xs font-medium text-[#a3361b]">{errors.name}</span>
            </label>
            <label className="grid gap-2 text-sm font-bold">
              Phone or WhatsApp
              <input name="phone" type="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="e-phone" />
              <span id="e-phone" className="text-xs font-medium text-[#a3361b]">{errors.phone}</span>
            </label>
            <label className="grid gap-2 text-sm font-bold sm:col-span-2">
              Event date
              <input name="date" type="date" className={field} />
            </label>
            <label className="grid gap-2 text-sm font-bold sm:col-span-2">
              Message &amp; requirements
              <textarea name="msg" rows={4} className={field} />
            </label>
            <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
              <SubmitButton>Send request</SubmitButton>
              <LinkButton href={`mailto:${SITE.email}`} look="outline">Email us</LinkButton>
            </div>
            <p role="status" className="text-sm font-medium text-sage-d sm:col-span-2">{status}</p>
          </form>
          <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 text-[15px] font-medium text-sage-d">
            <li className="flex items-center gap-2"><Phone size={15} aria-hidden="true" /><a className="ul-draw" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
            <li className="flex items-center gap-2"><Mail size={15} aria-hidden="true" /><a className="ul-draw" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li className="flex items-center gap-2"><MapPin size={15} aria-hidden="true" /><a className="ul-draw" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.location)}`} target="_blank" rel="noopener noreferrer">{SITE.location}</a></li>
          </ul>
                  </div>
      </div>

      <div data-reveal className="mt-3.5 overflow-hidden rounded-bento bg-white">
        <iframe title="Shirdi Sai Events on the map" src={SITE.mapSrc} loading="lazy" className="block h-72 w-full border-0 sm:h-96" />
      </div>
    </section>
  );
}
