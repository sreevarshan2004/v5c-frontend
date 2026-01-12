import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Award, Users, Globe, TrendingUp, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AboutSection from '../components/sections/AboutSection';

const AboutPage = ({ lang, setLang, content, user, onLogout, detailed = false }) => {
  const timelineData = [
    { year: '2002', title: 'Foundation', desc: 'V5C Properties established with a vision to bridge global real estate markets', icon: Calendar },
    { year: '2008', title: 'Dubai Expansion', desc: 'Opened first Dubai office, focusing on luxury property consultancy', icon: Globe },
    { year: '2015', title: 'Global Network', desc: 'Expanded operations to India, USA, Canada, and Israel', icon: Users },
    { year: '2020', title: 'Digital Innovation', desc: 'Launched comprehensive digital platform for seamless property transactions', icon: TrendingUp },
    { year: '2024', title: 'Market Leadership', desc: 'Recognized as premier Dubai real estate consultancy with 500+ successful transactions', icon: Award }
  ];

  const achievements = [
    { number: '500+', label: 'Properties Sold', desc: 'Successfully facilitated over 500 property transactions' },
    { number: '23', label: 'Years Experience', desc: 'Over two decades of expertise in real estate' },
    { number: '5', label: 'Global Offices', desc: 'Strategic presence across UAE, India, USA, Canada, Israel' },
    { number: '95%', label: 'Client Satisfaction', desc: 'Exceptional service quality with high client retention' }
  ];

  if (!detailed) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
        <div className="pt-24">
          <AboutSection content={content} />
        </div>
        <Footer content={content} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-black to-[#0A0A0A]">
        <div className="container mx-auto px-6 md:px-24 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#D4AF37] text-[12px] font-black uppercase tracking-[0.6em] block mb-4"
          >
            Our Complete Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-black uppercase text-white tracking-tighter mb-6"
          >
            V5C Properties <span className="text-[#D4AF37]">Journey</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed"
          >
            From humble beginnings in 2002 to becoming Dubai's premier real estate consultancy, 
            our journey is defined by trust, expertise, and unwavering commitment to client success.
          </motion.p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-24">
          <div className="text-center mb-16">
            <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.8em] block mb-4">Our Evolution</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter">
              Company <span className="text-[#D4AF37]">Timeline</span>
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#D4AF37] to-transparent" />
            
            {timelineData.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className={`relative flex items-center mb-16 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-5/12 ${i % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6">
                      <span className="text-[#D4AF37] text-2xl font-black">{item.year}</span>
                      <h3 className="text-white text-xl font-bold mt-2 mb-3">{item.title}</h3>
                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                  
                  {/* Icon */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center text-black border-4 border-black">
                    <Icon size={24} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-6 md:px-24">
          <div className="text-center mb-12">
            <span className="text-[#D4AF37] text-[10px] font-black uppercase tracking-[0.8em] block mb-4">Our Impact</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase text-white tracking-tighter">
              Key <span className="text-[#D4AF37]">Achievements</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="relative">
                  <div className="absolute inset-0 rounded-2xl overflow-hidden">
                    <div className="absolute inset-[-100%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#0000_0%,#856404_50%,#D4AF37_100%)] opacity-100" />
                  </div>
                  <div className="relative bg-[#0A0A0A] rounded-2xl p-8 border border-white/5">
                    <div className="text-4xl md:text-5xl font-black text-[#D4AF37] mb-2">{achievement.number}</div>
                    <h3 className="text-white text-lg font-bold mb-3">{achievement.label}</h3>
                    <p className="text-gray-400 text-sm">{achievement.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-12 bg-[#050505]">
        <div className="container mx-auto px-6 md:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <CheckCircle size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-black uppercase text-white">Our Mission</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                To provide exceptional real estate consultancy services that bridge global markets, 
                ensuring our clients make informed investment decisions in Dubai's dynamic property landscape. 
                We are committed to transparency, expertise, and building lasting relationships.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center">
                  <Award size={24} className="text-black" />
                </div>
                <h3 className="text-2xl font-black uppercase text-white">Our Vision</h3>
              </div>
              <p className="text-gray-400 leading-relaxed">
                To be the world's most trusted real estate consultancy, recognized for our innovative 
                approach, global reach, and unwavering commitment to client success. We envision a future 
                where property investment transcends borders seamlessly.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer content={content} />
    </div>
  );
};

export default AboutPage;