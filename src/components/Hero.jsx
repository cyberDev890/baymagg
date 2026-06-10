import React from 'react';
import './Hero.css';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <span className="badge glass animate-fade-in">{t.hero.badge}</span>
        <h1 className="hero-title animate-fade-in" style={{ animationDelay: '0.2s' }}>
          {t.hero.title} <span className="text-gradient">{t.hero.title2}</span>
        </h1>
        <p className="hero-subtitle animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {t.hero.subtitle}
        </p>
        <div className="hero-buttons animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a href="#products" className="btn-primary">{t.hero.btnPrimary}</a>
          <a href="#export" className="btn-outline">{t.hero.btnOutline}</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
