import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Bath, Bed, Square } from 'lucide-react';
import './Listings.css';

interface Property {
  id: number;
  titleEn: string;
  titleIs: string;
  price: number;
  type: string;
  location: string;
  beds: number;
  baths: number;
  sqm: number;
  image: string;
}

const DUMMY_PROPERTIES: Property[] = [
  {
    id: 1,
    titleEn: 'Modern Villa in Garðabær',
    titleIs: 'Nútímaleg Einbýlishús í Garðabæ',
    price: 150000000,
    type: 'villa',
    location: 'Garðabær',
    beds: 4,
    baths: 3,
    sqm: 250,
    image: '/property_1.png'
  },
  {
    id: 2,
    titleEn: 'Luxury Penthouse on Laugavegur',
    titleIs: 'Lúxus Þakíbúð við Laugaveg',
    price: 120000000,
    type: 'apartment',
    location: 'Reykjavík',
    beds: 2,
    baths: 2,
    sqm: 120,
    image: '/property_2.png'
  },
  {
    id: 3,
    titleEn: 'Seaside Apartment in Kópavogur',
    titleIs: 'Sjávaríbúð í Kópavogi',
    price: 85000000,
    type: 'apartment',
    location: 'Kópavogur',
    beds: 3,
    baths: 1,
    sqm: 105,
    image: '/property_2.png'
  },
  {
    id: 4,
    titleEn: 'Minimalist House in Seltjarnarnes',
    titleIs: 'Lágmarkshús á Seltjarnarnesi',
    price: 180000000,
    type: 'house',
    location: 'Seltjarnarnes',
    beds: 5,
    baths: 3,
    sqm: 300,
    image: '/property_1.png'
  }
];

const formatPrice = (price: number) => {
  return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " ISK";
};

const Listings: React.FC = () => {
  const { language } = useLanguage();
  const [filterType, setFilterType] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');

  const filtered = DUMMY_PROPERTIES.filter(p => {
    if (filterType !== 'all' && p.type !== filterType) return false;
    if (filterLocation !== 'all' && p.location !== filterLocation) return false;
    return true;
  });

  return (
    <div className="section container animate-fade-in" style={{ marginTop: '80px', minHeight: '100vh' }}>
      <div className="listings-header text-center">
        <h1 className="display-2">{language === 'en' ? 'Exclusive Listings' : 'Einstakar Eignir'}</h1>
        <p className="text-secondary">
          {language === 'en' 
            ? 'Discover the finest real estate in Iceland, curated for your sophisticated taste.' 
            : 'Uppgötvaðu bestu fasteignir á Íslandi, valdar fyrir þinn fágaða smekk.'}
        </p>
      </div>

      <div className="filters-bar glass">
        <div className="filter-group">
          <label>{language === 'en' ? 'Property Type' : 'Tegund Eignar'}</label>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="all">{language === 'en' ? 'All Types' : 'Allar tegundir'}</option>
            <option value="apartment">{language === 'en' ? 'Apartments' : 'Íbúðir'}</option>
            <option value="house">{language === 'en' ? 'Houses' : 'Einbýlishús'}</option>
            <option value="villa">{language === 'en' ? 'Villas' : 'Villur'}</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>{language === 'en' ? 'Location' : 'Staðsetning'}</label>
          <select value={filterLocation} onChange={e => setFilterLocation(e.target.value)}>
            <option value="all">{language === 'en' ? 'All Locations' : 'Allar staðsetningar'}</option>
            <option value="Reykjavík">Reykjavík</option>
            <option value="Garðabær">Garðabær</option>
            <option value="Kópavogur">Kópavogur</option>
            <option value="Seltjarnarnes">Seltjarnarnes</option>
          </select>
        </div>
      </div>

      <div className="listings-grid">
        {filtered.length > 0 ? filtered.map(property => (
          <div key={property.id} className="property-card">
            <div className="property-image-wrapper">
              <img src={property.image} alt={property.titleEn} className="property-image" />
              <div className="property-price">{formatPrice(property.price)}</div>
            </div>
            <div className="property-details">
              <h3>{language === 'en' ? property.titleEn : property.titleIs}</h3>
              <p className="property-location"><MapPin size={16} /> {property.location}</p>
              
              <div className="property-specs">
                <span><Bed size={16} /> {property.beds} {language === 'en' ? 'Beds' : 'Rúm'}</span>
                <span><Bath size={16} /> {property.baths} {language === 'en' ? 'Baths' : 'Bað'}</span>
                <span><Square size={16} /> {property.sqm} m²</span>
              </div>
              
              <button className="btn btn-outline" style={{ width: '100%', marginTop: '1rem' }} onClick={() => window.dispatchEvent(new Event('open-lead-modal'))}>
                {language === 'en' ? 'Contact Agent' : 'Hafa samband við sölumann'}
              </button>
            </div>
          </div>
        )) : (
          <div className="no-results text-center">
            <p>{language === 'en' ? 'No properties found matching your criteria.' : 'Engar eignir fundust sem passa við leitarskilyrði.'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listings;
