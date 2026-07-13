import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Clock, Camera, Briefcase } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="section container animate-fade-in" style={{ marginTop: '80px', minHeight: '100vh' }}>
      <h1 className="display-2 text-center text-primary" style={{ marginBottom: '3rem' }}>
        {language === 'en' ? 'Get in Touch' : 'Hafa Samband'}
      </h1>

      <div className="contact-grid">
        <div className="contact-info glass-card">
          <h2 className="text-accent" style={{ marginBottom: '2rem' }}>Luna Laugavegur</h2>
          
          <div className="info-item">
            <MapPin className="text-primary" size={24} />
            <div>
              <strong>{language === 'en' ? 'Address' : 'Heimilisfang'}</strong>
              <p>Laugavegur 51, 101 Reykjavík, Iceland</p>
            </div>
          </div>
          
          <div className="info-item">
            <Phone className="text-primary" size={24} />
            <div>
              <strong>{language === 'en' ? 'Phone' : 'Sími'}</strong>
              <p><a href="tel:+3548527572">+354 852 7572</a></p>
            </div>
          </div>
          
          <div className="info-item">
            <Mail className="text-primary" size={24} />
            <div>
              <strong>{language === 'en' ? 'Email' : 'Netfang'}</strong>
              <p><a href="mailto:info@lunalaugavegur.is">info@lunalaugavegur.is</a></p>
            </div>
          </div>
          
          <div className="info-item">
            <Clock className="text-primary" size={24} />
            <div>
              <strong>{language === 'en' ? 'Business Hours' : 'Opnunartímar'}</strong>
              <p>Mon - Fri: 09:00 - 17:00</p>
              <p>Sat - Sun: {language === 'en' ? 'Closed' : 'Lokað'}</p>
            </div>
          </div>

          <div className="social-links" style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
            <a href="#" aria-label="Instagram" className="social-icon"><Camera size={24} /></a>
            <a href="#" aria-label="LinkedIn" className="social-icon"><Briefcase size={24} /></a>
          </div>
        </div>

        <div className="map-container glass-card">
          {/* Iframe embedding Google Maps centered on Laugavegur, Reykjavík. Utilizing "silver" or "grayscale" filter via CSS for aesthetic */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1736.2086438061483!2d-21.92652158428801!3d64.14364428269786!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48d674cda1a7c3cd%3A0x6b1dbbc5f1901a1c!2sLaugavegur%2051%2C%20101%20Reykjav%C3%ADk%2C%20Iceland!5e0!3m2!1sen!2sus!4v1715000000000!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(100%) contrast(1.1) brightness(1.1)' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Luna Laugavegur Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
