import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs } from "../../data/constants";

const FaqSection = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <section id="faq" className="py-24 md:py-40 bg-black border-t border-white/5">
        <div className="container mx-auto px-6 md:px-24 grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Side: Header */}
            <div className="lg:col-span-4 space-y-6">
                <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em]">Support Center</span>
                <h2 className="text-4xl md:text-5xl font-black uppercase text-white tracking-tighter leading-tight">
                    Frequently Asked <br /> Questions
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Everything you need to know about investing in Dubai real estate and the V5C turnkey methodology.
                </p>
            </div>

            {/* Right Side: Accordion */}
            <div className="lg:col-span-8 space-y-4">
                {faqs.map((faq, i) => (
                    <div key={i} className="border border-white/10 rounded-2xl overflow-hidden bg-[#0A0A0A]">
                        <button 
                            onClick={() => setOpenFaq(openFaq === i ? null : i)} 
                            className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors group"
                        >
                            <span className="text-sm font-bold uppercase text-white tracking-wider pr-8 group-hover:text-[#D4AF37] transition-colors">
                                {faq.q}
                            </span>
                            <ChevronDown className={`text-[#D4AF37] flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                        </button>
                        
                        <AnimatePresence>
                            {openFaq === i && (
                                <motion.div 
                                    initial={{ height: 0, opacity: 0 }} 
                                    animate={{ height: "auto", opacity: 1 }} 
                                    exit={{ height: 0, opacity: 0 }} 
                                    className="overflow-hidden"
                                >
                                    <div className="p-6 pt-0 text-gray-400 text-sm leading-relaxed border-t border-white/5 font-medium">
                                        {faq.a}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

// --- CRITICAL LINE: THIS FIXES THE ERROR ---
export default FaqSection;