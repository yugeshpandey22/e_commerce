import React from 'react';

const Portfolio = () => {
  return (
    <div className="pt-12 pb-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">Our Portfolio</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Explore our previous collections and design studies.</p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="group cursor-pointer">
            <div className="bg-slate-100 dark:bg-slate-800 aspect-[4/3] rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-bold tracking-widest uppercase border-b-2 border-white pb-1">View Project</span>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="font-bold text-lg">Collection {item}</h3>
              <p className="text-slate-500 text-sm">Fall / Winter 202{item}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;