import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone } from 'lucide-react';

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    setNavOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className={`sticky top-0 z-50 bg-paper/88 backdrop-blur-md border-b transition-all duration-400 ${scrolled ? 'border-line shadow-[0_8px_24px_-20px_rgba(92,26,43,0.35)]' : 'border-transparent'}`}>
      <div className="flex items-center justify-between py-4.5 px-7 max-w-[1140px] mx-auto">
        <div className="flex flex-col leading-tight">
          <span className="font-serif text-2xl font-bold text-maroon tracking-wide">ELARAA</span>
          <span className="text-[0.66rem] tracking-[0.12em] uppercase text-ink-soft">Women's Clinic</span>
        </div>
        <div className="hidden md:flex gap-[30px] text-[0.9rem] font-medium text-ink-soft">
          <a href="#home" onClick={scrollTo("home")} className="relative py-1 hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full">Home</a>
          <a href="#why" onClick={scrollTo("why")} className="relative py-1 hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full">Why ELARAA</a>
          <a href="#about" onClick={scrollTo("about")} className="relative py-1 hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full">About</a>
          <a href="#services" onClick={scrollTo("services")} className="relative py-1 hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full">Services</a>
          <a href="#contact" onClick={scrollTo("contact")} className="relative py-1 hover:text-maroon transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full">Contact</a>
        </div>
        <a
          href="tel:+919892095299"
          className="hidden md:inline-flex items-center gap-2 bg-maroon text-paper px-5 py-2.5 rounded text-[0.85rem] font-semibold transition-all hover:bg-maroon-light hover:-translate-y-px"
        >
          <Phone size={15} /> Call Now
        </a>
        <button className="md:hidden bg-transparent border-none text-maroon" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle menu">
          {navOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-400 ease-out border-t border-line ${navOpen ? 'max-h-[340px]' : 'max-h-0 border-t-transparent'}`}>
        <div className="flex flex-col gap-4 p-7">
          <a href="#home" onClick={scrollTo("home")} className="text-ink-soft hover:text-maroon">Home</a>
          <a href="#why" onClick={scrollTo("why")} className="text-ink-soft hover:text-maroon">Why ELARAA</a>
          <a href="#about" onClick={scrollTo("about")} className="text-ink-soft hover:text-maroon">About</a>
          <a href="#services" onClick={scrollTo("services")} className="text-ink-soft hover:text-maroon">Services</a>
          <a href="#contact" onClick={scrollTo("contact")} className="text-ink-soft hover:text-maroon">Contact</a>
          <a
            href="tel:+919892095299"
            className="inline-flex items-center justify-center gap-2 bg-maroon text-paper px-5 py-2.5 rounded text-[0.85rem] font-semibold w-full"
          >
            <Phone size={15} /> Call Now
          </a>
        </div>
      </div>
    </nav>
  );
}
