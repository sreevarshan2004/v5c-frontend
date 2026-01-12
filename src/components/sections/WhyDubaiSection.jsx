import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, UserCheck, ShieldCheck, Edit, Trash2, Plus } from "lucide-react";
import { handleDelete } from "../../utils/adminHelpers";
import { useNavigate } from "react-router-dom";

const WhyDubaiSection = ({ whyDubaiCards, user, content }) => {
  const navigate = useNavigate();
  
  // Luxury Icons mapping
  const icons = [TrendingUp, UserCheck, ShieldCheck];

  return (
    <section id="whydubai" className="relative py-8 md:py-12 bg-black overflow-hidden border-t border-white/5">
      {/* Background Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-[#D4AF37]/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-24 relative z-10">
        <div className="text-center mb-8 md:mb-12 space-y-4 md:space-y-6">
            <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.8em] block">
                {content.whyTitle}
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase text-white tracking-tighter">
                {content.whyTitle}
            </h2>
            <div className="h-px w-20 bg-[#D4AF37] mx-auto opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {whyDubaiCards.map((card, i) => { 
                const Icon = icons[i % icons.length]; 
                return (
                    <motion.div 
                        key={card.id || i} 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -10 }} 
                        className="relative group w-full h-full min-h-[450px]"
                    >
                        {/* Animated Border Glow */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4AF37] to-[#856404] rounded-[2.5rem] blur opacity-10 group-hover:opacity-40 transition duration-500" />
                        
                        {/* Rotating Border Animation */}
                        <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#0000_50%,#D4AF37_100%)]" />
                        </div>
                        
                        <div className="relative h-full bg-[#080808] rounded-[2.5rem] border border-white/5 p-10 lg:p-12 flex flex-col z-10 overflow-hidden shadow-2xl">
                            
                            {/* Admin Controls */}
                            {user && user.role === 'admin' && (card.id || card._id) && (
                                <div className="absolute top-6 right-6 z-50 flex gap-2">
                                    <button 
                                        onClick={() => navigate('/admin/add-whydubai', {state: {data: card}})}
                                        className="p-2 bg-blue-600/80 text-white rounded-full hover:bg-blue-500 transition-all shadow-lg"
                                    >
                                        <Edit size={12} />
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(card, 'whydubai')}
                                        className="p-2 bg-red-600/80 text-white rounded-full hover:bg-red-500 transition-all shadow-lg"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            )}

                            {/* Icon Box */}
                            <div className="h-16 w-16 border border-[#D4AF37]/20 rounded-2xl flex items-center justify-center text-[#D4AF37] mb-10 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500 shadow-xl">
                                <Icon size={30} strokeWidth={1.5} />
                            </div>

                            {/* Text Content */}
                            <h3 className="text-white text-2xl font-black uppercase mb-4 tracking-tighter group-hover:text-[#D4AF37] transition-colors duration-300">
                                {card.title}
                            </h3>
                            
                            {card.text && (
                                <p className="text-gray-400 text-xs font-medium leading-relaxed mb-8 group-hover:text-gray-300 transition-colors">
                                    {card.text}
                                </p>
                            )}

                            {/* Points List */}
                            <ul className="space-y-4 mt-auto">
                                {Array.isArray(card.points) && card.points.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-4 text-gray-400 text-[11px] font-bold uppercase tracking-widest group/item">
                                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#D4AF37]/30 group-hover:bg-[#D4AF37] transition-all duration-300" />
                                        <span className="group-hover/item:text-white transition-colors duration-300">{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                )
            })}
            
            {/* Add New Card */}
            {user?.role === 'admin' && (
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                    onClick={() => navigate('/admin/add-whydubai')}
                    className="relative group w-full h-full min-h-[450px] cursor-pointer"
                >
                    <div className="relative h-full bg-[#080808] rounded-[2.5rem] border-2 border-dashed border-[#D4AF37]/30 p-10 lg:p-12 flex flex-col items-center justify-center z-10 overflow-hidden shadow-2xl hover:border-[#D4AF37] transition-all">
                        <div className="h-16 w-16 border border-[#D4AF37]/20 rounded-2xl flex items-center justify-center text-[#D4AF37] mb-6 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                            <Plus size={32} strokeWidth={2} />
                        </div>
                        <h3 className="text-[#D4AF37] text-xl font-black uppercase tracking-tighter text-center">
                            Add Why Dubai Card
                        </h3>
                    </div>
                </motion.div>
            )}
        </div>
      </div>
    </section>
  );
};

// --- CRITICAL LINE: THIS FIXES THE ERROR ---
export default WhyDubaiSection;