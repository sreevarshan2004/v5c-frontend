import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import PropertiesSection from '../components/sections/PropertiesSection';

const PropertiesPage = ({ lang, setLang, content, user, onLogout, properties }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <PropertiesSection properties={properties} user={user} content={content} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default PropertiesPage;