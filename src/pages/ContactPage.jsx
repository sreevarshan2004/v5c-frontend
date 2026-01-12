import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactSection from '../components/sections/ContactSection';

const ContactPage = ({ lang, setLang, content, user, onLogout }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <ContactSection />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default ContactPage;