import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // FAQ Accordion local state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const faqs = [
    {
      q: "What are the standard check-in and check-out times?",
      a: "Standard check-in is from 02:00 PM onwards, and check-out is until 11:00 AM. If you require early check-in or late check-out, please contact our front desk, and we will do our best to accommodate you based on room availability."
    },
    {
      q: "Is airport shuttle service available?",
      a: "Yes, we offer private luxury airport transfers in premium Mercedes-Benz vehicles. This service can be added when booking your room online, or arranged through our concierge desk at least 24 hours prior to your flight."
    },
    {
      q: "What is your cancellation policy?",
      a: "We offer free cancellation up to 48 hours prior to your scheduled check-in date for all standard reservations. Special promotional or seasonal packages may have separate non-refundable terms, which are clearly noted during booking."
    },
    {
      q: "Are pets allowed at the resort?",
      a: "To ensure the absolute comfort and allergy-free environments for all our guests, pets are unfortunately not permitted in the hotel rooms or resort facilities, with the exception of certified service dogs."
    },
    {
      q: "Is parking available at Zante Hotel?",
      a: "Yes, we provide complimentary, secure private parking in our gated outdoor lot for all hotel guests. Valet parking services are also available at the main reception entrance."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title="Contact Us" 
        breadcrumbs={[{ label: 'Contact' }]} 
        bgImage="/images/about1.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-20">
        
        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="border border-gray-100 p-6 text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
              <MapPin size={20} />
            </div>
            <h4 className="font-serif font-bold text-base text-dark-900">Our Location</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Zante Beach Road, Laganas Bay,<br />
              Zakynthos, 29100, Greece
            </p>
          </div>

          <div className="border border-gray-100 p-6 text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
              <Phone size={20} />
            </div>
            <h4 className="font-serif font-bold text-base text-dark-900">Phone Contacts</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Reception: +30 26950 12345<br />
              Reservations: +30 26950 54321
            </p>
          </div>

          <div className="border border-gray-100 p-6 text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
              <Mail size={20} />
            </div>
            <h4 className="font-serif font-bold text-base text-dark-900">Email Address</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              General: info@zantetheme.com<br />
              Bookings: reservations@zantetheme.com
            </p>
          </div>

          <div className="border border-gray-100 p-6 text-center space-y-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 bg-gold-50 border border-gold-100 text-gold-500 flex items-center justify-center mx-auto">
              <Clock size={20} />
            </div>
            <h4 className="font-serif font-bold text-base text-dark-900">Working Hours</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Front Desk: 24 Hours / 7 Days<br />
              Spa & Pools: 08:00 AM - 08:00 PM
            </p>
          </div>

        </div>

        {/* Contact Form & Map Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Form */}
          <div className="lg:col-span-7 bg-gold-50/20 border border-gold-100 p-8 sm:p-10">
            <h3 className="font-serif font-bold text-2xl text-dark-900 mb-6">Send Us A Message</h3>
            
            {isSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 flex items-start space-x-3 mb-6 animate-fadeIn">
                <CheckCircle2 size={20} className="text-emerald-500 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <h4 className="font-bold">Message Sent!</h4>
                  <p className="mt-1">Thank you for reaching out. Our guest relations representative will review your message and respond within 24 hours.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                    placeholder="Booking Inquiry"
                  />
                </div>
              </div>

              <div className="flex flex-col space-y-1">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Your Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors shadow-sm cursor-pointer flex items-center space-x-1.5"
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-dark-950 border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    <Send size={11} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="lg:col-span-5 h-80 sm:h-96 lg:h-auto border border-gray-200 overflow-hidden shadow-sm relative group">
            <iframe
              title="Hotel Zante Location Map"
              src="https://www.google.com/maps/embed?pb=!11m18!1m12!1m3!1d12644.204593455243!2d20.860166249999995!3d37.718361099999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x136129486c478cf3%3A0x860367f08b34015!2sLaganas%20Beach!5e0!3m2!1sen!2sgr!4v1710000000000!5m2!1sen!2sgr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 w-full h-full"
            ></iframe>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto space-y-6 pt-10 border-t border-gray-100">
          <div className="text-center space-y-2">
            <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">Have Questions?</span>
            <h3 className="font-serif font-bold text-2xl text-dark-900">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="border border-gray-100 bg-white">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex justify-between items-center cursor-pointer hover:bg-gold-50/10 transition-colors"
                  >
                    <span className="font-sans font-semibold text-dark-900 text-sm sm:text-base">{faq.q}</span>
                    <ChevronDown size={16} className={`text-gold-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-50/50 pt-3 animate-fadeIn">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
