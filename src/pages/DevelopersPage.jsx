import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DevelopersSection from '../components/sections/DevelopersSection';

const DevelopersPage = ({ lang, setLang, content, user, onLogout, partners }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <DevelopersSection partners={partners} user={user} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default DevelopersPage;