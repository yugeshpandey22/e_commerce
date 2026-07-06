import React from 'react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const posts = [
    { id: 1, title: 'The Art of Minimalism in Fashion', date: 'Oct 12, 2026', read: '5 min read' },
    { id: 2, title: 'Sustainable Materials We Love', date: 'Sep 28, 2026', read: '4 min read' },
    { id: 3, title: 'Building a Timeless Wardrobe', date: 'Sep 15, 2026', read: '7 min read' }
  ];

  return (
    <div className="pt-12 pb-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4">The Journal</h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto">Thoughts on design, lifestyle, and modern aesthetics.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {posts.map((post) => (
          <article key={post.id} className="group cursor-pointer">
            <Link to={`/blog/${post.id}`}>
              <div className="bg-slate-100 dark:bg-slate-800 aspect-video rounded-2xl mb-6"></div>
              <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span>{post.read}</span>
              </div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-pink-500 transition-colors">{post.title}</h2>
              <p className="text-slate-600 dark:text-slate-400">Discover our latest insights into maintaining a minimalist lifestyle without sacrificing elegance.</p>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;