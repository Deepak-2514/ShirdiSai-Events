// All site content in one place. Edit here, the whole site updates.

export const SITE = {
  name: "Shirdi Sai Events",
  blurb: "Decor, styling and event management for weddings, birthdays and corporate events across Karnataka.",
  phone: "+91 63600 49821",
  phoneRaw: "+916360049821",
  // Placeholder carried over from the old site: replace with the real inbox.
  email: "hello@eventwibes.example",
  location: "Vijayanagara City, Karnataka",
  instagram: "https://www.instagram.com/hospet_shirdisaievents_/",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3848.8792564670985!2d76.3926668!3d15.274379100000015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb9d56b19ab3f55%3A0xfd05d842b480a4de!2sShiridi%20Sai%20Events!5e0!3m2!1sen!2sin!4v1780849619015!5m2!1sen!2sin",
};

export const NAV = [
  { href: "/#home", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Gallery", children: true },
  { href: "/#contact", label: "Contact" },
];

// Real work. Frames come from the studio's own walkthrough video and collage.
export type Shot = { src: string; w: number; h: number; alt: string };
const frame = (name: string, alt: string): Shot => ({ src: `/work/${name}.jpg`, w: 480, h: 848, alt });

export const SHOTS: Record<string, Shot> = {
  hall: frame("hall", "Hall set for a first birthday with a green arch, balloon garland and large ONE letters"),
  giraffe: frame("giraffe", "Jungle-theme backdrop with a painted giraffe, monkey figure and flower urn"),
  letters: frame("one-letters", "Tall ONE letters and gold cage stands in front of a green backdrop"),
  gold: frame("gold-stands", "Gold stands, an elephant figure and stacked trunks under a balloon arch"),
  trunks: frame("trunks", "Stacked gold trunks and rose arrangements beside the balloon garland"),
  arch: frame("balloon-arch", "Green, teal and gold balloon arch over the dessert table"),
  naira: { src: "/work/birthday-naira.jpg", w: 430, h: 570, alt: "Birthday stage with a sequin wall, balloon clusters and cake stands" },
  butterfly: { src: "/work/butterfly-arch.jpg", w: 345, h: 268, alt: "Butterfly cut-outs framing a pink balloon arch and neon sign" },
  haldi: { src: "/work/haldi-tray.jpg", w: 328, h: 284, alt: "Traditional figures and ceremony trays on a red cloth" },
};

export const COLLAGE = { src: "/drop-phone-collage.png", w: 1024, h: 576, alt: "Five of our setups: a birthday stage, a yellow mandap, a haldi tray, a butterfly backdrop and a flower gate" };
export const REEL = { src: "/VID-20251108-WA0024.mp4", poster: "/work/reel-poster.jpg" };

export const SERVICES = [
  { title: "Venue Styling", desc: "Draping, floral arrangements, stage decor and ambience styling.", shot: "hall" },
  { title: "Theme Concepts", desc: "Concepts for weddings, birthdays and other celebrations, planned from your Pinterest references.", shot: "giraffe" },
  { title: "Custom Props", desc: "Backdrops, neon signs, installations and photo zones, built to the theme.", shot: "letters" },
  { title: "Setup & Delivery", desc: "Setup crews, logistics and teardown, so the day runs without you managing it.", shot: "gold" },
];

// Gallery order: portrait frames and landscape crops mixed so the columns stay balanced.
// Gallery categories. Drop photos into public/gallery/<slug>/ and they appear
// automatically (see src/lib/gallery.ts). Aim for 15 to 20 per category.
export const CATEGORIES = [
  { slug: "naming-ceremony", label: "Naming ceremony" },
  { slug: "anniversary", label: "Anniversary" },
  { slug: "haldi", label: "Haldi" },
  { slug: "birthday", label: "Birthday" },
  { slug: "stage-decoration", label: "Stage decoration" },
] as const;
export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
export type GalleryShot = Shot & { cat: CategorySlug };

// Photos we already have, filed under their category
const own = (s: Shot, cat: CategorySlug): GalleryShot => ({ ...s, cat });
export const BASE_GALLERY: GalleryShot[] = [
  own(SHOTS.hall, "birthday"), own(SHOTS.naira, "birthday"), own(SHOTS.giraffe, "birthday"),
  own(SHOTS.butterfly, "stage-decoration"), own(SHOTS.letters, "birthday"),
  own(SHOTS.haldi, "haldi"), own(SHOTS.gold, "stage-decoration"),
  own(SHOTS.arch, "stage-decoration"), own(SHOTS.trunks, "birthday"),
];

export const FAQ = [
  { q: "Do you offer same-day setup?", a: "For small events we can sometimes accommodate same-day setup. Contact early to check availability." },
  { q: "Can I customize a package?", a: "Yes. All packages are modular and we provide tailored quotes." },
];

// Fallback shown when the Google Places API isn't configured (see src/lib/reviews.ts).
// Copied from the studio's Google Maps listing. Paste the full text of any review you add.
export type Review = { quote: string; who: string; rating: number; when?: string };
export const FALLBACK_REVIEWS: Review[] = [
  {
    quote:
      "Excellent event management service! The team did an outstanding job with beautiful decorations, creative ideas, proper planning and perfect coordination. Everything was well organised and completed on time. Their professionalism, dedication …",
    who: "Kalyan W",
    rating: 5,
  },
];
