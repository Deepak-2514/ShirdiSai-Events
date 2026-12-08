import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import GalleryView from "@/components/site/GalleryView";
import Contact from "@/components/site/Contact";
import { LinkButton } from "@/components/site/ui";

export const metadata: Metadata = {
  title: "Gallery | Shirdi Sai Events",
  description: "Birthday, haldi and ceremony setups styled by Shirdi Sai Events in Vijayanagara, Karnataka.",
};

export default function GalleryPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-[2000px] px-4 sm:px-6 lg:px-8 2xl:px-12">
        <div className="flex flex-col gap-6 pt-14 pb-10 md:flex-row md:items-end md:justify-between">
          <h1 className="text-[clamp(3rem,9vw,8rem)] leading-[0.9]">Our work</h1>
          <div className="max-w-[40ch]">
            <p className="text-mute">Setups from our own events. Tap a photo to see it full screen.</p>
            <div className="mt-5"><LinkButton href="/#contact" look="saffron">Book a date</LinkButton></div>
          </div>
        </div>
        <GalleryView />
      </section>
      <Contact />
    </SiteShell>
  );
}
