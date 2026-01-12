import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import EmiratesSection from '../components/sections/EmiratesSection';

const EmiratesPage = ({ lang, setLang, content, user, onLogout, emirates }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <EmiratesSection emirates={emirates} user={user} content={content} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default EmiratesPage;