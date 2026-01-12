import React from "react";
import { motion } from "framer-motion";
import { processSteps } from "../../data/constants";

const ProcessSection = () => {
  return (
    <section id="process" className="py-24 md:py-40 bg-[#050505] border-t border-white/5 relative overflow-hidden font-sans">
      
      {/* 1. SECTION HEADER */}
      <div className="container mx-auto px-6 md:px-24 text-center mb-20 relative z-10">
        <motion.span 
            initial={{ opacity: 0, y: 10 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em] block mb-4"
        >
            Our Methodology
        </motion.span>
        <motion.h2 
            initial={{ opacity: 0, y: 10 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true }} 
            transition={{ delay: 0.2 }} 
            className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter"
        >
            How We <span className="text-[#D4AF37]">Work</span>
        </motion.h2>
      </div>

      {/* 2. PROCESS GRID */}
      <div className="container mx-auto px-6 md:px-24 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          
          {/* ANIMATED CONNECTING LINE (Visible only on Desktop) */}
          <div className="hidden md:block absolute top-12 left-10 right-10 h-[2px] bg-white/5 z-0">
            <motion.div 
                initial={{ width: "0%" }} 
                whileInView={{ width: "100%" }} 
                viewport={{ once: true }} 
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }} 
                className="h-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent shadow-[0_0_20px_#D4AF37]" 
            />
          </div>

          {/* MAPPING STEPS */}
          {processSteps.map((step, i) => (
            <motion.div 
                key={step.id} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.3 }} 
                className="relative z-10 flex flex-col items-center text-center group"
            >
              {/* STEP NUMBER CIRCLE */}
              <div className="relative h-24 w-24 mb-8">
                {/* Rotating Border Effect */}
                <div className="absolute inset-0 rounded-full overflow-hidden z-0">
                    <div className="absolute inset-[-100%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#0000_50%,#D4AF37_100%)] opacity-100" />
                </div>
                
                {/* Inner Circle */}
                <div className="absolute inset-[2px] bg-[#0A0A0A] rounded-full flex items-center justify-center z-10 transition-colors duration-500 group-hover:bg-[#D4AF37]">
                  <span className="text-3xl font-black text-white group-hover:text-black transition-colors duration-500">
                    {step.id}
                  </span>
                </div>
                
                {/* Outer Glow */}
                <div className="absolute inset-0 rounded-full bg-[#D4AF37] blur-md opacity-0 group-hover:opacity-40 transition-opacity duration-500 z-[-1]" />
              </div>

              {/* TEXT CONTENT */}
              <h3 className="text-xl font-black uppercase text-white mb-4 tracking-wide group-hover:text-[#D4AF37] transition-colors duration-300">
                {step.title}
              </h3>
              <p className="text-gray-400 text-xs font-medium uppercase tracking-widest leading-relaxed max-w-xs group-hover:text-gray-200 transition-colors duration-300">
                {step.desc}
              </p>

            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- CRITICAL LINE: THIS FIXES THE ERROR ---
export default ProcessSection;