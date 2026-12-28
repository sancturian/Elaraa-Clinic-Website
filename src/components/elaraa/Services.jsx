import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import Reveal from './ui/Reveal';

const services = [
  "High-Risk Pregnancy Care and Monitoring",
  "Fertility Treatment and Infertility Management",
  "Routine and Advanced Gynaecological & Obstetric Care",
  "PAP Smear Test and Cervical Cancer Screening",
  "Cervical Cancer Vaccination (HPV)",
  "Fertility-Enhancing Laparoscopic Surgeries",
  "All Types of Gynaecological Surgeries (open and laparoscopic)",
  "PCOD / PCOS Diagnosis and Management",
  "Menstrual and Hormonal Problems",
  "Menopause and Peri-Menopause Management",
  "Fibroid Diagnosis and Treatment",
  "Endometriosis Management",
  "Family Planning and Contraceptive Counselling",
];

export default function Services() {
  return (
    <section id="services" className="py-[66px]">
      <div className="max-w-[1140px] mx-auto px-7">
        <Reveal>
          <div className="max-w-[640px] mb-[46px]">
            <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
              The ELARAA Story
            </div>
            <h2 className="text-[clamp(1.9rem,3.2vw,2.5rem)] font-semibold my-1.5 font-serif text-maroon">
              A philosophy of care, brought to life
            </h2>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <p className="max-w-[74ch] text-ink-soft m-0 mb-[40px]">
            ELARAA Women's Clinic is more than a medical practice — it is a philosophy of care,
            brought to life. The name ELARAA is rooted in the belief that every woman carries within
            her the strength to heal, thrive, and flourish when given the right support. Located in
            Kandivali (West), Mumbai, ELARAA is a modern, appointment-only women's health clinic
            offering a rare combination of boutique personal care and hospital-grade clinical
            expertise — from adolescent reproductive health to complex obstetric emergencies, all
            under one trusted roof. We don't believe in long waiting rooms, rushed consultations, or
            one-size-fits-all medicine. Every woman who walks through our doors receives a thoughtful,
            thorough, and customised care plan — built around her unique health history, lifestyle,
            and goals.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
            Our Expertise — Full Services List
          </div>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3.5 gap-x-7">
          {services.map((s, i) => (
            <Reveal key={s} delay={i * 40}>
              <div className="flex gap-2.5 items-start py-3 border-b border-dashed border-line">
                <CheckCircle2 size={18} strokeWidth={2} className="text-rose shrink-0 mt-0.5" />
                <span className="text-[0.94rem] text-ink">{s}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
