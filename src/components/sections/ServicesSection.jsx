import React from "react";
import { LayoutGrid, Edit, Trash2, Plus } from "lucide-react";
import { handleDelete } from "../../utils/adminHelpers";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ServicesSection = ({ services, user }) => {
  const navigate = useNavigate();

  return (
    <section id="services" className="py-8 md:py-12 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-24 relative z-10">
        <div className="text-center mb-8 md:mb-12">
            <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.8em] block mb-4">Our Expertise</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter">
                Premium <span className="text-[#D4AF37]">Services</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
                <motion.div 
                    key={service.id || i} 
                    whileHover={{ y: -10 }}
                    className="group relative h-[240px] rounded-[1.5rem] bg-[#0A0A0A] border border-white/5 p-6 flex flex-col items-center text-center justify-center overflow-hidden"
                >
                    {/* Admin Controls */}
                    {user?.role === 'admin' && (service.id || service._id) && (
                         <div className="absolute top-4 right-4 flex gap-2 z-30">
                            <button 
                                onClick={(e) => { e.stopPropagation(); navigate('/admin/add-service', {state: {data: service}}); }} 
                                className="p-2 bg-blue-600/80 text-white rounded-full hover:bg-blue-500 transition-all shadow-lg"
                            >
                                <Edit size={12}/>
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); handleDelete(service, 'services'); }} 
                                className="p-2 bg-red-600/80 text-white rounded-full hover:bg-red-500 transition-all shadow-lg"
                            >
                                <Trash2 size={12}/>
                            </button>
                        </div>
                    )}

                    {/* Animated Border - Always Visible */}
                    <div className="absolute inset-0 rounded-[1.5rem] overflow-hidden z-0">
                        <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#856404_50%,#D4AF37_100%)] opacity-100" />
                    </div>
                    
                    {/* Content Box */}
                    <div className="absolute inset-[1.5px] bg-[#0A0A0A] rounded-[calc(1.5rem-1.5px)] flex flex-col items-center justify-center p-5 z-10">
                        <div className="h-12 w-12 rounded-xl bg-[#D4AF37]/5 flex items-center justify-center text-[#D4AF37] mb-4 border border-[#D4AF37]/10 group-hover:bg-[#D4AF37] group-hover:text-black group-hover:scale-110 transition-all duration-500 shadow-xl">
                            {service.image ? (
                                <img src={service.image} className="w-full h-full object-cover rounded-xl" alt={service.title}/>
                            ) : (
                                <LayoutGrid size={20} strokeWidth={1.5} />
                            )}
                        </div>
                        
                        <h3 className="text-white text-[10px] md:text-xs font-black uppercase tracking-widest leading-relaxed transition-colors duration-300 group-hover:text-[#D4AF37]">
                            {service.title}
                        </h3>
                        
                        <div className="mt-3 h-[2px] w-4 bg-[#D4AF37]/20 rounded-full group-hover:w-12 group-hover:bg-[#D4AF37] transition-all duration-500" />
                    </div>
                </motion.div>
            ))}
            
            {/* Add New Card */}
            {user?.role === 'admin' && (
                <motion.div 
                    whileHover={{ y: -10 }}
                    onClick={() => navigate('/admin/add-service')}
                    className="group relative h-[240px] rounded-[1.5rem] bg-[#0A0A0A] border-2 border-dashed border-[#D4AF37]/30 p-6 flex flex-col items-center text-center justify-center overflow-hidden cursor-pointer hover:border-[#D4AF37] transition-all"
                >
                    <div className="flex flex-col items-center justify-center">
                        <div className="h-12 w-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-4 border border-[#D4AF37]/20 group-hover:bg-[#D4AF37] group-hover:text-black group-hover:scale-110 transition-all duration-500">
                            <Plus size={24} strokeWidth={2} />
                        </div>
                        <h3 className="text-[#D4AF37] text-[10px] md:text-xs font-black uppercase tracking-widest leading-relaxed">
                            Add New Service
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
export default ServicesSection;