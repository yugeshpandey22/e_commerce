import React from 'react';

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      name: 'Classic Leather Folio',
      price: '₹ 4,999',
      image: '/bag.png',
      category: 'Home Decor'
    },
    {
      id: 2,
      name: 'Vintage Desk Organizer',
      price: '₹ 3,499',
      image: '/sneaker.png', // Using existing images as placeholders
      category: 'Accessories'
    },
    {
      id: 3,
      name: 'Premium Watch Box',
      price: '₹ 8,999',
      image: '/watch.png',
      category: 'Luxury Cases'
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-brand-brown mb-4">Curated Selection</h2>
          <div className="w-16 h-[1px] bg-brand-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="aspect-[4/5] bg-brand-beige mb-6 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button className="bg-white text-brand-brown px-8 py-3 uppercase tracking-widest text-xs font-bold hover:bg-brand-brown hover:text-white transition-colors shadow-lg">
                    Quick View
                  </button>
                </div>
              </div>
              <div className="text-center">
                <span className="text-xs text-brand-gold uppercase tracking-widest block mb-2">{product.category}</span>
                <h3 className="font-serif text-xl text-brand-brown mb-2 group-hover:text-brand-gold transition-colors">{product.name}</h3>
                <span className="font-sans text-brand-brown/80">{product.price}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="/portfolio" className="inline-block border-b border-brand-brown text-brand-brown pb-1 font-sans font-medium uppercase tracking-widest hover:text-brand-gold hover:border-brand-gold transition-colors">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
