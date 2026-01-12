import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import aboutBusinessImg from '../../assets/aboutbusiness.jpg';
import { fadeInUp, staggerContainer } from "../../utils/animations";

const AboutSection = ({ content }) => {
  return (
    <section id="aboutus" className="relative py-8 md:py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6 md:px-24 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
        <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <span className="text-[#D4AF37] text-[12px] font-black uppercase tracking-[0.5em] block mb-4">{content.aboutTitle}</span>
          <h2 className="text-3xl md:text-5xl font-bold uppercase text-white mb-8">About <span className="text-[#D4AF37]">V5C Properties</span></h2>
          <p className="text-gray-400 text-sm md:text-lg mb-10">{content.aboutText}</p>
          
          {/* THE NEW TAB BUTTON AND EXPERTISE BOX */}
          <div className="flex items-center gap-8">
            <Link 
              to="/about-detail" 
              target="_blank" 
              className="inline-flex items-center gap-2 text-[#D4AF37] font-bold uppercase text-xs tracking-widest border-b border-[#D4AF37] pb-2 hover:text-white hover:border-white transition-all"
            >
              Explore Full Story <ArrowUpRight size={14} />
            </Link>
            
            {/* Expertise Box */}
            <div className="bg-black text-[#D4AF37] px-8 py-6 rounded-xl border border-[#D4AF37]/20">
              <div className="text-3xl font-black leading-none mb-1">23+</div>
              <div className="text-[9px] font-bold uppercase tracking-widest leading-tight">Years Industry<br />Expertise</div>
            </div>
          </div>
        </motion.div>
        
        <div className="relative">
          <img src={aboutBusinessImg} className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="About" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;