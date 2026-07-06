import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-9xl font-bold text-slate-200 dark:text-slate-800">404</h1>
      <h2 className="text-3xl font-bold mt-4 mb-2">Page Not Found</h2>
      <p className="text-slate-500 mb-8 max-w-md">The page you are looking for doesn't exist or has been moved.</p>
      <Link to="/" className="bg-black text-white px-8 py-3 font-semibold rounded-full hover:bg-slate-800 transition-colors">
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;