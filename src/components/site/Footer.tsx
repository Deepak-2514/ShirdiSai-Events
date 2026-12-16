import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { InstagramIcon, Logo } from "./ui";
import { CATEGORIES, NAV, SITE } from "./data";

// Icons shown under the contact line, left to right. Add an entry and it joins the row.
const SOCIALS = [
  { label: "Follow Shirdi Sai Events on Instagram", href: SITE.instagram, icon: <InstagramIcon /> },
];

/** Centred footer, top to bottom: logo, what we do, links, contact, socials, copyright. */
export default function Footer() {
  const occasions = CATEGORIES.map((c) => c.label.toLowerCase()).join(", ");
  return (
    <footer className="mt-24 rounded-t-bento bg-ink px-4 pt-14 pb-8 text-center text-[#d9dccf] sm:px-6 lg:mt-28 lg:px-8">
      <div className="mx-auto flex max-w-[860px] flex-col items-center">
        <Link href="/#home" className="inline-block">
          <Logo light />
        </Link>

        <p className="mt-7 max-w-[60ch] text-[15px] leading-relaxed text-balance sm:text-base">
          {SITE.name} is a decor, styling and event management studio in {SITE.location}. We style {occasions}.
        </p>

        <nav aria-label="Footer" className="mt-9">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[15px] font-semibold text-white sm:text-base">
            {NAV.map((l) => (
              <li key={l.href}>
                <Link className="ul-draw" href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="mt-9 flex flex-wrap justify-center gap-x-7 gap-y-3 text-[15px]">
          <li className="flex items-center gap-2">
            <Phone size={16} aria-hidden="true" className="text-sage" />
            <a className="ul-draw" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a>
          </li>
          <li className="flex items-center gap-2">
            <Mail size={16} aria-hidden="true" className="text-sage" />
            <a className="ul-draw" href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </li>
          <li className="flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" className="text-sage" />
            <span>{SITE.location}</span>
          </li>
        </ul>

        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {SOCIALS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-11 w-11 place-items-center rounded-full bg-[#2c3322] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-saffron active:scale-95"
              >
                {s.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mx-auto mt-10 max-w-[1200px] border-t border-[#343b29] pt-5 text-sm text-[#8e9582]">
        © {new Date().getFullYear()} {SITE.name}.
      </p>
    </footer>
  );
}
