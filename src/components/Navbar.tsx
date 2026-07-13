import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="navbar glass">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          Luna Laugavegur
        </Link>
        
        <nav className={`navbar-links ${isOpen ? 'active' : ''}`}>
          <Link to="/" onClick={() => setIsOpen(false)}>{t('nav.home')}</Link>
          <Link to="/listings" onClick={() => setIsOpen(false)}>{t('nav.listings')}</Link>
          <Link to="/sellers" onClick={() => setIsOpen(false)}>{t('nav.sellers')}</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>{t('nav.about')}</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>{t('nav.contact')}</Link>
          
          <button className="lang-toggle" onClick={toggleLanguage} aria-label="Toggle language">
            <Globe size={18} />
            <span>{language.toUpperCase()}</span>
          </button>
        </nav>

        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
