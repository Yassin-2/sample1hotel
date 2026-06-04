import React from 'react';
import * as LucideIcons from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { servicesData } from '../data/hotelData';
import { PageHeader } from '../components/PageHeader';

export const Services: React.FC = () => {
  const { setActiveSpaModal, setActiveRestaurantModal } = useBooking();

  // Helper to render Lucide icon dynamically
  const renderIcon = (iconName: string, size = 28) => {
    const IconComponent = (LucideIcons as any)[iconName];
    if (IconComponent) {
      return <IconComponent size={size} className="text-gold-500" />;
    }
    return <LucideIcons.HelpCircle size={size} className="text-gold-500" />;
  };

  const handleServiceAction = (serviceId: string) => {
    if (serviceId === 'spa') {
      setActiveSpaModal(true);
    } else if (serviceId === 'restaurant') {
      setActiveRestaurantModal(true);
    } else {
      const el = document.getElementById('contact-form');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Add extra services for the full inner page
  const allServices = [
    ...servicesData,
    {
      id: 'gym',
      title: 'Fitness & Gym Center',
      description: 'Keep up with your fitness routine in our state-of-the-art gym, fully equipped with high-end cardio and weight training machines.',
      icon: 'Dumbbell',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=600&h=400',
      details: 'Our modern fitness center is open 24/7 for all resort guests. Featuring premium Technogym equipment, including treadmills, ellipticals, free weights, and a stretching area, you can maintain your health goals while on vacation. Private training sessions and yoga classes are available upon request.'
    },
    {
      id: 'beach',
      title: 'Private Beach Access',
      description: 'Relax on our private beach area with complimentary sun loungers, umbrellas, and towels reserved exclusively for Zante Hotel guests.',
      icon: 'Sun',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600&h=400',
      details: 'Walk directly from our gardens onto the golden sands of Laganas Bay. Our beachfront service ensures you have comfortable daybeds, shaded umbrellas, and delicious cocktails delivered directly to your lounge chair. Safe swimming conditions make it ideal for guests of all ages.'
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader 
        title="Resort Services" 
        breadcrumbs={[{ label: 'Our Services' }]} 
        bgImage="/images/hero3.jpg"
      />

      {/* Main Services detailed list */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-16">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
              Five-Star Comfort
            </span>
            <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Our Awesome Resort Services
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              We provide our guests with an array of premium, five-star services designed to make their stay completely seamless, relaxing, and unforgettable.
            </p>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          {/* Alternating Service Rows */}
          <div className="space-y-20">
            {allServices.map((service, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={service.id}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Image Column */}
                  <div className={`lg:col-span-6 overflow-hidden shadow-xl border-4 border-white ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}>
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-[300px] sm:h-[380px] object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Text Column */}
                  <div className={`lg:col-span-6 space-y-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}>
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-gold-50 border border-gold-100 text-gold-500">
                        {renderIcon(service.icon, 22)}
                      </div>
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-dark-900">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.details}
                    </p>

                    <div className="pt-2">
                      <button
                        onClick={() => handleServiceAction(service.id)}
                        className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors shadow-sm cursor-pointer"
                      >
                        {service.id === 'spa' ? 'Book Spa Session' : 
                         service.id === 'restaurant' ? 'Reserve Table' : 'Inquire Now'}
                      </button>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Facilities Grid Icons */}
      <section className="bg-dark-950 py-16 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 text-center text-xs">
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('Wifi', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">Free Wi-Fi</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('Tv', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">Smart TV</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('Wine', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">Mini Bar</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('Waves', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">Heated Pool</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('Car', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">Free Parking</span>
            </div>
            <div className="space-y-2">
              <div className="w-12 h-12 bg-dark-900 border border-gray-800 flex items-center justify-center mx-auto text-gold-500">
                {renderIcon('ShieldCheck', 20)}
              </div>
              <span className="font-semibold uppercase tracking-wider text-gray-300">24/7 Security</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
