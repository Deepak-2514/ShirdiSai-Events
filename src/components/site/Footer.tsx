import Link from "next/link";
import { InstagramIcon, Logo } from "./ui";
import { NAV, SITE } from "./data";

// Icons shown beside the footer logo, left to right. Up to three fit on a phone.
const SOCIALS = [
  { label: "Follow Shirdi Sai Events on Instagram", href: SITE.instagram, icon: <InstagramIcon /> },
];

export default function Footer() {
  return (
    <footer className="mt-20 rounded-t-bento bg-ink pt-14 pb-7 text-[#d9dccf]">
      <div className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-3.5 flex items-start justify-between gap-3 lg:justify-start lg:gap-5">
              <Link href="/#home" className="inline-block">
                <Logo light />
              </Link>
              {/* Social icons sit beside the logo. Add another entry to SOCIALS and it joins the row. */}
              <ul className="flex flex-wrap justify-end gap-2">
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
            <p className="max-w-[34ch] text-sm">{SITE.blurb}</p>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold tracking-[0.18em] text-sage uppercase">Quick links</h4>
            <ul className="space-y-2 text-sm">
              {NAV.map((l) => (
                <li key={l.href}>
                  <Link className="ul-draw" href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-xs font-bold tracking-[0.18em] text-sage uppercase">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li><a className="ul-draw" href={`tel:${SITE.phoneRaw}`}>{SITE.phone}</a></li>
              <li><a className="ul-draw break-all" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>{SITE.location}</li>
            </ul>
          </div>
        </div>
        <p className="mt-11 border-t border-[#343b29] pt-5 text-[13px] text-[#8e9582]">
          © {new Date().getFullYear()} {SITE.name}.
        </p>
      </div>
    </footer>
  );
}
