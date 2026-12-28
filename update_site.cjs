const fs = require('fs');

let content = fs.readFileSync('src/DoctorClinicSite.jsx', 'utf-8');

// 1. Imports and framer-motion Reveal
content = content.replace(
  /import React, \{ useEffect, useRef, useState \} from "react";/,
  `import React, { useEffect, useState } from "react";\nimport { motion } from "framer-motion";\nimport clinicImage1 from "./assets/clinic-image1.jpg";\nimport clinicImage2 from "./assets/clinic-image2.jpg";\nimport clinicImage3 from "./assets/clinic-image3.jpg";\nimport doctorImage from "./assets/Doctor-image.jpg";\nimport logo from "./assets/logo.png";`
);

content = content.replace(
  /function useReveal\(\) \{[\s\S]*?return \[ref, visible\];\n\}\n\nfunction Reveal\(\{ children, delay = 0, className = "" \}\) \{[\s\S]*?\n\}/,
  `function Reveal({ children, delay = 0, className = "" }) {\n  return (\n    <motion.div\n      initial={{ opacity: 0, y: 22 }}\n      whileInView={{ opacity: 1, y: 0 }}\n      viewport={{ once: true, margin: "-10%" }}\n      transition={{ duration: 0.7, delay: delay / 1000 }}\n      className={className}\n    >\n      {children}\n    </motion.div>\n  );\n}`
);

// 2. Pulse divider update to use framer motion for drawing (optional, but keep it simple, it already uses IntersectionObserver. Let's update PulseDivider to use motion)
content = content.replace(
  /function PulseDivider\(\{ tone = "pine" \}\) \{[\s\S]*?\n\}/,
  `function PulseDivider({ tone = "pine" }) {\n  return (\n    <div className={\`pulse-wrap pulse-wrap--\${tone}\`}>\n      <motion.svg\n        viewBox="0 0 600 40"\n        preserveAspectRatio="none"\n        className="pulse-svg"\n        initial="hidden"\n        whileInView="visible"\n        viewport={{ once: true, margin: "-10%" }}\n      >\n        <motion.path\n          d="M0,20 L200,20 L220,20 L232,4 L246,36 L258,20 L280,20 L296,10 L308,20 L600,20"\n          fill="none"\n          strokeWidth="2"\n          strokeLinecap="round"\n          strokeLinejoin="round"\n          variants={{\n            hidden: { pathLength: 0, opacity: 0 },\n            visible: { pathLength: 1, opacity: 0.35, transition: { duration: 1.6, ease: "easeInOut" } }\n          }}\n        />\n      </motion.svg>\n    </div>\n  );\n}`
);

// CSS cleanup for reveal and pulse (optional but good)
content = content.replace(
  /\/\* ---------- Reveal animation ---------- \*\/[\s\S]*?\/\* ---------- Nav ---------- \*\//,
  `/* ---------- Nav ---------- */`
);
content = content.replace(
  /\/\* ---------- Pulse divider \(signature element\) ---------- \*\/[\s\S]*?\/\* ---------- Section shell ---------- \*\//,
  `/* ---------- Pulse divider (signature element) ---------- */
        .pulse-wrap { padding: 6px 0 44px; }
        .pulse-svg { width: 100%; height: 32px; display: block; }
        .pulse-wrap--pine .pulse-svg path { stroke: var(--pine); }
        .pulse-wrap--sage .pulse-svg path { stroke: var(--sage); }
        /* ---------- Section shell ---------- */`
);

// 3. Data arrays (preferredPoints, education)
const newPreferredPoints = `const preferredPoints = [
    {
      title: "25+ Years Experience",
      body: "Extensive expertise in managing routine and complex women's health conditions in Obstetrics & Gynaecology.",
    },
    {
      title: "5,000+ Surgeries",
      body: "Successfully performed over 5,000 surgeries, delivering safe, effective treatment with excellent patient outcomes.",
    },
    {
      title: "Patient-Centred Leadership",
      body: "Director and Consultant with proven leadership in providing high-quality, patient-centred healthcare.",
    },
    {
      title: "Comprehensive Care",
      body: "Offers care across every stage of a woman's life—from adolescence and pregnancy to menopause.",
    },
    {
      title: "Compassionate Approach",
      body: "Personalized approach focused on patient education, trust, and long-term women's health.",
    },
    {
      title: "Modern Diagnostics & Procedures",
      body: "High-Risk Pregnancy Care, Laparoscopic Procedures, PMOS & Endometriosis Management, and Ultrasound Diagnostics.",
    },
  ];`;
content = content.replace(/const preferredPoints = \[[\s\S]*?\];/, newPreferredPoints);

const newEducation = `const education = [
    { year: "", title: "MD (Obstetrics & Gynaecology)", place: "Seth G.S. Medical College & KEM Hospital, Parel, Mumbai" },
    { year: "", title: "MBBS", place: "TNMC & B.Y.L. Nair Charitable Hospital, Mumbai" },
    { year: "2004 — Present", title: "Director & Consultant", place: "Nulife Hospital, Dombivli East" },
  ];`;
content = content.replace(/const education = \[[\s\S]*?\];/, newEducation);

// Hero slider setup inside the component
content = content.replace(
  /export default function DoctorClinicSite\(\) \{/,
  `export default function DoctorClinicSite() {\n  const heroImages = [clinicImage1, clinicImage2, clinicImage3];\n  const [currentHeroImage, setCurrentHeroImage] = useState(0);\n  useEffect(() => {\n    const timer = setInterval(() => setCurrentHeroImage(p => (p + 1) % heroImages.length), 3000);\n    return () => clearInterval(timer);\n  }, []);\n`
);

// 4. Nav / Brand
content = content.replace(
  /<div className="brand">[\s\S]*?<\/div>/,
  `<div className="brand">\n            <img src={logo} alt="Nulife Hospital Logo" style={{ height: "40px" }} />\n            Nulife Hospital\n          </div>`
);
content = content.replace(
  /<span className="brand-mark"><Stethoscope size=\{17\} \/><\/span>\s*Rao Wellness Clinic/,
  `<img src={logo} alt="Nulife Hospital Logo" style={{ height: "40px" }} />\n            Nulife Hospital`
);

// 5. Hero Section HTML
content = content.replace(
  /<div className="eyebrow">General Medicine · Delhi<\/div>[\s\S]*?<\/p>/,
  `<div className="eyebrow">Obstetrics & Gynaecology · Dombivli East</div>
              <h1>Comprehensive obstetric and gynaecological care <em>in a comfortable, private environment</em></h1>
              <p className="lead">
                A modern women's healthcare hospital dedicated to offering personalized consultations, evidence-based treatments, and compassionate care for women of all ages.
              </p>`
);
content = content.replace(
  /<button className="btn-ghost" onClick=\{scrollTo\("about"\)\}>Meet Dr\. Rao<\/button>/,
  `<button className="btn-ghost" onClick={scrollTo("about")}>Meet Dr. Mona</button>`
);
content = content.replace(
  /<div className="hero-stats">[\s\S]*?<\/div>\s*<\/div>\s*<\/Reveal>/,
  `<div className="hero-stats">
                <div>
                  <div className="stat-num">25+</div>
                  <div className="stat-label">Years in practice</div>
                </div>
                <div>
                  <div className="stat-num">5,000+</div>
                  <div className="stat-label">Surgeries performed</div>
                </div>
                <div>
                  <div className="stat-num">Complete</div>
                  <div className="stat-label">Women's healthcare</div>
                </div>
              </div>
            </div>
          </Reveal>`
);
// Hero Slider
content = content.replace(
  /<div className="hero-visual">[\s\S]*?<\/div>\s*<\/Reveal>/,
  `<div className="hero-visual" style={{ position: 'relative', width: '100%', height: '420px', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 40px 60px -30px rgba(31,58,52,0.4)' }}>
              {heroImages.map((src, i) => (
                <motion.img
                  key={src}
                  src={src}
                  alt={\`Clinic view \${i + 1}\`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i === currentHeroImage ? 1 : 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ))}
              <div className="hero-visual-card" style={{ zIndex: 10 }}>
                <span className="dot" />
                <p><strong>Comprehensive Care</strong>Personalized Women's Healthcare</p>
              </div>
            </div>
          </Reveal>`
);
// Fix media query for hero-visual img because we removed the img tag from CSS scope by making it a slider? Actually, the CSS target was \`.hero-visual img\`, which might conflict or not work.
content = content.replace(
  /\.hero-visual img \{[\s\S]*?\}/,
  `.hero-visual img { width: 100%; height: 100%; object-fit: cover; }`
);


// 6. About Section
content = content.replace(
  /<img src="https:\/\/picsum\.photos\/seed\/doctor-portrait\/700\/900" alt="Dr\. Ananya Rao" \/>/,
  `<img src={doctorImage} alt="Dr. Mona Rana-Yadav" />`
);
content = content.replace(
  /<div className="about-photo-tag">MD, Internal Medicine<\/div>/,
  `<div className="about-photo-tag">MD OBGYN</div>`
);
content = content.replace(
  /<h2 className="about-name">Dr\. Ananya Rao<\/h2>/,
  `<h2 className="about-name">Dr. Mona Rana-Yadav</h2>`
);
content = content.replace(
  /<p className="about-role">General Physician &amp; Diabetologist<\/p>/,
  `<p className="about-role">Consultant Obstetrician &amp; Gynaecologist (MD OBGYN)</p>`
);
content = content.replace(
  /<p className="about-bio">[\s\S]*?<\/p>/,
  `<p className="about-bio">
                Dr. Mona is a highly experienced Consultant Obstetrician and Gynaecologist with over 25 years of clinical practice. She specializes in antenatal care, infertility treatment, high-risk pregnancy management, minimally invasive gynaecological surgery, and preventive women's healthcare. Having successfully performed more than 5,000 surgeries, she is known for combining clinical excellence with compassionate, individualized patient care. As Director of Nulife Hospital since 2004, she has led multidisciplinary teams while maintaining exceptional standards of women's healthcare.
              </p>`
);


// 7. Contact Section
content = content.replace(
  /<div className="contact-list">[\s\S]*?<\/div>\s*<\/div>\s*<form/,
  `<div className="contact-list">
                  <div className="contact-row">
                    <div className="icon-badge"><MapPin size={18} /></div>
                    <div>
                      <strong>Nulife Hospital</strong>
                      <span>R P road, opp. Tilak Nagar P.O, Dombivli East 421201</span>
                      <div style={{height: '10px'}}/>
                      <strong>Nulife MultiSpeciality Hospital</strong>
                      <span>opp Sai Baba Temple, Lodha Heaven, Dombivli East 421204</span>
                    </div>
                  </div>
                  <div className="contact-row">
                    <div className="icon-badge"><Phone size={18} /></div>
                    <div>
                      <strong>Telephone / WhatsApp</strong>
                      <span>8108888301 / 81088888302</span>
                    </div>
                  </div>
                  <div className="contact-row">
                    <div className="icon-badge"><Mail size={18} /></div>
                    <div>
                      <strong>Email</strong>
                      <span>monayr76@gmail.com</span>
                    </div>
                  </div>
                  <div className="contact-row">
                    <div className="icon-badge"><Clock size={18} /></div>
                    <div>
                      <strong>Nulife Hospital Hours</strong>
                      <span>11:00 - 13:30 (Mon - Sat)</span>
                      <div style={{height: '10px'}}/>
                      <strong>Nulife MultiSpeciality Hours</strong>
                      <span>14:00 - 15:30 & 19:30 - 21:00 (Mon - Fri)</span>
                    </div>
                  </div>
                </div>
              </div>

              <form`
);

// 8. Footer
content = content.replace(
  /<strong>Rao Wellness Clinic<\/strong> · Built for a local practice by MaVi/,
  `<strong>Nulife Hospital</strong>`
);

fs.writeFileSync('src/DoctorClinicSite.jsx', content);
console.log('Update script completed.');
