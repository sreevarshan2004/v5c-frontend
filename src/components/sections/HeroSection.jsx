import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroImage from "../../assets/pexels-apasaric-5686514.jpg";

const HeroSection = ({ content }) => {
  // Parallax Effect Logic
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const opacityFade = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section 
      id="home" 
      className="relative h-screen flex items-center px-6 md:px-24 pt-20 overflow-hidden"
    >
      {/* 1. BACKGROUND IMAGE LAYER */}
      <div className="absolute inset-0 z-0">
        {/* Dark Overlay for text readability */}
        <div className="absolute inset-0 bg-black/30 z-10" />
        
        <motion.img 
          initial={{ scale: 1.2 }} 
          animate={{ scale: 1 }} 
          transition={{ duration: 2, ease: "easeOut" }} 
          src={heroImage} 
          alt="Dubai Skyline" 
          className="w-full h-full object-cover" 
        />
      </div>

      {/* 2. TEXT CONTENT LAYER (Animated with Parallax) */}
      <motion.div 
        style={{ y: heroY, opacity: opacityFade }} 
        initial={{ opacity: 0, x: -50 }} 
        animate={{ opacity: 1, x: 0 }} 
        transition={{ duration: 1 }} 
        className="relative z-20 max-w-4xl"
      >
        {/* Top Tagline */}
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-[#D4AF37]" />
          <span className="text-[13px] font-bold tracking-[0.4em] text-[#D4AF37] uppercase">
            {content.topTag}
          </span>
        </div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.3, duration: 0.8 }} 
          className="text-3xl md:text-5xl font-bold leading-tight mb-8 uppercase tracking-tight max-w-3xl text-white whitespace-pre-line"
        >
          {content.headline}
        </motion.h1>

        {/* Sub-Headline / Description */}
        <motion.p 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.6 }} 
          className="text-xs md:text-sm text-white mb-40 font-bold tracking-[0.15em] uppercase border-l-2 border-[#D4AF37] pl-6 max-w-2xl leading-loose"
        >
          {content.subHeadline}
        </motion.p>

        {/* Floating Scroll Indicator (Optional but adds to luxury feel) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute -bottom-32 left-0 flex flex-col items-center gap-4"
        >
            <span className="text-[8px] font-black uppercase tracking-[0.5em] text-[#D4AF37]/50 vertical-text">Scroll</span>
            <div className="w-px h-16 bg-gradient-to-b from-[#D4AF37] to-transparent" />
        </motion.div>

      </motion.div>

      {/* Bottom Vignette Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent z-10" />

    </section>
  );
};

export default HeroSection;