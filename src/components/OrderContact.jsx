import React, { useState } from 'react';
import './OrderContact.css';
import { useLanguage } from '../context/LanguageContext';

const OrderContact = () => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const waNumber = '6289699157788';
    const waMessage = `Halo Baymagg!%0A%0ANama: ${encodeURIComponent(name)}%0APesan: ${encodeURIComponent(message)}`;
    const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <div className="contact-info">
          <h2 className="section-title">{t.contact.title1}<span className="text-gradient">{t.contact.title2}</span></h2>
          <p className="contact-desc">
            {t.contact.desc}
          </p>
          <div className="info-items">
            <div className="info-item">
              <h4>{t.contact.call}</h4>
              <p>+62 896-9915-7788</p>
            </div>
            <div className="info-item">
              <h4>{t.contact.location}</h4>
              <p>{t.contact.address}</p>
            </div>
          </div>
          <div className="map-wrapper" style={{ marginTop: '2rem' }}>
            <iframe 
              src="https://maps.google.com/maps?q=-8.200105701458703,113.53920628821399&z=15&output=embed" 
              width="100%" 
              height="250" 
              style={{ border: 0, borderRadius: '0.5rem' }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Baymagg Location Map"
            ></iframe>
          </div>
        </div>
        
        <div className="contact-form-wrapper glass">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">{t.contact.formName}</label>
              <input 
                type="text" 
                id="name" 
                placeholder="John Doe" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">{t.contact.formMessage}</label>
              <textarea 
                id="message" 
                rows="4" 
                placeholder="..." 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary submit-btn">
              <span className="wa-icon">💬</span> {t.contact.btnSubmit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default OrderContact;
