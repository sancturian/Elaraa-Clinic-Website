import React from 'react';
import Reveal from './ui/Reveal';

const facilityHighlights = [
  { title: "Setting", body: "A modern, purpose-built women's clinic designed for comfort, privacy and clinical excellence." },
  { title: "Ambiance", body: "Clean, contemporary interiors with a calming, feminine aesthetic — warm lighting, private consultation rooms, and a welcoming waiting area." },
  { title: "Equipment", body: "Advanced diagnostic and surgical equipment for gynaecological and obstetric care." },
  { title: "Privacy", body: "Strictly confidential, one-on-one consultations — your health story stays private." },
  { title: "Hygiene", body: "Clinical-grade hygiene protocols maintained throughout every interaction." },
  { title: "Patient Experience", body: "From the moment you walk in, every detail — from check-in to check-out — is designed with your comfort in mind." },
];

export default function FacilityHighlights() {
  return (
    <section className="pt-[44px] pb-[10px]">
      <div className="max-w-[1140px] mx-auto px-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {facilityHighlights.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="bg-white border border-line rounded-[10px] p-5 transition-all duration-300 hover:shadow-[0_18px_30px_-24px_rgba(92,26,43,0.35)] hover:-translate-y-1">
                <h4 className="m-0 mb-1.5 font-serif text-maroon text-[1.15rem] font-semibold">{f.title}</h4>
                <p className="m-0 text-[0.86rem] text-ink-soft">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
