import React, { useState, useEffect } from "react";
import { Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./ui/Reveal";

const clinicPhotos = import.meta.glob("../../assets/IMG [123].jpeg", {
  eager: true,
  import: "default",
  query: "?url",
});
const sliderImages = [2, 1, 3]
  .map((number) => clinicPhotos[`../../assets/IMG ${number}.jpeg`])
  .filter(Boolean);

export default function Hero() {
  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    if (sliderImages.length < 2) return;

    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % sliderImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const specialisations = [
    "High-Risk Pregnancy Care",
    "Fertility Treatment & Infertility Management",
    "Laparoscopic Surgery",
    "PCOS / PCOD",
    "Menstrual & Hormonal Disorders",
    "Endometriosis",
    "Cervical Cancer Prevention",
    "Menopause Management",
    "Family Planning",
  ];

  return (
    <header id="home" className="py-10">
      <div
        className="
          max-w-6xl mx-auto px-7
          flex flex-col
          md:grid md:grid-cols-[1.05fr_0.95fr]
          gap-y-10 gap-x-14
          md:items-start
          w-full
        "
      >
        {/* =========================
            IMAGE - FIRST ON MOBILE
            RIGHT ON DESKTOP
        ========================== */}
        <Reveal delay={150} className="md:col-start-2 md:row-start-1">
          <div className="relative w-full md:pt-16">
            <div
              className="
                relative grid place-items-center overflow-hidden bg-paper-alt
                h-[350px] md:h-[500px]
                shadow-[0_40px_60px_-30px_rgba(92,26,43,0.4)]
              "
            >
              {sliderImages.length > 0 ? (
                <AnimatePresence initial={false}>
                  <motion.img
                    key={currentImg}
                    src={sliderImages[currentImg]}
                    alt="ELARAA Women's Clinic interior"
                    className="absolute inset-0 block h-full w-full object-cover"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  />
                </AnimatePresence>
              ) : (
                <img
                  src={`${import.meta.env.BASE_URL}logo.png`}
                  alt=""
                  width={1254}
                  height={1254}
                  className="h-auto w-3/4 max-w-[280px] rounded-full"
                />
              )}
            </div>

            {/* Experience Badge */}
            <div
              className="
                absolute
                -bottom-6 -left-5
                bg-white
                rounded-[14px]
                px-5 py-4
                shadow-[0_20px_40px_-24px_rgba(92,26,43,0.5)]
                flex items-center gap-3
                max-w-[230px]
              "
            >
              <span
                className="
                  w-2.5 h-2.5
                  rounded-full
                  bg-gold
                  shadow-[0_0_0_4px_var(--color-rose-pale)]
                  shrink-0
                "
              />

              <p className="m-0 text-[0.8rem] text-ink-soft leading-tight">
                <strong className="block text-[0.88rem] text-maroon font-serif">
                  9+ Years Experience
                </strong>
                Obstetrics, Gynaecology & Laparoscopic Surgery
              </p>
            </div>
          </div>
        </Reveal>

        {/* =========================
            CONTENT - SECOND ON MOBILE
            LEFT ON DESKTOP
        ========================== */}
        <Reveal className="md:col-start-1 md:row-start-1">
          <div>
            {/* Label */}
            <div
              className="
                inline-flex items-center gap-2
                text-[0.74rem]
                font-semibold
                tracking-[0.14em]
                uppercase
                text-gold
                mb-4
                before:content-['']
                before:w-5
                before:h-[1.5px]
                before:bg-rose
              "
            >
              Mumbai · Women's Health & Gynaecology
            </div>

            {/* Heading */}
            <h1
              className="
                text-[clamp(2.4rem,4.4vw,3.6rem)]
                font-semibold
                leading-[1.1]
                mb-5
              "
            >
              Elaraa - For Every Woman{" "}
              <em className="italic text-rose font-semibold">
                At Every Stage
              </em>
            </h1>

            {/* Short Description */}
            <p className="text-[1.12rem] text-maroon-light font-medium mb-[18px]">
              Mumbai's trusted Women's Health & Gynaecology clinic — where
              compassionate care meets world-class expertise.
            </p>

            {/* Main Description */}
            <p className="text-base text-ink-soft max-w-[54ch] mb-7">
              Welcome to ELARAA Women's Clinic — a sanctuary built exclusively
              for women's health, led by Dr. Rasika Wagh Jadhav, a highly
              credentialed Consultant Obstetrician, Gynaecologist, Infertility
              Specialist, and Laparoscopic Surgeon with over 9 years of
              clinical excellence. Whether you are navigating a complex
              hormonal condition, planning your family, managing a high-risk
              pregnancy, or simply investing in your long-term health — you
              will find expert guidance, state-of-the-art treatment, and a
              warm, judgement-free space here.
            </p>

            {/* Specialisations */}
            <div className="flex flex-wrap gap-2 mb-8">
              {specialisations.map((specialisation) => (
                <span
                  key={specialisation}
                  className="
                    bg-rose-pale
                    text-maroon
                    rounded-full
                    px-3.5 py-1.5
                    text-[0.78rem]
                    font-medium
                  "
                >
                  {specialisation}
                </span>
              ))}
            </div>

            {/* Call Button */}
            <div className="flex flex-wrap gap-3.5 mb-[18px]">
              <a
                href="tel:+919892095299"
                className="
                  px-[22px] py-3.5
                  rounded
                  border-[1.5px]
                  border-line
                  text-maroon
                  font-semibold
                  text-[0.94rem]
                  bg-transparent
                  inline-flex items-center gap-2.5
                  transition-all
                  hover:border-rose
                  hover:bg-rose-pale
                  cursor-pointer
                "
              >
                <Phone size={16} />
                Call Us Now: +91-9892095299
              </a>
            </div>

            {/* Timings */}
            <p className="text-[0.82rem] text-ink-soft">
              Monday – Saturday: 10:30 AM – 1:00 PM & 6:00 PM – 9:00 PM
              &nbsp;|&nbsp; Sunday: By Appointment Only
            </p>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
