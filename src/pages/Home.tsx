import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, Home as HomeIcon, Key, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="display-1 text-white animate-slide-up">{t('hero.title')}</h1>
          <p className="hero-subtitle text-white animate-slide-up delay-1">{t('hero.subtitle')}</p>
          <div className="hero-actions animate-slide-up delay-2">
            <button className="btn btn-accent btn-large" onClick={() => window.dispatchEvent(new Event('open-lead-modal'))}>
              {t('hero.cta')}
              <ArrowRight size={20} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section bg-white services-section">
        <div className="container">
          <div className="text-center section-header">
            <h2 className="display-2">{language === 'en' ? 'Our Expertise' : 'Okkar Sérfræði'}</h2>
            <p className="text-secondary">{language === 'en' ? 'Premium real estate services tailored for you.' : 'Úrvals fasteignaþjónusta sniðin að þér.'}</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card glass-card">
              <div className="service-icon"><HomeIcon size={32} /></div>
              <h3>{language === 'en' ? 'Buying' : 'Kaupa'}</h3>
              <p>{language === 'en' ? 'Find your dream property in the most exclusive neighborhoods.' : 'Finndu draumaeignina í eftirsóttustu hverfunum.'}</p>
              <Link to="/listings" className="service-link">{language === 'en' ? 'View Properties' : 'Skoða Eignir'} <ArrowRight size={16} /></Link>
            </div>
            <div className="service-card glass-card active">
              <div className="service-icon"><Key size={32} /></div>
              <h3>{language === 'en' ? 'Selling' : 'Selja'}</h3>
              <p>{language === 'en' ? 'Get a professional valuation and market your property to the right buyers.' : 'Fáðu faglegt sölumat og markaðssettu eignina fyrir réttu kaupendurna.'}</p>
              <Link to="/sellers" className="service-link">{language === 'en' ? 'Request Valuation' : 'Óska eftir Sölumati'} <ArrowRight size={16} /></Link>
            </div>
            <div className="service-card glass-card">
              <div className="service-icon"><Building size={32} /></div>
              <h3>{language === 'en' ? 'Renting' : 'Leigja'}</h3>
              <p>{language === 'en' ? 'Luxury rentals for expatriates and short-term premium stays.' : 'Lúxusleigueignir fyrir útlendinga og skammtímaleigur.'}</p>
              <Link to="/contact" className="service-link">{language === 'en' ? 'Contact Us' : 'Hafa Samband'} <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
