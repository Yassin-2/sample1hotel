import React from 'react';
import * as LucideIcons from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { servicesData, Service } from '../data/hotelData';

export const ServicesSection: React.FC = () => {
  const { setActiveSpaModal, setActiveRestaurantModal } = useBooking();

  // Helper to render Lucide icon dynamically
  const renderIcon = (iconName: string, size = 28) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent size={size} className="text-gold-500" />;
    }
    return <LucideIcons.HelpCircle size={size} className="text-gold-500" />;
  };

  const handleServiceClick = (serviceId: string) => {
    if (serviceId === 'spa') {
      setActiveSpaModal(true);
    } else if (serviceId === 'restaurant') {
      setActiveRestaurantModal(true);
    } else {
      // Just alert or trigger general booking
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-20 md:py-28 bg-dark-950 text-white relative">
      {/* Background Subtle Pattern Overlay */}
      <div className="absolute inset-0 bg-cover bg-center opacity-5 pointer-events-none" style={{ backgroundImage: "url('/images/hero1.jpg')" }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Resort Experiences
          </span>
          <h2 className="text-white font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Our Awesome Services
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            We provide our guests with premium, five-star services designed to make their stay completely seamless, relaxing, and unforgettable.
          </p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className="bg-dark-900 border border-gray-800/60 p-8 flex flex-col justify-between hover:border-gold-500/30 hover:bg-dark-900/80 transition-all duration-300 group shadow-md"
            >
              <div className="space-y-5">
                {/* Icon Circle */}
                <div className="w-14 h-14 bg-dark-950 border border-gray-800 flex items-center justify-center rounded-none group-hover:bg-gold-500 group-hover:border-gold-500 transition-all duration-300">
                  <div className="group-hover:text-dark-950 transition-colors">
                    {/* Make the icon turn dark when parent is hovered */}
                    {React.cloneElement(renderIcon(service.icon, 24), {
                      className: 'text-gold-500 group-hover:text-dark-950 transition-colors'
                    })}
                  </div>
                </div>

                <h3 className="font-serif font-bold text-lg text-white group-hover:text-gold-500 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-gray-400 text-xs leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-800/50">
                <button
                  onClick={() => handleServiceClick(service.id)}
                  className="text-[10px] font-bold tracking-widest uppercase text-gold-500 hover:text-gold-600 flex items-center space-x-1 cursor-pointer"
                >
                  <span>Discover More</span>
                  <span className="transform translate-x-0 group-hover:translate-x-1.5 transition-transform duration-300">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
