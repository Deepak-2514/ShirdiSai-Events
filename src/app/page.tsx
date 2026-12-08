import SiteShell from "@/components/site/SiteShell";
import Hero from "@/components/site/Hero";
import Works from "@/components/site/Works";
import Services from "@/components/site/Services";
import Contact from "@/components/site/Contact";
import Testimonials from "@/components/site/Testimonials";

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Works />
      <Services />
      <Testimonials />
      <Contact />
    </SiteShell>
  );
}
