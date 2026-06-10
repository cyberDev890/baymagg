import React from 'react';
import './Footer.css';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <h2 className="logo text-gradient">Baymagg</h2>
            <p>{t.footer.desc}</p>
          </div>
          <div className="footer-links">
            <h3>{t.footer.links}</h3>
            <ul>
              <li><a href="#home">{t.footer.home}</a></li>
              <li><a href="#about">{t.navbar.about}</a></li>
              <li><a href="#products">{t.navbar.products}</a></li>
              <li><a href="#export">{t.navbar.export}</a></li>
            </ul>
          </div>
          <div className="footer-social">
            <h3>{t.footer.connect}</h3>
            <div className="social-icons">
              <a href="#" aria-label="LinkedIn" className="glass">IN</a>
              <a href="#" aria-label="Instagram" className="glass">IG</a>
              <a href="#" aria-label="Facebook" className="glass">FB</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Baymagg. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
