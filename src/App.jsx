import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Products from './components/Products';
import ExportInfo from './components/ExportInfo';
import OrderContact from './components/OrderContact';
import Footer from './components/Footer';
import { LanguageProvider } from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Products />
      <ExportInfo />
      <OrderContact />
      <Footer />
    </div>
    </LanguageProvider>
  );
}

export default App;
