import React from 'react';
import Header from '../components/Header';
import ProductCarousel from '../components/ProductCarousel';
import SpecialOffers from '../components/SpecialOffers';
import Footer from '../components/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <Header />
      <main>
        <ProductCarousel />
        <SpecialOffers />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;