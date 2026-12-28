import React from "react";
import { Instagram, MessageCircle, Phone } from "lucide-react";
import ClinicCarousel from "./ClinicCarousel";
import Reveal from "./ui/Reveal";

const clinicPhone = "919892095299";
const contactButtonStyles =
  "inline-flex min-h-11 items-center gap-2.5 rounded border-[1.5px] border-line px-[18px] py-3 text-[0.94rem] font-semibold text-maroon transition-colors hover:border-rose hover:bg-rose-pale focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon";

export default function Hero() {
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
            <ClinicCarousel />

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

            <div className="flex flex-wrap gap-3.5 mb-[18px]">
              <a
                href={`tel:+${clinicPhone}`}
                className={contactButtonStyles}
              >
                <Phone size={16} aria-hidden="true" />
                Call Us Now: +91-9892095299
              </a>
              <a
                href={`https://wa.me/${clinicPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className={contactButtonStyles}
              >
                <MessageCircle size={16} aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href="https://www.instagram.com/elaraa_womens_clinic/"
                target="_blank"
                rel="noopener noreferrer"
                className={contactButtonStyles}
              >
                <Instagram size={16} aria-hidden="true" />
                Instagram
              </a>
            </div>

            {/* Timings */}
            <p className="text-[0.82rem] text-ink-soft">
              Monday – Saturday: 6:00 PM – 9:00 PM
              &nbsp;|&nbsp; Sunday: By Appointment Only
            </p>
          </div>
        </Reveal>
      </div>
    </header>
  );
}
