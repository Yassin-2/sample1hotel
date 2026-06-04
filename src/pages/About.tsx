import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Sparkles, ShieldCheck, Users, Calendar, Heart, ArrowRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TestimonialsSection } from '../components/TestimonialsSection';

export const About: React.FC = () => {
  const stats = [
    { value: '30+', label: 'Years of Experience' },
    { value: '150+', label: 'Luxury Rooms' },
    { value: '12k+', label: 'Happy Guests' },
    { value: '5★', label: 'Hotel Rating' }
  ];

  const team = [
    {
      name: 'Alexander Georgiou',
      role: 'General Manager & Founder',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300&h=350',
      bio: 'With over 30 years in luxury hospitality, Alexander founded Zante Hotel with a vision of premium Mediterranean service.'
    },
    {
      name: 'Maria Solomou',
      role: 'Spa & Wellness Director',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300&h=350',
      bio: 'Maria designs our award-winning therapy menus, sourcing local organic ingredients like wild honey and olive oil.'
    },
    {
      name: 'Chef Nikos Pappas',
      role: 'Executive Chef',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=300&h=350',
      bio: 'Chef Nikos brings Michelin-starred expertise to Ambrosia, modernizing traditional Zakynthian recipes.'
    },
    {
      name: 'Sophia Latsis',
      role: 'Head of Guest Relations',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300&h=350',
      bio: 'Sophia and her dedicated team ensure every guest receives impeccable, tailored 24/7 concierge service.'
    }
  ];

  return (
    <div className="bg-white">
      <PageHeader 
        title="About Zante Hotel" 
        breadcrumbs={[{ label: 'About Us' }]} 
        bgImage="/images/about1.jpg"
      />

      {/* Introduction Block */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Text Content */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
                Our Legacy
              </span>
              <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
                High Quality Accommodation Services Since 1992
              </h2>
              <div className="w-16 h-0.5 bg-gold-500"></div>
              
              <div className="text-gray-600 text-sm leading-relaxed space-y-4">
                <p>
                  Nestled along the golden sands of Laganas Bay, Zante Hotel & Spa has been the pinnacle of luxury hospitality on Zakynthos Island for over three decades. What started as a boutique family-run hotel has evolved into an award-winning five-star resort, celebrated globally for its authentic Greek charm, contemporary sophistication, and world-class service.
                </p>
                <p>
                  Our philosophy is simple: to create a sanctuary where luxury and nature coexist in perfect harmony. From our heated infinity pool that blends seamlessly with the azure Ionian Sea, to our award-winning Aura Spa and gourmet Ambrosia restaurant, every detail of the Zante experience is designed to rejuvenate your body, mind, and spirit.
                </p>
                <p>
                  Whether you are planning a romantic honeymoon, a memorable family holiday, or an inspiring corporate retreat, our dedicated team is committed to delivering highly personalized service that makes you feel at home.
                </p>
              </div>
            </div>

            {/* Visual Mosaic */}
            <div className="lg:col-span-5 relative">
              <div className="overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src="/images/about1.jpg" 
                  alt="Resort Pool" 
                  className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Floating Award */}
              <div className="absolute -bottom-8 -left-8 bg-dark-950 text-white p-6 shadow-xl border border-gray-800 hidden sm:block max-w-[220px]">
                <Award size={24} className="text-gold-500 mb-2" />
                <h4 className="font-serif font-bold text-sm">Best Luxury Resort</h4>
                <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-semibold">European Travel Awards 2023</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <section className="bg-dark-950 py-16 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-2">
                <span className="font-serif text-4xl sm:text-5xl font-extrabold text-gold-500 block">
                  {stat.value}
                </span>
                <span className="font-sans text-[10px] sm:text-xs font-bold tracking-widest uppercase text-gray-400">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gold-50/10 border-b border-gold-100/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
              What Drives Us
            </span>
            <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Our Hospitality Values
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-gray-100 p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
                <Heart size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-dark-900">Unconditional Care</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We treat every guest as a member of our family. Hospitality isn't just our job; it's our passion and lifelong commitment.
              </p>
            </div>

            <div className="bg-white border border-gray-100 p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
                <Sparkles size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-dark-900">Uncompromising Luxury</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                From luxury bedding to organic bath products, we source only the absolute best to ensure your comfort is complete.
              </p>
            </div>

            <div className="bg-white border border-gray-100 p-8 text-center space-y-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
                <ShieldCheck size={22} />
              </div>
              <h3 className="font-serif font-bold text-lg text-dark-900">Eco-Sustainability</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                We protect our beautiful island. Zante Hotel runs on solar energy, utilizes zero-single-use plastics, and supports local wildlife.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
              The Creators of Luxury
            </span>
            <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Meet Our Expert Team
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              Our professional staff works around the clock to orchestrate your dream vacation, delivering bespoke five-star services with warm smiles.
            </p>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div key={idx} className="bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col group">
                <div className="relative overflow-hidden aspect-[3/4] bg-gray-50">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex-grow space-y-2">
                  <div>
                    <h3 className="font-serif font-bold text-base text-dark-900">{member.name}</h3>
                    <p className="text-[10px] text-gold-600 font-bold uppercase tracking-wider mt-0.5">{member.role}</p>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Call To Action Banner */}
      <section className="py-16 bg-dark-950 text-white relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-8 text-center space-y-6 relative z-10">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">Ready to Experience True Mediterranean Luxury?</h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Book directly through our website today to unlock exclusive rates, complimentary spa access, and a bottle of local wine on arrival.
          </p>
          <div className="pt-2">
            <Link 
              to="/rooms" 
              className="inline-flex items-center space-x-2 bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-8 py-3.5 transition-colors shadow-lg"
            >
              <span>Explore Accommodations</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
