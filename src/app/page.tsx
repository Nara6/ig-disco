import { Metadata } from "next";
import Hero from "@/components/v3/home/Hero";
import Certifications from "@/components/v3/home/Certifications";
import WhatWeDo from "@/components/v3/home/WhatWeDo";
import Products from "@/components/v3/home/Products";
import Statement from "@/components/v3/home/Statement";
import Experts from "@/components/v3/home/Experts";
import Process from "@/components/v3/home/Process";
import Faq from "@/components/v3/home/Faq";
import Contact from "@/components/v3/home/Contact";
import Footer from "@/components/v3/Footer";

export const metadata: Metadata = {
  title: "IGDISCO",
  description: "Five disciplines. One team looking after the technical side.",
};

export default function Home() {
  return (
    <>
      <div className="v3">
        <Hero />
        <Certifications />
        <WhatWeDo />
        <Products />
        <Statement />
        <Experts />
        <Process />
        <Faq />
        <Contact />
      </div>
      <Footer />
    </>
  );
}
