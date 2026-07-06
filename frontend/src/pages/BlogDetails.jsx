import React from 'react';
import { useParams, Link } from 'react-router-dom';

const BlogDetails = () => {
  const { id } = useParams();

  return (
    <div className="py-24 max-w-3xl mx-auto px-6">
      <Link to="/blog" className="text-sm font-bold text-slate-500 hover:text-black dark:hover:text-white mb-8 inline-block">
        ← Back to Journal
      </Link>
      
      <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
        <span>Oct 12, 2026</span>
        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
        <span>5 min read</span>
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">The Art of Minimalism in Fashion (Post {id})</h1>
      
      <div className="bg-slate-100 dark:bg-slate-800 aspect-video rounded-2xl mb-12"></div>
      
      <div className="prose prose-lg dark:prose-invert prose-slate">
        <p>Minimalism is not about having less; it's about making room for more of what matters. In the realm of fashion, this translates to curating a wardrobe built on versatility, quality, and timeless design.</p>
        
        <h2>The Core Principles</h2>
        <p>When selecting pieces, we focus on neutral palettes and adaptable silhouettes. A well-tailored white shirt or a perfectly cut pair of trousers can serve as the foundation for dozens of different looks.</p>
        
        <blockquote>
          "Simplicity is the ultimate sophistication." — Leonardo da Vinci
        </blockquote>
        
        <h2>Quality Over Quantity</h2>
        <p>Instead of constantly chasing fast-fashion trends, investing in high-quality materials ensures that your clothes last longer and look better over time. This sustainable approach is at the core of everything we do at Lumina.</p>
      </div>
    </div>
  );
};

export default BlogDetails;