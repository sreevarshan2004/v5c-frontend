import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProcessSection from '../components/sections/ProcessSection';

const ProcessPage = ({ lang, setLang, content, user, onLogout }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <ProcessSection />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default ProcessPage;