import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section className="py-24 bg-brand-beige">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-square bg-white p-4 shadow-sm relative z-10">
              <img src="/about_craft.png" alt="Craftsmanship" className="w-full h-full object-cover" />
            </div>
            {/* Decorative Offset Box */}
            <div className="absolute -top-6 -right-6 w-full h-full border border-brand-gold -z-10 hidden md:block"></div>
          </div>
          
          <div className="order-1 md:order-2 md:pl-10">
            <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-6 leading-tight">
              A Legacy of <br/><span className="italic text-brand-gold">Craftsmanship</span>
            </h2>
            <div className="w-12 h-[1px] bg-brand-gold mb-8"></div>
            <p className="text-brand-brown/80 font-sans text-lg mb-6 leading-relaxed">
              Every piece in our collection is meticulously crafted by skilled artisans who understand that true luxury lies in the details. We source only the finest sustainable materials to create products that age beautifully over time.
            </p>
            <p className="text-brand-brown/80 font-sans text-lg mb-10 leading-relaxed">
              Our philosophy is simple: create timeless essentials that bring elegance and utility into your everyday life.
            </p>
            <Link to="/about" className="inline-block border-b border-brand-brown text-brand-brown pb-1 font-sans font-medium uppercase tracking-widest hover:text-brand-gold hover:border-brand-gold transition-colors">
              Discover Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;