import React from 'react';
import ServicesSection from '../components/sections/Services';
import FAQ from '../components/sections/FAQ';

const ServicesPage = () => {
  return (
    <div className="pt-12">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h1 className="text-5xl font-bold mb-4">Our Services</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Everything we offer to ensure the best customer experience.</p>
      </div>
      <ServicesSection />
      <FAQ />
    </div>
  );
};

export default ServicesPage;