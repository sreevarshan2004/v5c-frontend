import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FaqSection from '../components/sections/FaqSection';

const FaqPage = ({ lang, setLang, content, user, onLogout }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <FaqSection />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default FaqPage;