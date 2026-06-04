import React from 'react';
import { BookingBar } from '../components/BookingBar';
import { AboutSection } from '../components/AboutSection';
import { RoomsSection } from '../components/RoomsSection';
import { ServicesSection } from '../components/ServicesSection';
import { VideoBanner } from '../components/VideoBanner';
import { GallerySection } from '../components/GallerySection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { BlogSection } from '../components/BlogSection';
import { ContactSection } from '../components/ContactSection';
import { HeroSlider } from '../components/HeroSlider';

export const Home: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-gold-500 selection:text-dark-950">
      {/* Hero Slider */}
      <HeroSlider />

      {/* Check Availability Bar */}
      <BookingBar />

      {/* About Hotel Zante */}
      <AboutSection />

      {/* Our Favorite Rooms */}
      <RoomsSection />

      {/* Our Awesome Services */}
      <ServicesSection />

      {/* Greece Island Promo Video Banner */}
      <VideoBanner />

      {/* Photo Gallery with Filter Tabs */}
      <GallerySection />

      {/* Guest Reviews / Testimonials */}
      <TestimonialsSection />

      {/* Latest News & Events */}
      <BlogSection />

      {/* Interactive Contact Form & Location Map */}
      <ContactSection />
    </div>
  );
};
