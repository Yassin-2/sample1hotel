import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      // Reset success message after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Get In Touch
          </span>
          <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Contact Zante Hotel
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Have any questions or special requests? Reach out to our team, and we will get back to you as soon as possible to help plan your perfect stay.
          </p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Form */}
          <div className="lg:col-span-7 bg-gold-50/20 border border-gold-100 p-8 sm:p-10">
            <h3 className="font-serif font-bold text-2xl text-dark-900 mb-6">Send Us A Message</h3>
            
            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 flex items-start space-x-3.5 mb-6 animate-fadeIn">
                <CheckCircle2 size={24} className="text-emerald-500 flex-shrink-0" />
                <div>
                  <h4 className="font-sans font-bold text-sm">Message Sent Successfully!</h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    Thank you for contacting Zante Hotel. Our guest relations team will review your inquiry and respond to you via email within 24 hours.
                  </p>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="Booking Inquiry / Special Request"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Message *</label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gold-500 hover:bg-gold-600 disabled:bg-gold-500/50 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-8 py-3.5 rounded-none transition-all duration-300 flex items-center space-x-2 shadow-md cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-dark-950 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send size={13} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Contact Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-6">
              <h3 className="font-serif font-bold text-2xl text-dark-900">Contact Information</h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                Feel free to contact us via phone or email at any time. Alternatively, you can visit our reception desk situated in the main lobby of the hotel.
              </p>
            </div>

            {/* Details List */}
            <div className="space-y-5">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-50 text-gold-500 border border-gold-100">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-dark-900">Our Location</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Zante Beach Road, Laganas Bay,<br />
                    Zakynthos Island, 29100, Greece
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-50 text-gold-500 border border-gold-100">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-dark-900">Phone & Reservations</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Reception: +30 26950 12345<br />
                    Reservations: +30 26950 54321
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-50 text-gold-500 border border-gold-100">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-dark-900">Email Address</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    General: info@zantetheme.com<br />
                    Bookings: reservations@zantetheme.com
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gold-50 text-gold-500 border border-gold-100">
                  <Clock size={18} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-dark-900">Working Hours</h4>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                    Reception Desk: 24 Hours / 7 Days<br />
                    Spa & Pools: 08:00 AM - 08:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Map Mockup */}
            <div className="relative border border-gray-200 h-48 sm:h-56 bg-gray-100 overflow-hidden group shadow-sm">
              <iframe
                title="Hotel Zante Location Map"
                src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d12644.204593455243!2d20.860166249999995!3d37.718361099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x136129486c478cf3%3A0x860367f08b34015!2sLaganas%20Beach!5e0!3m2!1sen!2sgr!4v1710000000000!5m2!1sen!2sgr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
