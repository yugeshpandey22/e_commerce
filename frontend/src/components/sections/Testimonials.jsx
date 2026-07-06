import React from 'react';

const Testimonials = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="flex justify-center gap-1 mb-8 text-pink-500">
          {'★★★★★'.split('').map((star, i) => <span key={i} className="text-2xl">{star}</span>)}
        </div>
        <blockquote className="text-3xl md:text-5xl font-medium leading-tight mb-12">
          "The quality of these products is absolutely unmatched. The minimalist design perfectly fits my lifestyle, and the customer service was phenomenal."
        </blockquote>
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 bg-slate-800 rounded-full"></div>
          <div className="text-left">
            <div className="font-bold">Sarah Jenkins</div>
            <div className="text-slate-400 text-sm">Verified Buyer</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;