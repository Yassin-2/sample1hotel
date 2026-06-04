import React from 'react';
import { Link } from 'react-router-dom';

interface Breadcrumb {
  label: string;
  link?: string;
}

interface PageHeaderProps {
  title: string;
  breadcrumbs: Breadcrumb[];
  bgImage?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  breadcrumbs, 
  bgImage = '/images/hero2.jpg' 
}) => {
  return (
    <div className="relative h-[35vh] sm:h-[40vh] w-full flex items-center justify-center bg-black overflow-hidden pt-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-55"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/40 via-dark-950/60 to-dark-950/80" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 space-y-3 mt-4">
        <h1 className="font-serif text-white text-3xl sm:text-4xl md:text-5xl font-bold tracking-wide">
          {title}
        </h1>
        
        {/* Breadcrumbs */}
        <nav className="flex justify-center items-center space-x-2.5 text-xs font-sans font-semibold uppercase tracking-wider">
          <Link to="/" className="text-gray-300 hover:text-gold-500 transition-colors">
            Home
          </Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <span className="text-gold-500">/</span>
              {crumb.link ? (
                <Link to={crumb.link} className="text-gray-300 hover:text-gold-500 transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-gold-500">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};
