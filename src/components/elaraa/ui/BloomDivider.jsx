import React from 'react';
import { motion } from 'framer-motion';

export default function BloomDivider() {
  const leafVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 0.55, transition: { delay: 1.1, duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="py-[30px] pb-[20px] max-w-[1140px] mx-auto px-[28px]">
      <motion.svg 
        viewBox="0 0 640 60" 
        preserveAspectRatio="none" 
        className="w-full h-[40px] block"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
      >
        <motion.path
          variants={{
            hidden: { pathLength: 0 },
            visible: { pathLength: 1, transition: { duration: 1.8, ease: "easeInOut" } }
          }}
          className="stroke-rose opacity-55"
          d="M0,30 C120,30 150,10 210,30 C260,46 300,30 320,30 C340,30 380,46 430,30 C490,10 520,30 640,30"
          fill="none"
          strokeWidth="1.4"
        />
        <motion.path variants={leafVariants} className="fill-gold" d="M210,30 C202,18 214,10 224,14 C222,26 216,30 210,30 Z" />
        <motion.path variants={leafVariants} className="fill-gold" d="M320,30 C312,42 324,50 334,46 C332,34 326,30 320,30 Z" />
        <motion.path variants={leafVariants} className="fill-gold" d="M430,30 C422,18 434,10 444,14 C442,26 436,30 430,30 Z" />
      </motion.svg>
    </div>
  );
}
