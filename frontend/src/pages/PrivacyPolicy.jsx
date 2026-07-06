import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="py-24 max-w-3xl mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-lg dark:prose-invert prose-slate">
        <p>Last updated: October 2026</p>
        
        <h2>1. Information We Collect</h2>
        <p>We collect information that you provide directly to us, including when you create an account, make a purchase, or contact our customer support. This may include your name, email address, shipping address, and payment information.</p>
        
        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to process your orders, communicate with you about products and offers, and improve our services.</p>
        
        <h2>3. Data Security</h2>
        <p>We implement industry-standard security measures to protect your personal information from unauthorized access or disclosure.</p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;