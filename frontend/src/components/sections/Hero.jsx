import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="bg-brand-beige py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="uppercase tracking-[0.2em] text-brand-gold font-bold text-sm mb-6 block">Premium Leather Accessories</span>
            <h1 className="text-5xl md:text-7xl font-serif text-brand-brown leading-tight mb-8">
              Believe In <br/><span className="italic text-brand-gold">Quality.</span>
            </h1>
            <p className="text-brand-brown/70 text-lg mb-10 max-w-md font-light leading-relaxed">
              Explore our curated collection of luxury home decor and handcrafted leather accessories designed to elevate your everyday living spaces.
            </p>
            <Link to="/portfolio" className="inline-block border border-brand-brown text-brand-brown px-10 py-4 font-sans font-medium uppercase tracking-widest hover:bg-brand-brown hover:text-white transition-colors duration-300">
              Shop The Collection
            </Link>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-brand-sand overflow-hidden relative shadow-xl">
              <img src="/hero.png" alt="Luxury Leather Decor" className="w-full h-full object-cover" />
            </div>
            {/* Subtle decorative box */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 border-l border-b border-brand-gold -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
