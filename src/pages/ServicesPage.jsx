import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ServicesSection from '../components/sections/ServicesSection';

const ServicesPage = ({ lang, setLang, content, user, onLogout, services }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <ServicesSection services={services} user={user} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default ServicesPage;