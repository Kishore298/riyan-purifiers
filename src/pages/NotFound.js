import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <div className="pt-28 pb-24 min-h-[70vh] flex items-center justify-center bg-bg px-4">
      <SEO
        title="Page Not Found | Riyan Purifiers Chennai"
        description="The page you requested could not be found. Explore Riyan Purifiers RO water purifiers and services in Chennai."
        path="/404"
        robots="noindex, nofollow"
      />
      <div className="glass-panel p-8 md:p-12 max-w-lg w-full text-center">
        <p className="text-primary font-bold tracking-widest uppercase mb-2">404 Error</p>
        <h1 className="text-3xl md:text-4xl font-extrabold text-text mb-4">Page Not Found</h1>
        <p className="text-gray-600 mb-8">
          The page you are looking for might have been moved or does not exist.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="bg-primary hover:bg-primary-light text-white font-bold py-3 px-6 rounded-full shadow-lg shadow-primary/30 transition-all inline-flex items-center gap-2"
          >
            <HomeIcon size={18} />
            Back to Home
          </Link>
          <Link
            to="/catalogue"
            className="glass-panel hover:bg-white text-text font-bold py-3 px-6 rounded-full transition-all inline-flex items-center gap-2"
          >
            View Catalogue
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
