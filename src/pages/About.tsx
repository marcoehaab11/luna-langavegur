import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const About: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="section container animate-fade-in" style={{ marginTop: '80px', minHeight: '100vh' }}>
      <div className="about-content glass-card">
        <h1 className="display-2 text-primary">{language === 'en' ? 'About Luna' : 'Um Luna'}</h1>
        
        <div className="about-grid">
          <div className="about-text">
            <h2 className="text-accent" style={{ marginBottom: '1rem' }}>
              {language === 'en' ? 'Our Philosophy' : 'Okkar Hugmyndafræði'}
            </h2>
            <p>
              {language === 'en' 
                ? 'Luna Laugavegur was founded on a simple principle: real estate should be as refined as the properties we represent. We blend Nordic minimalism with professional local expertise to deliver a boutique experience for both local residents and international investors.' 
                : 'Luna Laugavegur var stofnað á einfaldri grundvallarreglu: fasteignasala ætti að vera jafn fágað og eignirnar sem við erum með í sölu. Við blandum norrænni lágmörkun saman við faglega staðbundna þekkingu til að veita úrvals upplifun fyrir bæði heimamenn og erlenda fjárfesta.'}
            </p>
            <p style={{ marginTop: '1rem' }}>
              {language === 'en'
                ? 'Transparency, unparalleled service, and a deep understanding of the Reykjavík market are the cornerstones of our agency.'
                : 'Gagnsæi, óviðjafnanleg þjónusta og djúpur skilningur á markaðnum í Reykjavík eru hornsteinar fasteignasölunnar okkar.'}
            </p>
            
            <div className="stats-row" style={{ display: 'flex', gap: '2rem', marginTop: '2rem' }}>
              <div>
                <h3 className="display-2 text-primary">15+</h3>
                <p className="text-secondary">{language === 'en' ? 'Years Experience' : 'Ára Reynsla'}</p>
              </div>
              <div>
                <h3 className="display-2 text-primary">500+</h3>
                <p className="text-secondary">{language === 'en' ? 'Premium Sales' : 'Úrvalssölur'}</p>
              </div>
            </div>
          </div>
          
          <div className="about-image-placeholder">
            <div className="glass" style={{ width: '100%', height: '100%', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e2e8f0', backgroundImage: 'url(/hero_interior.png)', backgroundSize: 'cover', backgroundPosition: 'right' }}>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
