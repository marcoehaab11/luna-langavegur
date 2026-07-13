import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, CheckCircle, MessageCircle } from 'lucide-react';
import './LeadModal.css';

const LeadModal: React.FC = () => {
  const { t, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    phonePrefix: '+354',
    phone: '',
    email: '',
    service: '',
    date: '',
    city: '',
    message: '',
    honeypot: '' // Anti-spam
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-lead-modal', handleOpen);
    return () => window.removeEventListener('open-lead-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const reqMsg = language === 'en' ? 'Please fill this field' : 'Vinsamlegast fylltu út þennan reit';
    const invEmail = language === 'en' ? 'Invalid email format' : 'Ógilt netfang';
    const invPhone = language === 'en' ? 'Invalid phone format' : 'Ógilt símanúmer';

    if (!formData.fullName.trim()) newErrors.fullName = reqMsg;
    if (!formData.email.trim()) {
      newErrors.email = reqMsg;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = invEmail;
    }
    if (!formData.phone.trim()) {
      newErrors.phone = reqMsg;
    } else if (!/^\d{7,10}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      newErrors.phone = invPhone;
    }
    if (!formData.service) newErrors.service = reqMsg;
    if (!formData.date) newErrors.date = reqMsg;
    if (!formData.city.trim()) newErrors.city = reqMsg;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // Spam detected
    if (!validate()) return;

    setStatus('submitting');
    
    // Simulate API Call to Supabase & WhatsApp Webhook
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  const close = () => {
    setIsOpen(false);
    setTimeout(() => setStatus('idle'), 300);
  };

  const handleWhatsAppRedirect = () => {
    const defaultMsg = 'Hæ Luna, I just submitted a form and would like a faster response.';
    window.open(`https://wa.me/3548527572?text=${encodeURIComponent(defaultMsg)}`, '_blank');
  };

  return (
    <div className="modal-overlay animate-fade-in" onClick={close}>
      <div className="modal-content glass" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={close}><X size={24} /></button>
        
        {status === 'success' ? (
          <div className="modal-success text-center">
            <CheckCircle size={64} className="text-accent" style={{ margin: '0 auto 1rem' }} />
            <h2 className="display-2 text-primary">{language === 'en' ? 'Thank You!' : 'Takk!'}</h2>
            <p className="text-secondary" style={{ marginBottom: '2rem' }}>
              {language === 'en' 
                ? 'Your request has been received. An agent will contact you shortly.' 
                : 'Beiðni þín hefur verið móttekin. Ráðgjafi mun hafa samband fljótlega.'}
            </p>
            <button className="btn btn-accent" style={{ width: '100%', marginBottom: '1rem', display: 'flex', gap: '0.5rem' }} onClick={handleWhatsAppRedirect}>
              <MessageCircle size={20} />
              {language === 'en' ? 'Message us on WhatsApp now for a faster response' : 'Senda skilaboð á WhatsApp fyrir hraðari þjónustu'}
            </button>
            <button className="btn btn-outline" style={{ width: '100%' }} onClick={close}>
              {language === 'en' ? 'Close' : 'Loka'}
            </button>
          </div>
        ) : (
          <>
            <h2 className="modal-title">{language === 'en' ? 'Work with Us' : 'Vinna með okkur'}</h2>
            <form onSubmit={handleSubmit} className="modal-form">
              <input type="text" style={{ display: 'none' }} onChange={e => setFormData({...formData, honeypot: e.target.value})} />
              
              <div className="form-group">
                <label>{language === 'en' ? 'Full Name' : 'Fullt nafn'} *</label>
                <input 
                  type="text" 
                  value={formData.fullName} 
                  onChange={e => setFormData({...formData, fullName: e.target.value})} 
                  className={errors.fullName ? 'error' : ''}
                />
                {errors.fullName && <span className="error-text">{errors.fullName}</span>}
              </div>

              <div className="form-group">
                <label>{language === 'en' ? 'Email' : 'Netfang'} *</label>
                <input 
                  type="email" 
                  value={formData.email} 
                  onChange={e => setFormData({...formData, email: e.target.value})} 
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>{language === 'en' ? 'Phone' : 'Símanúmer'} *</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <select 
                    value={formData.phonePrefix} 
                    onChange={e => setFormData({...formData, phonePrefix: e.target.value})}
                    style={{ width: '100px' }}
                  >
                    <option value="+354">+354 (IS)</option>
                    <option value="+1">+1 (US)</option>
                    <option value="+44">+44 (UK)</option>
                  </select>
                  <input 
                    type="tel" 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})} 
                    className={errors.phone ? 'error' : ''}
                    style={{ flex: 1 }}
                  />
                </div>
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label>{language === 'en' ? 'Service of Interest' : 'Þjónusta sem óskað er eftir'} *</label>
                <select 
                  value={formData.service} 
                  onChange={e => setFormData({...formData, service: e.target.value})}
                  className={errors.service ? 'error' : ''}
                >
                  <option value="">{language === 'en' ? 'Select a service...' : 'Veldu þjónustu...'}</option>
                  <option value="selling">{language === 'en' ? 'Selling' : 'Selja'}</option>
                  <option value="buying">{language === 'en' ? 'Buying' : 'Kaupa'}</option>
                  <option value="renting">{language === 'en' ? 'Renting' : 'Leigja'}</option>
                  <option value="valuation">{language === 'en' ? 'Valuation' : 'Söluverðmat'}</option>
                  <option value="management">{language === 'en' ? 'Property Management' : 'Umsjón fasteigna'}</option>
                </select>
                {errors.service && <span className="error-text">{errors.service}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{language === 'en' ? 'Preferred Date' : 'Áskilin dagsetning'} *</label>
                  <input 
                    type="date" 
                    value={formData.date} 
                    onChange={e => setFormData({...formData, date: e.target.value})}
                    className={errors.date ? 'error' : ''}
                  />
                  {errors.date && <span className="error-text">{errors.date}</span>}
                </div>
                <div className="form-group">
                  <label>{language === 'en' ? 'City/Area' : 'Borg/Svæði'} *</label>
                  <input 
                    type="text" 
                    value={formData.city} 
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    className={errors.city ? 'error' : ''}
                  />
                  {errors.city && <span className="error-text">{errors.city}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>{language === 'en' ? 'Message/Notes' : 'Skilaboð/Athugasemdir'}</label>
                <textarea 
                  rows={3}
                  value={formData.message} 
                  onChange={e => setFormData({...formData, message: e.target.value})}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={status === 'submitting'}>
                {status === 'submitting' 
                  ? (language === 'en' ? 'Sending...' : 'Sendir...') 
                  : (language === 'en' ? 'Submit Request' : 'Senda Beiðni')}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default LeadModal;
