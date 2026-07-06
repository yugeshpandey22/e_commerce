import React from 'react';
import AboutSection from '../components/sections/About';
import Testimonials from '../components/sections/Testimonials';

const AboutPage = () => {
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen">
      {/* Page Hero */}
      <div className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-500/20 blur-[120px] rounded-full"></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white mb-6">
            Designing the <br className="hidden md:block"/> Future of Essentials.
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 font-light max-w-2xl mx-auto">
            We are a collective of designers, engineers, and visionaries committed to redefining what you carry every day.
          </p>
        </div>
      </div>

      <AboutSection />
      
      {/* Team Section (New) */}
      <section className="py-24 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-slate-900 dark:text-white">Meet The Visionaries</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group">
                <div className="w-48 h-48 mx-auto rounded-full bg-slate-200 dark:bg-slate-800 mb-6 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-pink-500 opacity-20 group-hover:opacity-50 transition-opacity"></div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">Founder Name</h3>
                <p className="text-slate-500 dark:text-pink-400 text-sm font-bold uppercase tracking-widest">Co-Founder & CEO</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />
    </div>
  );
};

export default AboutPage;