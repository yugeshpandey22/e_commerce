import React from 'react';

const Services = () => {
  const services = [
    {
      icon: '🚚',
      title: 'Free Fast Shipping',
      desc: 'Enjoy free and fast delivery on all orders over $100 worldwide.'
    },
    {
      icon: '🔄',
      title: '30-Day Returns',
      desc: 'Not satisfied? Return it within 30 days for a full, hassle-free refund.'
    },
    {
      icon: '🛡️',
      title: 'Secure Checkout',
      desc: 'Your payment information is encrypted and processed securely.'
    },
    {
      icon: '💬',
      title: '24/7 Support',
      desc: 'Our customer support team is always here to help you out.'
    }
  ];

  return (
    <section className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Why Shop With Us?</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">We provide the best shopping experience from start to finish.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:-translate-y-1 transition-transform">
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;