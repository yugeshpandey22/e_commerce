import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="bg-brand-beige border-b border-brand-sand sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link to="/" className="text-3xl font-serif font-bold text-brand-brown tracking-wide">
          Amadika
        </Link>
        <div className="hidden md:flex gap-10 font-sans text-sm uppercase tracking-widest text-brand-brown/80 font-medium">
          <Link to="/" className="hover:text-brand-gold transition-colors">Home</Link>
          <Link to="/about" className="hover:text-brand-gold transition-colors">About</Link>
          <Link to="/portfolio" className="hover:text-brand-gold transition-colors">Shop</Link>
          <Link to="/blog" className="hover:text-brand-gold transition-colors">Journal</Link>
          <Link to="/contact" className="hover:text-brand-gold transition-colors">Contact</Link>
        </div>
        <div className="flex gap-6 items-center text-brand-brown">
          <button className="hover:text-brand-gold transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className="hover:text-brand-gold transition-colors relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
            <span className="absolute -top-1 -right-1 bg-brand-gold text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">2</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
