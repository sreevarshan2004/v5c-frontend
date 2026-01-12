import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// 1. PLACE IMPORTS AT THE TOP
import HeroSection from "./components/sections/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import EmiratesSection from "./components/sections/EmiratesSection";
import WhyDubaiSection from "./components/sections/WhyDubaiSection";
import LifeInDubaiSection from "./components/sections/LifeInDubaiSection";
import ServicesSection from "./components/sections/ServicesSection";
import PropertiesSection from "./components/sections/PropertiesSection";
import DevelopersSection from "./components/sections/DevelopersSection";
import PresenceSection from "./components/sections/PresenceSection";
import ProcessSection from "./components/sections/ProcessSection";
import FaqSection from "./components/sections/FaqSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import FinancePartnersSection from "./components/sections/FinancePartnersSection";
import NewsletterSection from "./components/sections/NewsletterSection";
import AddPropertyPage from "./pages/AddPropertyPage";

import { translations } from "./data/constants";

function Home({ propertiesData, user, onLogout, whyDubaiCards, services, partners, emirates, testimonials }) {
  const [lang, setLang] = useState("EN");
  const content = translations[lang] || translations.EN;

  return (
    <div dir={content.dir} className="min-h-screen bg-black text-white font-sans scroll-smooth">
      {/* GLOBAL NAVBAR */}
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />

      {/* 2. PLACE THE SECTIONS IN ORDER INSIDE THE RETURN */}
      <HeroSection content={content} />
      
      <AboutSection content={content} />
      
      <EmiratesSection 
        emirates={emirates} 
        user={user} 
        content={content} 
      />
      
      <WhyDubaiSection 
        whyDubaiCards={whyDubaiCards} 
        user={user} 
        content={content} 
      />
      
      <LifeInDubaiSection />

      <ServicesSection 
        services={services} 
        user={user} 
      />
      
      <PropertiesSection 
        properties={propertiesData} 
        user={user} 
        content={content} 
      />
      
      <DevelopersSection 
        partners={partners} 
        user={user} 
      />
      
      <PresenceSection content={content} />
      
      <ProcessSection />
      
      <FaqSection />
      
      <TestimonialsSection testimonials={testimonials} />
      
      <FinancePartnersSection />
      
      <NewsletterSection />

      <AddPropertyPage />

      {/* GLOBAL FOOTER */}
      <Footer content={content} />
    </div>
  );
}

export default Home;