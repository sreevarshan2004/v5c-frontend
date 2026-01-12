import React from "react";
import { motion } from "framer-motion";
import { scaleIn, fadeInUp, staggerContainer } from "../../utils/animations";
import { Edit, Trash2, Plus } from "lucide-react";
import { handleDelete } from "../../utils/adminHelpers";
import { useNavigate } from "react-router-dom";

const EmiratesSection = ({ emirates, user, content }) => {
  const navigate = useNavigate();

  return (
    <section id="emirates" className="relative py-8 md:py-12 bg-[#050505] overflow-hidden">
      <div className="container mx-auto px-6 md:px-24 grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center relative z-10">
        
        {/* Left Side: Content */}
        <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            className="space-y-10"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <motion.div initial={{ width: 0 }} whileInView={{ width: 48 }} transition={{ duration: 0.8 }} className="h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.8em]">{content.emiratesTitle}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black uppercase text-white leading-snug tracking-tighter">
              About Dubai & <br /> <span className="text-transparent" style={{ WebkitTextStroke: '1px #D4AF37' }}>The Seven Emirates</span>
            </h2>
          </div>
          <motion.p variants={fadeInUp} className="text-gray-300 text-base md:text-lg leading-relaxed font-medium">
            {content.emiratesMainContent}
          </motion.p>
        </motion.div>

        {/* Right Side: Emirates Grid */}
        <motion.div 
            variants={staggerContainer} 
            initial="hidden" 
            whileInView="show" 
            viewport={{ once: true }} 
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6"
        >
          {emirates.map((emirate, i) => (
            <motion.div key={i} variants={scaleIn} whileHover={{ scale: 1.02 }} className="group relative rounded-[2rem] h-[190px] w-full overflow-hidden cursor-pointer">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-[-50%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#D4AF37_50%,#0000_100%)] opacity-30 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="absolute inset-[1.5px] bg-[#0A0A0A] rounded-[calc(2rem-1px)] z-10 p-6 flex flex-col justify-between transition-colors duration-300 group-hover:bg-[#0f0f0f]">
                
                {/* Admin Controls */}
                {user && user.role === 'admin' && (emirate.id || emirate._id) && (
                  <div className="absolute top-2 right-2 z-50 flex gap-1">
                     <button 
                        onClick={(e) => { e.stopPropagation(); navigate('/admin/add-emirate', {state: {data: emirate}}); }}
                        className="p-1.5 bg-blue-600/80 text-white rounded-full hover:bg-blue-500 transition-all shadow-lg"
                      >
                        <Edit size={10} />
                      </button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleDelete(emirate, 'emirates'); }}
                        className="p-1.5 bg-red-600/80 text-white rounded-full hover:bg-red-500 transition-all shadow-lg"
                      >
                        <Trash2 size={10} />
                      </button>
                  </div>
                )}

                <div className="relative z-20 space-y-2">
                  <h3 className="text-white text-sm font-black uppercase group-hover:text-[#D4AF37] transition-colors duration-300">{emirate.name}</h3>
                </div>
                <p className="relative z-20 text-gray-500 text-[9px] font-bold uppercase tracking-wider group-hover:text-gray-300 transition-colors duration-300">
                    {emirate.desc || emirate.description}
                </p>
              </div>
            </motion.div>
          ))}
          
          {/* Add New Emirate Card */}
          {user?.role === 'admin' && (
            <motion.div 
              variants={scaleIn} 
              whileHover={{ scale: 1.02 }} 
              onClick={() => navigate('/admin/add-emirate')}
              className="group relative rounded-[2rem] h-[190px] w-full overflow-hidden cursor-pointer"
            >
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-[-50%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#D4AF37_50%,#0000_100%)] opacity-20" />
              </div>
              <div className="absolute inset-[1.5px] bg-[#0A0A0A] rounded-[calc(2rem-1px)] z-10 p-6 flex flex-col items-center justify-center border-2 border-dashed border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all">
                <div className="h-12 w-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-3 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                  <Plus size={20} strokeWidth={2} />
                </div>
                <h3 className="text-[#D4AF37] text-xs font-black uppercase text-center">Add Emirate</h3>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

// CRITICAL: This is the line that was missing!
export default EmiratesSection;