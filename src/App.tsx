import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Listings from './pages/Listings';
import Sellers from './pages/Sellers';
import About from './pages/About';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import WhatsAppButton from './components/WhatsAppButton';
import LeadModal from './components/LeadModal';
import { Helmet } from 'react-helmet-async';

const App: React.FC = () => {
  return (
    <div className="flex flex-col" style={{ minHeight: '100vh' }}>
      <Helmet>
        <title>Luna Laugavegur | High-End Real Estate Reykjavík</title>
        <meta name="description" content="Boutique, high-end real estate agency based in the heart of Reykjavík, Iceland. Representing sophisticated urban living, blending Nordic minimalism with professional local expertise." />
        <meta name="keywords" content="Fasteignasala Reykjavík, Apartments for sale Iceland, Laugavegur real estate, luxury rentals, property management" />
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              "name": "Luna Laugavegur",
              "image": "https://lunalaugavegur.is/hero_interior.png",
              "telephone": "+3548527572",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Laugavegur 51",
                "addressLocality": "Reykjavík",
                "postalCode": "101",
                "addressCountry": "IS"
              }
            }
          `}
        </script>
      </Helmet>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/listings" element={<Listings />} />
          <Route path="/sellers" element={<Sellers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>
      <WhatsAppButton />
      <LeadModal />
      <Footer />
    </div>
  );
};

export default App;
