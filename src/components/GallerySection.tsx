import React, { useState } from 'react';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { galleryItems } from '../data/hotelData';

export const GallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Photos' },
    { id: 'rooms', name: 'Rooms & Suites' },
    { id: 'spa', name: 'Spa & Wellness' },
    { id: 'restaurant', name: 'Restaurant & Dining' },
    { id: 'pool', name: 'Infinity Pool' }
  ];

  const filteredItems = activeTab === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeTab);

  const openLightbox = (imgUrl: string) => {
    // Find index in filtered items to allow next/prev navigation
    const idx = filteredItems.findIndex(item => item.image === imgUrl);
    setLightboxIdx(idx);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
  };

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx + 1) % filteredItems.length);
    }
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIdx !== null) {
      setLightboxIdx((lightboxIdx - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-gold-50/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Visual Journey
          </span>
          <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Our Photo Gallery
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Take a visual tour around Zante Hotel & Spa. Explore our elegant rooms, gourmet dishes, relaxing spa facilities, and beautiful poolside views.
          </p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 font-sans text-xs font-bold tracking-wider uppercase border transition-all duration-300 cursor-pointer ${
                activeTab === cat.id
                  ? 'bg-gold-500 border-gold-500 text-dark-950'
                  : 'bg-white border-gray-200 text-gray-500 hover:text-gold-500 hover:border-gold-500/50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id}
              onClick={() => openLightbox(item.image)}
              className="relative overflow-hidden aspect-square group shadow-sm hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              {/* Image */}
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-dark-950/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-4 text-center">
                <div className="p-3 bg-gold-500 text-dark-950 rounded-full transform scale-75 group-hover:scale-100 transition-transform duration-500 mb-3">
                  <Search size={16} />
                </div>
                <h4 className="font-serif font-bold text-white text-base transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  {item.title}
                </h4>
                <span className="font-sans text-[9px] font-bold tracking-widest text-gold-500 uppercase mt-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-white/75 hover:text-white transition-colors cursor-pointer"
          >
            <X size={32} />
          </button>

          {/* Nav Left */}
          <button 
            onClick={prevImg}
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white/75 hover:text-white transition-colors p-2 cursor-pointer hidden sm:block"
          >
            <ChevronLeft size={48} />
          </button>

          {/* Lightbox Content */}
          <div className="max-w-5xl max-h-[80vh] flex flex-col items-center justify-center space-y-4" onClick={(e) => e.stopPropagation()}>
            <img 
              src={filteredItems[lightboxIdx].image} 
              alt={filteredItems[lightboxIdx].title} 
              className="max-w-full max-h-[75vh] object-contain border-4 border-white/5 shadow-2xl"
            />
            <div className="text-center text-white">
              <h3 className="font-serif font-bold text-lg">{filteredItems[lightboxIdx].title}</h3>
              <p className="font-sans text-[10px] font-bold tracking-widest text-gold-500 uppercase mt-0.5">
                Category: {filteredItems[lightboxIdx].category}
              </p>
            </div>
          </div>

          {/* Nav Right */}
          <button 
            onClick={nextImg}
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white/75 hover:text-white transition-colors p-2 cursor-pointer hidden sm:block"
          >
            <ChevronRight size={48} />
          </button>

          {/* Mobile Swipe / Tap Area indicator */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-xs font-sans">
            {lightboxIdx + 1} / {filteredItems.length}
          </div>
        </div>
      )}
    </section>
  );
};
