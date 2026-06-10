import React from 'react';
import './About.css';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="about-section">
      <div className="container about-container">
        <div className="about-content">
          <h2 className="section-title">{t.about.title1}<span className="text-gradient">{t.about.title2}</span></h2>
          <p className="about-text">
            {t.about.desc}
          </p>
          <div className="features">
            <div className="feature-item glass">
              <h3>{t.about.feature1}</h3>
              <p>{t.about.feature1Desc}</p>
            </div>
            <div className="feature-item glass">
              <h3>{t.about.feature2}</h3>
              <p>{t.about.feature2Desc}</p>
            </div>
            <div className="feature-item glass">
              <h3>{t.about.feature3}</h3>
              <p>{t.about.feature3Desc}</p>
            </div>
          </div>
        </div>
        <div className="about-image">
          <div className="image-wrapper glass">
             <img src="/maggot-kering.jpg" alt="Peternakan Maggot BSF" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
