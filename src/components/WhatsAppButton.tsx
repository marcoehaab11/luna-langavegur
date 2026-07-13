import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import './WhatsAppButton.css';

const WhatsAppButton: React.FC = () => {
  const { t } = useLanguage();
  const phoneNumber = '3548527572';
  const defaultMessage = 'Hæ Luna, I am interested in learning more about your services/listings.';

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;
    window.open(url, '_blank');
  };

  return (
    <button className="whatsapp-float" onClick={handleClick} aria-label="Chat on WhatsApp">
      <MessageCircle size={28} />
      <span className="whatsapp-tooltip">{t('hero.whatsapp')}</span>
    </button>
  );
};

export default WhatsAppButton;
