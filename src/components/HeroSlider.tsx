import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

const slides = [
  {
    id: 1,
    image: '/images/hero1.jpg',
    subtitle: 'Welcome to Zante Hotel & Spa',
    title: 'A Place of Luxury & Comfort',
    cta1: 'Our Rooms',
    cta1Link: '#rooms',
    cta2: 'Contact Us',
    cta2Link: '#contact',
  },
  {
    id: 2,
    image: '/images/hero2.jpg',
    subtitle: 'Enjoy Your Dream Vacation',
    title: 'Experience the Ultimate Luxury',
    cta1: 'Discover More',
    cta1Link: '#about',
    cta2: 'Book Now',
    cta2Link: '#rooms',
  },
  {
    id: 3,
    image: '/images/hero3.jpg',
    subtitle: 'Relax, Restore, Rejuvenate',
    title: 'Premium Spa & Wellness Center',
    cta1: 'Our Services',
    cta1Link: '#services',
    cta2: 'View Gallery',
    cta2Link: '#gallery',
  }
];

export const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const { setActiveVideoModal } = useBooking();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 7000); // Change slide every 7s
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative h-[85vh] sm:h-screen w-full overflow-hidden bg-black">
      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Zooming background image (Ken Burns effect) */}
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 7, ease: 'linear' }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </motion.div>
      </AnimatePresence>

      {/* Slide Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.2
                  }
                }
              }}
            >
              {/* Subtitle */}
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                }}
                className="text-gold-500 font-sans text-xs sm:text-sm font-bold tracking-[0.3em] uppercase mb-4"
              >
                {slides[current].subtitle}
              </motion.p>

              {/* Title */}
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
                }}
                className="text-white font-serif text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-8"
              >
                {slides[current].title}
              </motion.h1>

              {/* CTA Buttons */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } }
                }}
                className="flex flex-col sm:flex-row justify-center items-center gap-4"
              >
                <a
                  href={slides[current].cta1Link}
                  className="w-48 bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-4 rounded-none transition-all duration-300 shadow-lg text-center cursor-pointer"
                >
                  {slides[current].cta1}
                </a>
                
                <a
                  href={slides[current].cta2Link}
                  className="w-48 border border-white hover:border-gold-500 text-white hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase py-4 rounded-none transition-all duration-300 text-center cursor-pointer"
                >
                  {slides[current].cta2}
                </a>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Video Badge */}
      <div className="absolute right-6 sm:right-12 bottom-28 md:bottom-32 z-10 hidden sm:block">
        <button 
          onClick={() => setActiveVideoModal(true)}
          className="flex items-center space-x-3 bg-dark-950/80 hover:bg-gold-500 hover:text-dark-950 text-white p-3 rounded-full border border-gold-500/20 backdrop-blur-sm transition-all duration-300 group cursor-pointer"
        >
          <span className="w-10 h-10 rounded-full bg-gold-500/10 group-hover:bg-dark-950/10 flex items-center justify-center animate-pulse-slow">
            <Play size={16} fill="currentColor" className="text-gold-500 group-hover:text-dark-950 ml-0.5" />
          </span>
          <span className="text-xs font-bold tracking-wider uppercase pr-4">Play Promo Video</span>
        </button>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold-500 transition-colors p-2 z-10 hidden md:block cursor-pointer"
      >
        <ChevronLeft size={40} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold-500 transition-colors p-2 z-10 hidden md:block cursor-pointer"
      >
        <ChevronRight size={40} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1.5 transition-all duration-300 cursor-pointer ${
              index === current ? 'w-8 bg-gold-500' : 'w-2 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};
