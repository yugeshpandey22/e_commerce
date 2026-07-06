import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'Do you ship internationally?',
      a: 'Yes, we ship to over 100 countries worldwide. Shipping costs are calculated at checkout based on your location.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 30-day hassle-free return policy. If you are not completely satisfied with your purchase, you can return it for a full refund.'
    },
    {
      q: 'Are your products ethically made?',
      a: 'Absolutely. We partner with ethical factories and ensure fair wages and safe working conditions for all workers involved in our supply chain.'
    }
  ];

  return (
    <section className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <button 
                className="w-full text-left p-6 font-bold flex justify-between items-center bg-slate-50 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                {faq.q}
                <span className="text-xl">{openIndex === index ? '−' : '+'}</span>
              </button>
              {openIndex === index && (
                <div className="p-6 text-slate-600 dark:text-slate-400 leading-relaxed bg-white dark:bg-slate-900">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;