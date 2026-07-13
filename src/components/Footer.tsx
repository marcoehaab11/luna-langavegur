import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--color-primary)', color: 'var(--color-white)', marginTop: 'auto' }}>
      <p>&copy; {new Date().getFullYear()} Luna Laugavegur. {t('footer.rights')}</p>
    </footer>
  );
};

export default Footer;
