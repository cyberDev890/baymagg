import React from 'react';
import './Products.css';
import { useLanguage } from '../context/LanguageContext';

const productsData = [
  {
    id: 1,
    image: '/maggot-kering.jpg'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 4,
    image: '/kasgot.jpg'
  }
];

const Products = () => {
  const { t } = useLanguage();

  return (
    <section id="products" className="products-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">{t.products.title1}<span className="text-gradient">{t.products.title2}</span></h2>
          <p className="section-subtitle">{t.products.subtitle}</p>
        </div>
        
        <div className="products-grid">
          {productsData.map(product => (
            <div key={product.id} className="product-card glass">
              <div className="product-image">
                <img src={product.image} alt={t.products.items[product.id].name} />
              </div>
              <div className="product-info">
                <h3>{t.products.items[product.id].name}</h3>
                <p>{t.products.items[product.id].desc}</p>
                <a href="#contact" className="btn-outline product-btn">{t.products.inquire}</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
