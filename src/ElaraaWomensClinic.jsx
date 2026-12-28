import React from 'react';
import Navbar from './components/elaraa/Navbar';
import Hero from './components/elaraa/Hero';
import FacilityHighlights from './components/elaraa/FacilityHighlights';
import BloomDivider from './components/elaraa/ui/BloomDivider';
import WhyElaraa from './components/elaraa/WhyElaraa';
import About from './components/elaraa/About';
import Services from './components/elaraa/Services';
import Contact from './components/elaraa/Contact';
import Footer from './components/elaraa/Footer';

export default function ElaraaWomensClinic() {
  return (
    <div className="bg-paper text-ink font-sans leading-[1.65] overflow-x-hidden">
      <Navbar />
      <Hero />
      <FacilityHighlights />
      <BloomDivider />
      <WhyElaraa />
      <About />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}
