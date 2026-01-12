import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Edit, Trash2, Plus } from "lucide-react";
import { handleDelete } from "../../utils/adminHelpers";

const PropertiesSection = ({ properties, user, content }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const navigate = useNavigate();

  // Filter logic: Checks for both English and Arabic "All"
  const filteredProps = activeFilter === "All" || activeFilter === "الكل" 
    ? (properties || []) 
    : (properties || []).filter(p => p.category === activeFilter);

  return (
    <section id="properties" className="py-8 md:py-12 bg-[#030303] relative font-sans overflow-hidden">
      <div className="container mx-auto px-6 md:px-24 relative z-10">
        
        {/* Header and Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:gap-8 mb-8 md:mb-12 border-b border-white/10 pb-6 md:pb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="h-[2px] w-8 bg-[#D4AF37]"></span>
              <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.6em]">Exclusive Portfolio</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter leading-none">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#FCEabb]">Assets</span>
            </h2>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-3">
            {(content?.propFilters || ['All']).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] border transition-all duration-300 ${
                  activeFilter === filter
                    ? "border-[#D4AF37] bg-[#D4AF37] text-black shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                    : "border-white/20 bg-transparent text-white hover:border-white hover:bg-white/5"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 items-stretch">
          <AnimatePresence mode="popLayout">
            {filteredProps.map((prop) => (
              <motion.div
                key={prop.id || prop._id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                className="group relative h-full min-h-[450px]"
              >
                {/* Admin Controls */}
                {user && user.role === "admin" && (prop.id || prop._id) && (
                  <div className="absolute top-4 right-4 z-50 flex gap-2">
                    <button
                      onClick={(e) => { e.preventDefault(); navigate("/admin/add-property", { state: { data: prop } }); }}
                      className="p-2 bg-blue-600/80 text-white rounded-full hover:bg-blue-500 backdrop-blur-md transition-all shadow-lg"
                    >
                      <Edit size={14} />
                    </button>
                    <button
                      onClick={(e) => { e.preventDefault(); handleDelete(prop, "properties"); }}
                      className="p-2 bg-red-600/80 text-white rounded-full hover:bg-red-500 backdrop-blur-md transition-all shadow-lg"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}

                <Link to={`/property/${prop.id || prop._id}`} className="block h-full w-full">
                  {/* Animated Border - Always Visible */}
                  <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0">
                    <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#856404_50%,#D4AF37_100%)] opacity-100" />
                  </div>
                  
                  <div className="absolute inset-[1.5px] bg-[#080808] rounded-[calc(2rem-1.5px)] overflow-hidden flex flex-col z-10">
                    {/* Property Image */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.img
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 1.2 }}
                        src={prop.img || (prop.heroImages && prop.heroImages[0])}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                        alt={prop.title}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-90" />
                      <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md border border-white/10 px-4 py-2 rounded-xl">
                        <span className="text-[#D4AF37] text-[8px] font-black uppercase tracking-widest block">Starting From</span>
                        <span className="text-white text-sm font-black tracking-tighter">{prop.price}</span>
                      </div>
                    </div>

                    {/* Property Info */}
                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div className="mb-4">
                        <span className="inline-block px-2 py-1 rounded bg-[#D4AF37]/20 text-[#D4AF37] text-[8px] font-black uppercase tracking-widest mb-2 border border-[#D4AF37]/20">
                          {prop.category}
                        </span>
                        <h3 className="text-xl font-black uppercase tracking-tighter text-white leading-none mb-2 truncate">
                          {prop.title}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-400 text-[9px] font-bold uppercase tracking-widest">
                          <MapPin size={10} className="text-[#D4AF37]" /> {prop.location}
                        </div>
                      </div>

                      {/* Property Stats */}
                      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                        <div className="text-center">
                          <span className="block text-white font-black text-xs">{prop.beds}</span>
                          <span className="text-[7px] text-gray-500 font-bold uppercase">Beds</span>
                        </div>
                        <div className="text-center border-l border-white/10">
                          <span className="block text-white font-black text-xs">{prop.baths}</span>
                          <span className="text-[7px] text-gray-500 font-bold uppercase">Baths</span>
                        </div>
                        <div className="text-center border-l border-white/10">
                          <span className="block text-white font-black text-xs">{prop.sqft}</span>
                          <span className="text-[7px] text-gray-500 font-bold uppercase">Sq Ft</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
            
            {/* Add New Property Card */}
            {user?.role === 'admin' && (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                onClick={() => navigate('/admin/add-property')}
                className="group relative h-full min-h-[450px] cursor-pointer"
              >
                <div className="absolute inset-0 rounded-[2rem] overflow-hidden z-0">
                  <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#856404_50%,#D4AF37_100%)] opacity-30" />
                </div>
                
                <div className="absolute inset-[1.5px] bg-[#080808] rounded-[calc(2rem-1.5px)] border-2 border-dashed border-[#D4AF37]/30 overflow-hidden flex flex-col items-center justify-center z-10 hover:border-[#D4AF37] transition-all">
                  <div className="h-20 w-20 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-6 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                    <Plus size={36} strokeWidth={2} />
                  </div>
                  <h3 className="text-[#D4AF37] text-lg font-black uppercase tracking-tighter text-center">
                    Add New Property
                  </h3>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

// --- CRITICAL LINE: THIS FIXES THE ERROR ---
export default PropertiesSection;