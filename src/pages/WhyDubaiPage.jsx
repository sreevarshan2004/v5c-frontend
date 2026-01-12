import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhyDubaiSection from '../components/sections/WhyDubaiSection';

const WhyDubaiPage = ({ lang, setLang, content, user, onLogout, whyDubaiCards }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <WhyDubaiSection whyDubaiCards={whyDubaiCards} user={user} content={content} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default WhyDubaiPage;