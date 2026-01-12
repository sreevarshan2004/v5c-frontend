import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import axios from 'axios'; 

// Component Imports
import Home from './Home';
import AboutPage from './pages/AboutPage';
import WhyDubaiPage from './pages/WhyDubaiPage';
import EmiratesPage from './pages/EmiratesPage';
import ServicesPage from './pages/ServicesPage';
import PropertiesPage from './pages/PropertiesPage';
import PresencePage from './pages/PresencePage';
import DevelopersPage from './pages/DevelopersPage';
import ProcessPage from './pages/ProcessPage';
import FaqPage from './pages/FaqPage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';
import PropertyDetail from './utils/PropertyDetail'; 
import AddPropertyPage from './pages/AddPropertyPage';
import LoginPage from './pages/LoginPage';
import AddReviewPage from './pages/AddReviewPage';

// Data imports (Static Data)
import { 
  initialPropertiesData, 
  servicesData as staticServices, 
  partnersData as staticPartners, 
  whyDubaiData as staticWhyDubai, 
  emiratesData as staticEmirates,
  testimonials as staticTestimonials,
  translations
} from './data/constants';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  const navigate = useNavigate();
  const API_BASE = "https://api.v5cproperties.com";
  
  // Language state
  const [lang, setLang] = useState("EN");
  const content = translations[lang] || translations.EN;
  
  // --- STATE MANAGEMENT ---
  const [propertiesData, setPropertiesData] = useState([]);
  const [services, setServices] = useState([]);
  const [partners, setPartners] = useState([]);
  const [whyDubaiCards, setWhyDubaiCards] = useState([]);
  const [emirates, setEmirates] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  // --- AUTH STATE ---
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('v5c_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // --- FETCH DATA FROM BACKEND & MERGE WITH STATIC ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fallback to static data if backend fails
        setPropertiesData(initialPropertiesData);
        setServices(staticServices);
        setPartners(staticPartners);
        setWhyDubaiCards(staticWhyDubai);
        setEmirates(staticEmirates);
        setTestimonials(staticTestimonials);
      } catch (error) {
        console.error("Using static data only.", error);
        setPropertiesData(initialPropertiesData);
        setServices(staticServices);
        setPartners(staticPartners);
        setWhyDubaiCards(staticWhyDubai);
        setEmirates(staticEmirates);
        setTestimonials(staticTestimonials);
      }
    };

    fetchData();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('v5c_user', JSON.stringify(userData));
    navigate('/');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('v5c_user');
    navigate('/');
  };

  // Protected Route Wrapper
  const ProtectedRoute = ({ children }) => {
    if (!user || user.role !== 'admin') {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          {/* HOME PAGE */}
          <Route 
            path="/" 
            element={
              <Home 
                propertiesData={propertiesData} 
                user={user} 
                onLogout={handleLogout}
                whyDubaiCards={whyDubaiCards}
                services={services}
                partners={partners}
                emirates={emirates}
                testimonials={testimonials}
                lang={lang}
                setLang={setLang}
                content={content}
              />
            } 
          />
          
          {/* INDIVIDUAL PAGES */}
          <Route path="/about" element={<AboutPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} />} />
          <Route path="/about-detail" element={<AboutPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} detailed={true} />} />
          <Route path="/why-dubai" element={<WhyDubaiPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} whyDubaiCards={whyDubaiCards} />} />
          <Route path="/emirates" element={<EmiratesPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} emirates={emirates} />} />
          <Route path="/services" element={<ServicesPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} services={services} />} />
          <Route path="/properties" element={<PropertiesPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} properties={propertiesData} />} />
          <Route path="/presence" element={<PresencePage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} />} />
          <Route path="/developers" element={<DevelopersPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} partners={partners} />} />
          <Route path="/process" element={<ProcessPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} />} />
          <Route path="/faq" element={<FaqPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} />} />
          <Route path="/testimonials" element={<TestimonialsPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} testimonials={testimonials} />} />
          <Route path="/contact" element={<ContactPage lang={lang} setLang={setLang} content={content} user={user} onLogout={handleLogout} />} />

          {/* PROPERTY DETAIL PAGE */}
          <Route 
            path="/property/:id" 
            element={<PropertyDetail propertiesData={propertiesData} />} 
          />

          {/* LOGIN PAGE */}
          <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />

          {/* ADD REVIEW PAGE */}
          <Route path="/add-review" element={<AddReviewPage />} />

          {/* ADMIN ROUTES */}
          <Route path="/admin/add-property" element={<ProtectedRoute><AddPropertyPage section="property" /></ProtectedRoute>} />
          <Route path="/admin/add-service" element={<ProtectedRoute><AddPropertyPage section="services" /></ProtectedRoute>} />
          <Route path="/admin/add-partner" element={<ProtectedRoute><AddPropertyPage section="partners" /></ProtectedRoute>} />
          <Route path="/admin/add-whydubai" element={<ProtectedRoute><AddPropertyPage section="whydubai" /></ProtectedRoute>} />
          <Route path="/admin/add-emirate" element={<ProtectedRoute><AddPropertyPage section="emirates" /></ProtectedRoute>} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default App;