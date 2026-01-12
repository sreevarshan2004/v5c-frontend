import React from "react";
import { motion } from "framer-motion";
import { Edit, Trash2, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { handleDelete } from "../../utils/adminHelpers";
import { staggerContainer } from "../../utils/animations";

const DevelopersSection = ({ partners, user }) => {
  const navigate = useNavigate();

  // Fallback data if partners is empty
  const safePartners = partners && partners.length > 0 ? partners : [
    { name: "EMAAR", logo: null },
    { name: "MERAAS", logo: null },
    { name: "SOBHA", logo: null },
    { name: "AZIZI", logo: null }
  ];

  return (
    <section id="developers" className="py-8 md:py-12 bg-[#050505] border-t border-white/5 relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-24 relative z-10 text-center mb-8 md:mb-12 space-y-4 md:space-y-6">
            <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em] block mb-2">Institutional Network</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter">Trust In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FCEabb]">Excellence</span></h2>
        </div>

        <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            className="container mx-auto px-6 md:px-24 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 relative z-10"
        >
            {safePartners.map((dev, i) => (
                <motion.div 
                    key={dev.id || i} 
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} 
                    whileHover={{ y: -10 }} 
                    className="relative group h-64 rounded-[2.5rem] overflow-hidden bg-[#0A0A0A] border border-white/5"
                >
                    {/* Admin Controls */}
                    {user && user.role === 'admin' && (dev.id || dev._id) && (
                        <div className="absolute top-4 right-4 z-50 flex gap-2">
                            <button 
                                onClick={() => navigate('/admin/add-partner', { state: { data: dev } })}
                                className="p-2 bg-blue-600/80 text-white rounded-full hover:bg-blue-500 transition-all"
                            >
                                <Edit size={12} />
                            </button>
                            <button 
                                onClick={() => handleDelete(dev, 'partners')}
                                className="p-2 bg-red-600/80 text-white rounded-full hover:bg-red-500 transition-all"
                            >
                                <Trash2 size={12} />
                            </button>
                        </div>
                    )}

                    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                        <div className="mb-6 h-20 w-full flex items-center justify-center">
                            {dev.logo && (
                                <img 
                                    src={dev.logo} 
                                    alt={dev.name} 
                                    className="max-h-12 md:max-h-16 w-auto object-contain grayscale brightness-[3] opacity-60 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-700" 
                                />
                            )}
                        </div>
                        <span className="text-gray-500 text-[9px] font-black uppercase tracking-[0.3em] group-hover:text-[#D4AF37] transition-all duration-500">
                            {dev.name}
                        </span>
                        <div className="mt-4 h-[1px] w-4 bg-white/20 group-hover:w-12 group-hover:bg-[#D4AF37] transition-all duration-500" />
                    </div>
                </motion.div>
            ))}
            
            {/* Add New Card */}
            {user?.role === 'admin' && (
                <motion.div 
                    variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                    whileHover={{ y: -10 }}
                    onClick={() => navigate('/admin/add-partner')}
                    className="relative group h-64 rounded-[2.5rem] overflow-hidden bg-[#0A0A0A] border-2 border-dashed border-[#D4AF37]/30 cursor-pointer hover:border-[#D4AF37] transition-all"
                >
                    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                        <div className="mb-6 h-16 w-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                            <Plus size={28} strokeWidth={2} />
                        </div>
                        <span className="text-[#D4AF37] text-[9px] font-black uppercase tracking-[0.3em]">
                            Add New Partner
                        </span>
                    </div>
                </motion.div>
            )}
        </motion.div>
    </section>
  );
};

// CRITICAL: This line must be here!
export default DevelopersSection;