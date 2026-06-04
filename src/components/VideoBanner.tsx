import React from 'react';
import { Play, Award, Sparkles, ShieldCheck } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export const VideoBanner: React.FC = () => {
  const { setActiveVideoModal } = useBooking();

  return (
    <section className="relative py-28 md:py-40 bg-black overflow-hidden flex items-center justify-center">
      {/* Background Image with Fixed/Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-60 scale-105" 
        style={{ 
          backgroundImage: "url('/images/blog1.jpg')",
          backgroundAttachment: 'scroll' // Avoid heavy parallax bugs on mobile, standard scroll is smooth
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/60 to-dark-950/80" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
        {/* Glow pulsing play button */}
        <div className="flex justify-center mb-4">
          <button 
            onClick={() => setActiveVideoModal(true)}
            className="w-20 h-20 rounded-full bg-gold-500 text-dark-950 flex items-center justify-center shadow-[0_0_30px_rgba(185,148,112,0.5)] hover:scale-110 transition-transform duration-300 group cursor-pointer relative"
          >
            {/* Pulsing ring animation */}
            <span className="absolute inset-0 rounded-full border-4 border-gold-500 animate-ping opacity-75"></span>
            
            <Play size={24} fill="currentColor" className="ml-1.5" />
          </button>
        </div>

        <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.3em] uppercase block">
          Video Tour
        </span>
        
        <h2 className="text-white font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
          Discover the Beauty of Zakynthos
        </h2>
        
        <p className="text-gray-200 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Watch our promotional video to see the stunning Shipwreck Cove, crystal-clear turquoise waters, and the luxury lifestyle awaiting you at Zante Hotel & Spa.
        </p>

        {/* Small Badges */}
        <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-8 border-t border-white/10 text-white">
          <div className="flex flex-col items-center">
            <Award size={18} className="text-gold-500 mb-1" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Best Resort</span>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles size={18} className="text-gold-500 mb-1" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Luxury Spa</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck size={18} className="text-gold-500 mb-1" />
            <span className="text-[10px] font-bold tracking-widest uppercase">Safe Stay</span>
          </div>
        </div>
      </div>
    </section>
  );
};
