import React from 'react';
import { Mail, MapPin, Clock, Home as HomeIcon, MessageCircle } from 'lucide-react';
import Reveal from './ui/Reveal';

const timings = [
  { day: "Monday", hours: "6:00 PM – 9:00 PM" },
  { day: "Tuesday", hours: "6:00 PM – 9:00 PM" },
  { day: "Wednesday", hours: "6:00 PM – 9:00 PM" },
  { day: "Thursday", hours: "6:00 PM – 9:00 PM" },
  { day: "Friday", hours: "6:00 PM – 9:00 PM" },
  { day: "Saturday", hours: "6:00 PM – 9:00 PM" },
  { day: "Sunday", hours: "By Appointment Only" },
];

export default function Contact() {
  return (
    <section id="contact" className="py-[66px]">
      <div className="max-w-[1140px] mx-auto px-7">
        <Reveal>
          <div className="bg-maroon rounded-[18px] md:rounded-[22px] p-[36px_26px] md:p-[56px] text-paper relative overflow-hidden">
            <div className="absolute w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(169,129,47,0.22),transparent_70%)] -top-[130px] -right-[90px]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-[40px] lg:gap-[70px] items-start">

              <div>
                <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 before:content-[''] before:w-5 before:h-[1.5px] before:bg-rose">
                  Get In Touch
                </div>
                <h2 className="text-paper text-[clamp(1.9rem,3.2vw,2.5rem)] font-semibold my-1.5 font-serif leading-tight">
                  Book Your Consultation Today
                </h2>
                <p className="text-paper/78 max-w-[44ch] my-3 mb-8">
                  Take the first step towards expert women's health care. We are here for you. ELARAA
                  operates on a strictly appointment-based model — ensuring that when you arrive, Dr.
                  Rasika is fully available for you, with no rushing and no waiting.
                </p>

                <div className="flex flex-col gap-[18px]">
                  <div className="flex gap-3.5 items-start">
                    <div className="w-[38px] h-[38px] rounded-lg bg-paper/10 flex items-center justify-center shrink-0"><MapPin size={17} /></div>
                    <div>
                      <strong className="block text-[0.93rem] font-semibold">Address</strong>
                      <span className="text-[0.86rem] text-paper/70">A/05, Sai Chitra, Charkop Sector 9, Near Swami Samarth Mandir, Kandivali (W), Mumbai</span>
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <div className="w-[38px] h-[38px] rounded-lg bg-paper/10 flex items-center justify-center shrink-0"><MessageCircle size={17} /></div>
                    <div>
                      <strong className="block text-[0.93rem] font-semibold">Phone / WhatsApp</strong>
                      <span className="text-[0.86rem] text-paper/70">+91-9892095299</span>
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <div className="w-[38px] h-[38px] rounded-lg bg-paper/10 flex items-center justify-center shrink-0"><Mail size={17} /></div>
                    <div>
                      <strong className="block text-[0.93rem] font-semibold">Email</strong>
                      <span className="text-[0.86rem] text-paper/70">elaraawomensclinic@gmail.com</span>
                    </div>
                  </div>
                  <div className="flex gap-3.5 items-start">
                    <div className="w-[38px] h-[38px] rounded-lg bg-paper/10 flex items-center justify-center shrink-0"><HomeIcon size={17} /></div>
                    <div>
                      <strong className="block text-[0.93rem] font-semibold">Area / City</strong>
                      <span className="text-[0.86rem] text-paper/70">Kandivali West, Mumbai, Maharashtra</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:mt-[12px]">
                <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold tracking-[0.14em] uppercase text-gold mb-4 mt-2 lg:mt-0">
                  <Clock size={14} className="mr-1" /> Clinic Timings
                </div>
                <div className="flex flex-col gap-y-1.5 bg-paper/5 rounded-[10px] p-[16px_18px]">
                  {timings.map((t) => (
                    <div className="flex justify-between text-[0.88rem] py-2 border-b border-paper/10 last:border-b-0" key={t.day}>
                      <span className="text-paper/70">{t.day}</span>
                      <span className="font-semibold">{t.hours}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-[30px] border border-dashed border-paper/30 rounded-xl p-[18px] flex gap-3 items-start">
                  <MapPin size={18} className="shrink-0 mt-0.5" />
                  <span className="text-[0.82rem] text-paper/75 leading-relaxed">
                    Map: ELARAA Women's Clinic, A/05 Sai Chitra, Charkop Sector 9, Kandivali West, Mumbai — embed once the Google Business Profile is verified.
                  </span>
                </div>
              </div>

            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
