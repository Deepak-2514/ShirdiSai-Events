import type { Metadata } from "next";
import { Suspense } from "react";
import SiteShell from "@/components/site/SiteShell";
import GalleryView from "@/components/site/GalleryView";
import Contact from "@/components/site/Contact";
import Testimonials from "@/components/site/Testimonials";
import { getGallery } from "@/lib/gallery";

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
          <p className="max-w-[40ch] text-mute">Setups from our own events. Pick an occasion, then tap a photo to see it full screen.</p>
        </div>
        <Suspense><GalleryView shots={getGallery()} /></Suspense>
      </section>
      <Testimonials />
      <Contact />
    </SiteShell>
  );
}
