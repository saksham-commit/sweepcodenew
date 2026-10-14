import Hero from "../components/sections/Hero";
import TechStrip from "../components/sections/TechStrip";
import ServicesOverview from "../components/sections/ServicesOverview";
import Stats from "../components/sections/Stats";
import WhyUs from "../components/sections/WhyUs";
import Work from "../components/sections/Work";
import Process from "../components/sections/Process";
import FAQ from "../components/sections/FAQ";
import CTA from "../components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TechStrip />
      <ServicesOverview />
      <Stats />
      <WhyUs />
      <Work />
      <Process />
      <FAQ />
      <CTA />
    </>
  );
}
