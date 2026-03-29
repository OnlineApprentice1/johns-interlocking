import Hero from "@/components/sections/Hero";
import Gallery from "@/components/sections/Gallery";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import StatsBar from "@/components/sections/StatsBar";
import Testimonials from "@/components/sections/Testimonials";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Gallery />
      <Services />
      <Process />
      <StatsBar />
      <Testimonials />
      <CTA />
    </>
  );
}
