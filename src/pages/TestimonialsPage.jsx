import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import TestimonialsSection from '../components/sections/TestimonialsSection';

const TestimonialsPage = ({ lang, setLang, content, user, onLogout, testimonials }) => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar lang={lang} setLang={setLang} content={content} user={user} onLogout={onLogout} />
      <div className="pt-24">
        <TestimonialsSection testimonials={testimonials} />
      </div>
      <Footer content={content} />
    </div>
  );
};

export default TestimonialsPage;