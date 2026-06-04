import React from 'react';
import { Wifi, ShieldCheck, Award, Heart, Sparkles, Coffee } from 'lucide-react';
import { useBooking } from '../context/BookingContext';

export const AboutSection: React.FC = () => {
  const { setActiveSpaModal, setActiveRestaurantModal } = useBooking();

  const highlights = [
    { icon: Wifi, title: 'Free High-Speed Wi-Fi', desc: 'Stay connected throughout the resort.' },
    { icon: Award, title: 'Award-Winning Spa', desc: 'Voted Best Luxury Hotel Spa in Greece.' },
    { icon: Coffee, title: 'Gourmet Dining', desc: 'Exquisite dishes prepared by Michelin-starred chefs.' },
    { icon: ShieldCheck, title: 'Impeccable Service', desc: 'Our dedicated staff is at your service 24/7.' }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-gold-50/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Text & Features */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
                Zante Hotel & Spa
              </span>
              <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                Hotel Zante Since 1992
              </h2>
              <p className="text-gold-600 font-serif italic text-lg sm:text-xl">
                High quality accommodation services.
              </p>
              <div className="w-16 h-0.5 bg-gold-500 mt-4"></div>
            </div>

            <div className="text-gray-600 text-sm leading-relaxed space-y-4">
              <p>
                Since 1992, Hotel Zante has been welcoming guests to its luxury oasis on the sun-drenched shores of Zakynthos. Combining classic Mediterranean architecture with contemporary luxury, our resort offers an unparalleled hospitality experience designed to rejuvenate your senses.
              </p>
              <p>
                Nestled in a private bay, we offer premium accommodations, a world-class wellness center, and exquisite dining. Whether you seek a romantic getaway, a memorable family vacation, or a tranquil retreat, our dedicated team is committed to making your stay unforgettable.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 bg-white border border-gold-100 rounded shadow-sm text-gold-500">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-sm text-dark-900">{item.title}</h4>
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Signature & CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-8 pt-6 border-t border-gold-100/50">
              <div className="flex items-center space-x-4">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=80&h=80" 
                  alt="General Manager" 
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold-500/20"
                />
                <div>
                  <h5 className="font-serif font-bold text-dark-900 text-sm">Alexander Georgiou</h5>
                  <p className="text-xs text-gray-500">General Manager & Founder</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 w-full sm:w-auto justify-center sm:justify-start">
                <button 
                  onClick={() => setActiveRestaurantModal(true)}
                  className="text-xs font-bold tracking-wider uppercase text-gold-500 hover:text-gold-600 border-b-2 border-gold-500/30 hover:border-gold-500 pb-1 transition-all cursor-pointer"
                >
                  Reserve Table
                </button>
                <span className="text-gray-300">|</span>
                <button 
                  onClick={() => setActiveSpaModal(true)}
                  className="text-xs font-bold tracking-wider uppercase text-gold-500 hover:text-gold-600 border-b-2 border-gold-500/30 hover:border-gold-500 pb-1 transition-all cursor-pointer"
                >
                  Book Spa Treatment
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Mosaic Images */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            {/* Main Large Image */}
            <div className="relative z-10 w-4/5 ml-auto overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/images/about1.jpg" 
                alt="Hotel Resort Exterior" 
                className="w-full h-[350px] sm:h-[450px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Overlapping Small Image */}
            <div className="absolute left-0 bottom-[-30px] z-20 w-3/5 overflow-hidden shadow-2xl border-4 border-white hidden sm:block">
              <img 
                src="/images/about2.jpg" 
                alt="Gourmet Dining" 
                className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute right-[-15px] top-[-15px] z-20 bg-gold-500 text-dark-950 p-6 shadow-xl flex flex-col items-center justify-center border-2 border-white text-center">
              <Sparkles size={24} className="mb-1 text-dark-950/80" />
              <span className="font-serif text-3xl font-extrabold leading-none">30+</span>
              <span className="font-sans text-[10px] font-bold tracking-widest uppercase mt-1">Years of</span>
              <span className="font-sans text-[9px] font-semibold tracking-wider uppercase opacity-80">Excellence</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
