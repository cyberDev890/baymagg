import React from 'react';
import './ExportInfo.css';
import { useLanguage } from '../context/LanguageContext';

const ExportInfo = () => {
  const { t } = useLanguage();

  return (
    <section id="export" className="export-section">
      <div className="container">
        <div className="export-content glass">
          <div className="export-text">
            <h2>{t.export.title1}<span className="text-gradient">{t.export.title2}</span></h2>
            <p>
              {t.export.desc}
            </p>
            <ul className="export-list">
              <li>✔️ {t.export.list1}</li>
              <li>✔️ {t.export.list2}</li>
              <li>✔️ {t.export.list3}</li>
              <li>✔️ {t.export.list4}</li>
            </ul>
            <a href="#contact" className="btn-primary">{t.export.btn}</a>
          </div>
          <div className="export-stats">
            <div className="stat-box">
              <h3>10+</h3>
              <p>{t.export.stat1}</p>
            </div>
            <div className="stat-box">
              <h3>500+</h3>
              <p>{t.export.stat2}</p>
            </div>
            <div className="stat-box">
              <h3>100%</h3>
              <p>{t.export.stat3}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExportInfo;
