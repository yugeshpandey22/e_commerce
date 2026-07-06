import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-brand-brown text-brand-beige pt-20 pb-10 border-t-4 border-brand-gold mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 pr-8">
            <Link to="/" className="text-4xl font-serif font-bold text-white mb-6 inline-block">
              Amadika.
            </Link>
            <p className="text-brand-beige/70 leading-relaxed max-w-sm mb-8 font-light">
              Elevating everyday living with handcrafted luxury leather accessories and premium home decor.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-beige/20 flex items-center justify-center text-brand-beige hover:bg-brand-gold hover:border-brand-gold transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-beige/20 flex items-center justify-center text-brand-beige hover:bg-brand-gold hover:border-brand-gold transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Links: Shop */}
          <div>
            <h4 className="font-serif text-brand-gold mb-6 text-xl">Shop</h4>
            <ul className="space-y-3 font-sans font-light">
              <li><Link to="/portfolio" className="text-brand-beige/70 hover:text-white transition-colors">Home Decor</Link></li>
              <li><Link to="/portfolio" className="text-brand-beige/70 hover:text-white transition-colors">Leather Goods</Link></li>
              <li><Link to="/portfolio" className="text-brand-beige/70 hover:text-white transition-colors">Accessories</Link></li>
              <li><Link to="/portfolio" className="text-brand-beige/70 hover:text-white transition-colors">Gifts</Link></li>
            </ul>
          </div>

          {/* Links: Company */}
          <div>
            <h4 className="font-serif text-brand-gold mb-6 text-xl">Discover</h4>
            <ul className="space-y-3 font-sans font-light">
              <li><Link to="/about" className="text-brand-beige/70 hover:text-white transition-colors">Our Heritage</Link></li>
              <li><Link to="/blog" className="text-brand-beige/70 hover:text-white transition-colors">Journal</Link></li>
              <li><Link to="/contact" className="text-brand-beige/70 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Links: Support */}
          <div>
            <h4 className="font-serif text-brand-gold mb-6 text-xl">Support</h4>
            <ul className="space-y-3 font-sans font-light">
              <li><Link to="/services" className="text-brand-beige/70 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/services" className="text-brand-beige/70 hover:text-white transition-colors">Shipping Returns</Link></li>
              <li><Link to="/privacy-policy" className="text-brand-beige/70 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-brand-beige/70 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-brand-beige/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-brand-beige/50 font-light">
          <p>© 2026 Amadika. All rights reserved.</p>
          <div className="flex gap-6">
            <span>INR (₹)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
