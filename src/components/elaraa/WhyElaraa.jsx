import React from 'react';
import { Quote } from 'lucide-react';
import Reveal from './ui/Reveal';

const reasons = [
  {
    title: "Expert Care from a Triple-Specialised Physician",
    body: "Dr. Rasika Wagh Jadhav holds qualifications in Obstetrics & Gynaecology (DNB), Diploma in Gynaecology (DGO), Fellowship in Minimal Access Surgery (FMAS), and Diploma in Minimal Access Surgery (DMAS) — trained at Nair Hospital Mumbai, the National Board of Examinations New Delhi, and the World Laparoscopy Hospital, Gurugram. With over 9 years and thousands of patient success stories across Mumbai and Pune, you are in the hands of a doctor who has seen it, treated it, and mastered it.",
  },
  {
    title: "A Clinic Built Entirely Around You",
    body: "ELARAA was founded on one belief: women deserve a space where their health is taken seriously. Unlike a general multi-speciality setting, our entire clinic, team, and protocol are designed exclusively for women's health — ensuring every consultation, treatment, and follow-up is deeply personalised, unhurried, and rooted in empathy. We don't treat conditions. We treat women.",
  },
  {
    title: "Advanced Minimally Invasive Procedures Under One Roof",
    body: "From diagnostic laparoscopy to fertility-enhancing surgeries, Dr. Rasika is a trained Laparoscopic Surgeon who performs complex gynaecological surgeries with minimal invasiveness — meaning less pain, faster recovery, and shorter hospital stay. ELARAA brings cutting-edge surgical expertise to a boutique clinic setting, eliminating the need for hospital referrals for most gynaecological procedures.",
  },
  {
    title: "Comprehensive Women's Health — From First Period to Menopause",
    body: "ELARAA is not just a maternity or fertility clinic. We are a complete women's health destination offering care across every stage of a woman's life — adolescent gynaecology, reproductive health, high-risk obstetrics, infertility management, PCOS, endometriosis, cervical cancer screening, menopause support, and beyond. One trusted doctor. One trusted clinic. For life.",
  },
  {
    title: "Transparent, Judgement-Free, and Always Available",
    body: "We know that women often postpone health appointments due to discomfort, fear of judgement, or embarrassment. At ELARAA, we have built a culture of radical openness — where no question is too small, no concern is dismissed, and every woman leaves feeling heard, informed, and confident in her care. Our appointment-based system ensures zero waiting time and complete privacy.",
  },
];

export default function WhyElaraa() {
  return (
    <section id="why" className="py-[66px]">
      <div className="max-w-[1140px] mx-auto px-7">
        <Reveal>
          <div className="max-w-[640px] mb-[46px]">
            <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
              Why ELARAA Is Your Preferred Choice
            </div>
            <h2 className="text-[clamp(1.9rem,3.2vw,2.5rem)] font-semibold my-1.5 font-serif text-maroon leading-tight">
              Why Women in Mumbai Choose ELARAA
            </h2>
            <p className="text-ink-soft text-[1.02rem]">
              5 compelling reasons you'll never have to look elsewhere for your women's health needs.
            </p>
          </div>
        </Reveal>
        <div className="flex flex-col">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 70}>
              <div className="grid grid-cols-[50px_1fr] sm:grid-cols-[90px_1fr] gap-4 sm:gap-[26px] py-[30px] border-t border-line last:border-b">
                <div className="font-serif text-[1.8rem] sm:text-[2.6rem] text-rose font-semibold opacity-65 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h3 className="text-[1.28rem] font-semibold my-1 mb-2.5 font-serif text-maroon">{r.title}</h3>
                  <p className="m-0 text-ink-soft max-w-[74ch]">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <div className="mt-[50px] mx-auto max-w-[720px] text-center relative font-serif italic text-[1.5rem] text-maroon leading-[1.4] flex flex-col items-center">
            <Quote size={26} className="text-rose mb-2.5" />
            <p>We don't just treat conditions — we build lasting partnerships in every woman's health journey.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
