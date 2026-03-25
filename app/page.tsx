import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CorporateOverview from "@/components/CorporateOverview";
import WhatWeDo from "@/components/WhatWeDo";
import Ecosystem from "@/components/Ecosystem";
import HowWeWork from "@/components/HowWeWork";
import WhyViko from "@/components/WhyViko";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <CorporateOverview />
        <WhatWeDo />
        <Ecosystem />
        <HowWeWork />
        <WhyViko />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
