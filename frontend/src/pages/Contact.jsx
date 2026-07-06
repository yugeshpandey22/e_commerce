import React from 'react';

const ContactPage = () => {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-5xl font-bold mb-6">Get in Touch</h1>
          <p className="text-slate-500 text-lg mb-8">
            Have questions about our products, support, or anything else? We'd love to hear from you.
          </p>
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg">Email</h3>
              <p className="text-slate-500">support@lumina.com</p>
            </div>
            <div>
              <h3 className="font-bold text-lg">Phone</h3>
              <p className="text-slate-500">+1 (555) 123-4567</p>
            </div>
            <div>
              <h3 className="font-bold text-lg">Address</h3>
              <p className="text-slate-500">123 Design Avenue<br/>Creative District, NY 10001</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-8 rounded-2xl shadow-sm">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold mb-2">Name</label>
              <input type="text" className="w-full border border-slate-300 dark:border-slate-700 rounded-lg p-3 bg-slate-50 dark:bg-slate-800" placeholder="John Doe" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Email</label>
              <input type="email" className="w-full border border-slate-300 dark:border-slate-700 rounded-lg p-3 bg-slate-50 dark:bg-slate-800" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Message</label>
              <textarea rows="4" className="w-full border border-slate-300 dark:border-slate-700 rounded-lg p-3 bg-slate-50 dark:bg-slate-800" placeholder="How can we help?"></textarea>
            </div>
            <button type="button" className="w-full bg-black dark:bg-white text-white dark:text-black py-4 font-bold rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;