import React, { useState, useEffect } from 'react';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonialsData } from '../data/hotelData';

export const TestimonialsSection: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => {
    setCurrent((prev) => (prev + 1) % testimonialsData.length);
  };

  const prevTestimonial = () => {
    setCurrent((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  return (
    <section className="py-20 md:py-28 bg-gold-50/20 relative overflow-hidden">
      {/* Decorative Quote Icon */}
      <Quote size={200} className="absolute text-gold-500/5 -top-10 -left-10 pointer-events-none" />
      <Quote size={200} className="absolute text-gold-500/5 -bottom-10 -right-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Guest Experiences
          </span>
          <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
            What Our Guests Say
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Carousel Container */}
        <div className="bg-white border border-gold-100 p-8 sm:p-12 shadow-xl relative">
          
          <div className="text-center space-y-6">
            {/* Stars */}
            <div className="flex justify-center space-x-1">
              {Array.from({ length: testimonialsData[current].rating }).map((_, idx) => (
                <Star key={idx} size={16} fill="#b99470" className="text-gold-500" />
              ))}
            </div>

            {/* Comment */}
            <p className="text-gray-600 font-serif italic text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              "{testimonialsData[current].comment}"
            </p>

            {/* Author Info */}
            <div className="flex flex-col items-center space-y-3 pt-4 border-t border-gold-50 w-32 mx-auto">
              <img 
                src={testimonialsData[current].avatar} 
                alt={testimonialsData[current].name} 
                className="w-12 h-12 rounded-full object-cover border-2 border-gold-500/20 shadow"
              />
              <div>
                <h4 className="font-sans font-bold text-sm text-dark-900">{testimonialsData[current].name}</h4>
                <p className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase mt-0.5">
                  {testimonialsData[current].location}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 left-2 sm:left-4 z-10">
            <button 
              onClick={prevTestimonial}
              className="w-8 h-8 rounded-full border border-gold-100 hover:border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 right-2 sm:right-4 z-10">
            <button 
              onClick={nextTestimonial}
              className="w-8 h-8 rounded-full border border-gold-100 hover:border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

        {/* Bullet indicators */}
        <div className="flex justify-center space-x-2 mt-6">
          {testimonialsData.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === current ? 'bg-gold-500 w-6' : 'bg-gray-300 hover:bg-gold-500/50'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
