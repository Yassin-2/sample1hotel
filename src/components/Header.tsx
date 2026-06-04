import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Phone, Mail, Facebook, Twitter, Instagram, Globe, Menu, X, Calendar, UserCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { roomsData } from '../data/hotelData';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('EN');
  const [isLangOpen, setIsLangOpen] = useState(false);
  
  const { savedBookings, setBookingStep, setActiveBookingRoom } = useBooking();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const menuItems = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'News', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleBookNow = () => {
    setActiveBookingRoom(roomsData[2]); // Deluxe Room pre-select
    setBookingStep('room_details');
    navigate('/booking');
  };

  const handleMyBookings = () => {
    navigate('/dashboard');
  };

  const activeBookingsCount = savedBookings.filter(b => b.status === 'confirmed').length;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-dark-950 text-gray-300 text-xs py-2.5 px-4 sm:px-8 border-b border-gray-800/50 flex justify-between items-center transition-all duration-300 z-50 relative">
        <div className="flex items-center space-x-6">
          <a href="tel:+302695012345" className="flex items-center space-x-1.5 hover:text-gold-500 transition-colors">
            <Phone size={13} className="text-gold-500" />
            <span>+30 26950 12345</span>
          </a>
          <a href="mailto:info@zantetheme.com" className="hidden sm:flex items-center space-x-1.5 hover:text-gold-500 transition-colors">
            <Mail size={13} className="text-gold-500" />
            <span>info@zantetheme.com</span>
          </a>
        </div>
        
        <div className="flex items-center space-x-6">
          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-3.5 border-r border-gray-800 pr-5">
            <a href="#" className="hover:text-gold-500 transition-colors"><Facebook size={13} /></a>
            <a href="#" className="hover:text-gold-500 transition-colors"><Twitter size={13} /></a>
            <a href="#" className="hover:text-gold-500 transition-colors"><Instagram size={13} /></a>
          </div>
          
          {/* My Bookings Link */}
          <button 
            onClick={handleMyBookings}
            className="flex items-center space-x-1.5 hover:text-gold-500 transition-colors relative cursor-pointer font-semibold uppercase tracking-wider text-[10px]"
          >
            <UserCheck size={14} className="text-gold-500" />
            <span>My Bookings</span>
            {activeBookingsCount > 0 && (
              <span className="absolute -top-2 -right-3.5 bg-gold-500 text-dark-950 text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {activeBookingsCount}
              </span>
            )}
          </button>
          
          {/* Language Selector */}
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center space-x-1 hover:text-gold-500 transition-colors cursor-pointer"
            >
              <Globe size={13} className="text-gold-500" />
              <span>{language}</span>
            </button>
            {isLangOpen && (
              <div className="absolute right-0 mt-2 bg-dark-900 border border-gray-800 rounded shadow-xl py-1 w-20 z-50 animate-fadeIn">
                {['EN', 'GR', 'DE', 'IT', 'RU'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setLanguage(lang);
                      setIsLangOpen(false);
                    }}
                    className="block w-full text-left px-3 py-1 hover:bg-gold-500 hover:text-dark-950 transition-colors text-xs cursor-pointer"
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`w-full z-40 transition-all duration-300 ${
        isSticky 
          ? 'fixed top-0 left-0 bg-dark-950/95 backdrop-blur-md py-3 shadow-lg border-b border-gray-800/30' 
          : 'absolute top-10 left-0 bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center group">
            <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-widest text-white group-hover:text-gold-500 transition-colors">
              ZANTE
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] text-gold-500 font-sans uppercase -mt-1">
              HOTEL & SPA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`font-sans text-xs font-bold tracking-wider uppercase transition-colors py-2 relative group ${
                  location.pathname === item.path ? 'text-gold-500' : 'text-white hover:text-gold-500'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-gold-500 transition-all duration-300 ${
                  location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center space-x-4">
            <button
              onClick={handleBookNow}
              className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-none transition-all duration-300 shadow-md flex items-center space-x-2 cursor-pointer"
            >
              <Calendar size={14} />
              <span>Book Online</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-white hover:text-gold-500 transition-colors p-1 cursor-pointer"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-dark-950 z-50 flex flex-col justify-center items-center animate-fadeIn">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-gold-500 transition-colors cursor-pointer"
          >
            <X size={28} />
          </button>
          
          {/* Logo */}
          <div className="mb-10 text-center">
            <span className="font-serif text-3xl font-semibold tracking-widest text-white">
              ZANTE
            </span>
            <div className="text-[10px] tracking-[0.3em] text-gold-500 font-sans uppercase -mt-1">
              HOTEL & SPA
            </div>
          </div>

          <nav className="flex flex-col space-y-6 text-center mb-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-serif text-lg tracking-wider transition-colors ${
                  location.pathname === item.path ? 'text-gold-500' : 'text-white hover:text-gold-500'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col space-y-4 w-64">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleBookNow();
              }}
              className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3.5 text-center transition-colors cursor-pointer"
            >
              Book Online
            </button>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleMyBookings();
              }}
              className="border border-gold-500/50 text-gold-500 hover:bg-gold-500/10 font-sans text-xs font-bold tracking-widest uppercase py-3.5 text-center transition-colors cursor-pointer"
            >
              My Bookings
            </button>
          </div>
        </div>
      )}
    </>
  );
};
