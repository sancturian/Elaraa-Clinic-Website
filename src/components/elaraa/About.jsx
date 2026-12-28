import React from 'react';
import Reveal from './ui/Reveal';

const [portrait] = Object.values(import.meta.glob("../../assets/doctor.jpeg", {
  eager: true,
  import: "default",
  query: "?url",
}));

const qualifications = [
  { abbr: "MBBS", desc: "Bachelor of Medicine and Bachelor of Surgery — Foundation Medical Degree" },
  { abbr: "DNB (OB-GYN)", desc: "Diplomate of National Board — Obstetrics & Gynaecology (National Board of Examinations, New Delhi)" },
  { abbr: "DGO", desc: "Diploma in Gynaecology & Obstetrics" },
  { abbr: "FMAS", desc: "Fellowship in Minimal Access Surgery (World Laparoscopy Hospital, Gurugram)" },
  { abbr: "DMAS", desc: "Diploma in Minimal Access Surgery (World Laparoscopy Hospital, Gurugram)" },
];

const experience = [
  { role: "Clinical Associate", place: "Dr. L.H. Hiranandani Hospital, Powai, Mumbai" },
  { role: "Consultant OBG", place: "Krishnaee Multispeciality Hospital, Nashik" },
  { role: "Senior Registrar", place: "Shatabdi / BharatRatna Dr. Babasaheb Ambedkar Hospital, Kandivali (W), Mumbai" },
  { role: "Senior Registrar", place: "Yashwantrao Chavhan Memorial Hospital & PG Institute, Pimpri-Chinchwad, Pune" },
  { role: "Registrar", place: "JIIU's Indian Institute of Medical Science and Research, Warudi, Jalna" },
  { role: "Registrar", place: "United CIIGMA Institute of Medical Science and Research, Chhatrapati SambhajiNagar" },
];

export default function About() {
  return (
    <section id="about" className="py-[66px] bg-paper-alt">
      <div className={`mx-auto px-7 ${portrait ? 'max-w-[1140px] grid grid-cols-1 md:grid-cols-[0.75fr_1.25fr] gap-[56px] items-start' : 'max-w-3xl'}`}>
        {portrait && (
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden shadow-[0_40px_60px_-30px_rgba(92,26,43,0.4)] relative h-[340px] md:h-[450px]">
                <img src={portrait} alt="Dr. Rasika Wagh Jadhav" className="w-full h-full object-cover block" />
              </div>
              <div className="absolute top-[22px] right-4 md:-right-4 bg-maroon text-paper px-4 py-2.5 rounded-md text-[0.78rem] font-semibold shadow-[0_16px_30px_-18px_rgba(92,26,43,0.6)]">
                MBBS, DNB (OB-GYN), DGO, FMAS, DMAS
              </div>
            </div>
          </Reveal>
        )}
        <Reveal delay={120}>
          <div>
            <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
              About Dr. Rasika & The Clinic
            </div>
            <h2 className="text-[2rem] font-bold m-0 mb-1.5 font-serif text-maroon">Meet Dr. Rasika Wagh Jadhav</h2>
            <p className="text-gold font-semibold text-[0.92rem] m-0 mb-5 uppercase tracking-[0.05em]">
              Consultant Obstetrician & Gynaecologist · Infertility Specialist · Laparoscopic Surgeon
            </p>
            <div className="text-ink-soft space-y-4 max-w-[66ch]">
              <p>
                Dr. Rasika Wagh Jadhav is one of Mumbai's most respected women's health specialists,
                combining exceptional clinical training, rare surgical skill, and a deeply human
                approach to medicine. Holding qualifications of MBBS, DNB (OB-GYN), DGO, FMAS, and
                DMAS — she represents the very pinnacle of gynaecological and obstetric expertise
                available in a private clinic setting.
              </p>
              <p>
                Dr. Rasika's medical journey spans prestigious institutions across India: her
                foundation was built at the renowned Nair Hospital, Mumbai — one of the country's
                premier medical colleges; her specialist training was certified by the National
                Board of Examinations, New Delhi — India's gold standard for post-graduate medical
                education; and her advanced surgical expertise in minimally invasive gynaecological
                procedures was sharpened at the World Laparoscopy Hospital, Gurugram — a globally
                recognised centre of laparoscopic excellence.
              </p>
              <p>
                Over 9 years of hands-on clinical experience across multiple hospitals and cities has
                equipped Dr. Rasika with an extraordinarily wide clinical perspective. She has managed
                thousands of cases ranging from routine gynaecological care to complex high-risk
                deliveries, fertility treatments, and advanced laparoscopic surgeries.
              </p>
              <p>
                In 2025, Dr. Rasika channelled this wealth of experience into founding ELARAA Women's
                Clinic in Kandivali, Mumbai — a space she envisioned as the clinic she always wished
                existed for her patients: expert, warm, private, and entirely dedicated to women.
              </p>
            </div>

            <div className="mt-[30px] border-t border-line">
              {qualifications.map((q) => (
                <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-1 sm:gap-5 py-4 border-b border-line items-baseline" key={q.abbr}>
                  <div className="font-serif font-bold text-maroon text-[1.1rem]">{q.abbr}</div>
                  <div className="text-ink-soft text-[0.92rem]">{q.desc}</div>
                </div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 mt-[34px] before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
              Professional Experience Timeline
            </div>
            <div className="mt-4 flex flex-col gap-0 border-l-2 border-line">
              {experience.map((e, i) => (
                <div className="relative pl-6 pb-[22px] pt-1" key={i}>
                  <div className="absolute -left-[6px] top-2.5 w-[9px] h-[9px] rounded-full bg-rose shadow-[0_0_0_4px_var(--color-paper-alt)]" />
                  <div className="font-serif text-[1.05rem] text-maroon font-semibold">{e.role}</div>
                  <div className="text-[0.88rem] text-ink-soft">{e.place}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
