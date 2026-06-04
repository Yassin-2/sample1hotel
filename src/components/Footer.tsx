import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send, Check } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export const Footer: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const instagramImages = [
    '/images/hero1.jpg',
    '/images/hero2.jpg',
    '/images/hero3.jpg',
    '/images/about1.jpg',
    '/images/about2.jpg',
    '/images/room_deluxe.jpg'
  ];

  const usefulLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Rooms', path: '/rooms' },
    { name: 'Services', path: '/services' },
    { name: 'Photo Gallery', path: '/gallery' },
    { name: 'News & Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <footer className="bg-dark-950 text-gray-400 pt-16 border-t border-gray-900">
      
      {/* Top Newsletter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pb-12 border-b border-gray-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            <h3 className="font-serif text-white text-xl sm:text-2xl font-bold">Subscribe to Our Newsletter</h3>
            <p className="text-xs text-gray-500">Receive exclusive offers, seasonal promotions, and travel guides direct to your inbox.</p>
          </div>
          
          <div className="lg:col-span-7">
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3.5 pl-4 pr-10 focus:outline-none focus:border-gold-500 transition-colors"
                />
                <Mail size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-600" />
              </div>
              
              <button
                type="submit"
                className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-8 py-3.5 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 shrink-0 cursor-pointer"
              >
                {subscribed ? (
                  <>
                    <Check size={14} />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    <span>Subscribe</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="flex flex-col group">
              <span className="font-serif text-2xl font-semibold tracking-widest text-white group-hover:text-gold-500 transition-colors">
                ZANTE
              </span>
              <span className="text-[9px] tracking-[0.3em] text-gold-500 font-sans uppercase -mt-1">
                HOTEL & SPA
              </span>
            </Link>
            
            <p className="text-xs text-gray-500 leading-relaxed">
              Zante Hotel & Spa provides an unparalleled luxury experience on the beautiful shores of Zakynthos Island. Since 1992, we have combined timeless elegance, award-winning service, and high-quality accommodation to create unforgettable Greek holiday memories.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-dark-900 border border-gray-800 hover:border-gold-500 text-gray-400 hover:text-gold-500 flex items-center justify-center transition-all duration-300"><Facebook size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-dark-900 border border-gray-800 hover:border-gold-500 text-gray-400 hover:text-gold-500 flex items-center justify-center transition-all duration-300"><Twitter size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-dark-900 border border-gray-800 hover:border-gold-500 text-gray-400 hover:text-gold-500 flex items-center justify-center transition-all duration-300"><Instagram size={14} /></a>
              <a href="#" className="w-8 h-8 rounded-full bg-dark-900 border border-gray-800 hover:border-gold-500 text-gray-400 hover:text-gold-500 flex items-center justify-center transition-all duration-300"><Youtube size={14} /></a>
            </div>
          </div>

          {/* Column 2: Useful Links */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-serif text-white text-base font-bold relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-gold-500">
              Useful Links
            </h4>
            
            <ul className="space-y-2.5 text-xs">
              {usefulLinks.map((link, idx) => (
                <li key={idx}>
                  <Link 
                    to={link.path} 
                    className="hover:text-gold-500 transition-colors flex items-center space-x-1"
                  >
                    <span className="text-gold-500/70">›</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/dashboard" 
                  className="hover:text-gold-500 transition-colors flex items-center space-x-1"
                >
                  <span className="text-gold-500/70">›</span>
                  <span>My Bookings</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif text-white text-base font-bold relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-gold-500">
              Contact Info
            </h4>
            
            <ul className="space-y-3.5 text-xs">
              <li className="flex items-start space-x-3">
                <MapPin size={14} className="text-gold-500 shrink-0 mt-0.5" />
                <span className="text-gray-500 leading-relaxed">
                  Zante Beach Road, Laganas Bay, Zakynthos Island, 29100, Greece
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={14} className="text-gold-500 shrink-0" />
                <span className="text-gray-500">+30 26950 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={14} className="text-gold-500 shrink-0" />
                <span className="text-gray-500 hover:text-gold-500 transition-colors">
                  info@zantetheme.com
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Instagram Grid */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="font-serif text-white text-base font-bold relative pb-2.5 after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-gold-500">
              Instagram Feed
            </h4>
            
            <div className="grid grid-cols-3 gap-2">
              {instagramImages.map((img, idx) => (
                <Link 
                  key={idx} 
                  to="/gallery" 
                  className="relative overflow-hidden aspect-square group border border-gray-900"
                >
                  <img 
                    src={img} 
                    alt={`Instagram ${idx}`} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gold-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="bg-dark-900/40 py-6 border-t border-gray-900/50 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600">
          <p>© 2024 Zante Hotel & Resort. All Rights Reserved. Recreated with React & Tailwind.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Service</a>
            <span>|</span>
            <a href="#" className="hover:text-gold-500 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
