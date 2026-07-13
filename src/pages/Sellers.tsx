import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CheckCircle, TrendingUp, Shield, Users } from 'lucide-react';
import './Sellers.css';

const Sellers: React.FC = () => {
  const { language } = useLanguage();

  const benefits = [
    {
      icon: <TrendingUp size={32} />,
      titleEn: 'Data-Driven Valuations',
      titleIs: 'Gagnadrifið Söluverðmat',
      descEn: 'We use the latest market data to price your property accurately for maximum return.',
      descIs: 'Við notum nýjustu markaðsgögn til að verðleggja eignina nákvæmlega fyrir hámarks ávöxtun.'
    },
    {
      icon: <Shield size={32} />,
      titleEn: 'Discreet Marketing',
      titleIs: 'Hljóðlát Markaðssetning',
      descEn: 'Access our private network of high-net-worth individuals and international investors.',
      descIs: 'Aðgangur að einkaneti okkar af efnuðum einstaklingum og erlendum fjárfestum.'
    },
    {
      icon: <Users size={32} />,
      titleEn: 'Expert Negotiation',
      titleIs: 'Sérfræðisamningagerð',
      descEn: 'Our seasoned agents handle all negotiations to secure the best possible terms for you.',
      descIs: 'Reyndir sölumenn okkar sjá um allar samningaviðræður til að tryggja bestu kjör fyrir þig.'
    }
  ];

  return (
    <div className="section container animate-fade-in" style={{ marginTop: '80px', minHeight: '100vh' }}>
      <div className="sellers-hero text-center glass-card">
        <h1 className="display-2 text-primary">{language === 'en' ? 'Sell with Luna' : 'Seldu með Luna'}</h1>
        <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto 2rem' }}>
          {language === 'en' 
            ? 'Selling a premium property requires a premium approach. Partner with us for a seamless, transparent, and highly profitable selling experience.' 
            : 'Að selja úrvalseign krefst úrvalsnálgunar. Vertu í samstarfi við okkur fyrir hnökralausa, gegnsæja og arðbæra söluupplifun.'}
        </p>
        <button className="btn btn-accent btn-large" onClick={() => window.dispatchEvent(new Event('open-lead-modal'))}>
          {language === 'en' ? 'Request Free Valuation' : 'Óska eftir Fríu Söluverðmati'}
        </button>
      </div>

      <div className="sellers-benefits">
        <h2 className="text-center" style={{ marginBottom: '3rem' }}>
          {language === 'en' ? 'Why Choose Luna Laugavegur?' : 'Af hverju að velja Luna Laugavegur?'}
        </h2>
        
        <div className="benefits-grid">
          {benefits.map((b, i) => (
            <div key={i} className="benefit-card text-center">
              <div className="benefit-icon">{b.icon}</div>
              <h3>{language === 'en' ? b.titleEn : b.titleIs}</h3>
              <p>{language === 'en' ? b.descEn : b.descIs}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="process-section glass">
        <h2 className="text-center">{language === 'en' ? 'Our Selling Process' : 'Söluferlið Okkar'}</h2>
        <div className="process-steps">
          <div className="process-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>{language === 'en' ? 'Initial Consultation' : 'Fyrsta Ráðgjöf'}</h4>
              <p>{language === 'en' ? 'We assess your property and discuss your goals.' : 'Við metum eignina þína og ræðum markmið þín.'}</p>
            </div>
          </div>
          <div className="process-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>{language === 'en' ? 'Property Preparation' : 'Undirbúningur Eignar'}</h4>
              <p>{language === 'en' ? 'Staging, professional photography, and marketing materials.' : 'Sviðsetning, fagleg ljósmyndun og markaðsefni.'}</p>
            </div>
          </div>
          <div className="process-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>{language === 'en' ? 'Targeted Marketing' : 'Markviss Markaðssetning'}</h4>
              <p>{language === 'en' ? 'Reaching local and international buyers through premium channels.' : 'Að ná til innlendra og erlendra kaupenda í gegnum úrvals rásir.'}</p>
            </div>
          </div>
          <div className="process-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>{language === 'en' ? 'Closing' : 'Frágangur'}</h4>
              <p>{language === 'en' ? 'Negotiating offers and handling all legal paperwork.' : 'Samningaviðræður og meðhöndlun allra lögfræðilegra gagna.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sellers;
