import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="container navbar-container">
        <a href="#" className="logo">
          <img src="/logo-baymagg.png" alt="Baymagg" className="logo-img" />
          <span className="logo-text text-gradient">Baymagg</span>
        </a>

        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <li><a href="#about" onClick={closeMenu}>{t.navbar.about}</a></li>
          <li><a href="#products" onClick={closeMenu}>{t.navbar.products}</a></li>
          <li><a href="#export" onClick={closeMenu}>{t.navbar.export}</a></li>
          <li>
            <button onClick={toggleLanguage} className="lang-btn glass">
              {language === 'id' ? 'ID / EN' : 'EN / ID'}
            </button>
          </li>
          <li><a href="#contact" className="btn-primary" onClick={closeMenu}>{t.navbar.order}</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
