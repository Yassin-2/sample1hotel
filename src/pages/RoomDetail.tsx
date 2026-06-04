import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Maximize2, Users, BedDouble, Eye, Star, Check, Calendar, ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { roomsData, Room } from '../data/hotelData';
import { PageHeader } from '../components/PageHeader';

export const RoomDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { searchParams, updateSearchParams, setActiveBookingRoom, setBookingStep } = useBooking();

  // Find room by slug
  const room = roomsData.find(r => r.slug === slug);
  
  if (!room) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <h2 className="font-serif text-3xl font-bold text-dark-900">Room Not Found</h2>
        <p className="text-gray-500 text-sm mt-2">The room you are looking for does not exist or has been removed.</p>
        <Link to="/rooms" className="mt-6 bg-gold-500 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3">
          Back to Rooms
        </Link>
      </div>
    );
  }

  // Gallery slider state
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Form Booking parameters
  const [dates, setDates] = useState({
    checkIn: searchParams.checkIn,
    checkOut: searchParams.checkOut,
    adults: searchParams.adults,
    children: searchParams.children
  });

  // Calculate nights
  const checkInDate = new Date(dates.checkIn);
  const checkOutDate = new Date(dates.checkOut);
  const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
  const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const totalCost = room.price * nightsCount;

  const handleBookNow = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams({
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
      adults: dates.adults,
      children: dates.children,
      guestsCount: dates.adults + dates.children
    });
    setActiveBookingRoom(room);
    setBookingStep('extras');
    navigate('/booking');
  };

  const nextImg = () => {
    setActiveImgIdx((activeImgIdx + 1) % room.gallery.length);
  };

  const prevImg = () => {
    setActiveImgIdx((activeImgIdx - 1 + room.gallery.length) % room.gallery.length);
  };

  return (
    <div className="bg-white min-h-screen">
      <PageHeader 
        title={room.name} 
        breadcrumbs={[{ label: 'Rooms', link: '/rooms' }, { label: room.name }]} 
        bgImage={room.image}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        
        {/* Back Link */}
        <Link to="/rooms" className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-wider uppercase text-gold-500 hover:text-gold-600 mb-8 transition-colors">
          <ArrowLeft size={14} />
          <span>Back to Room List</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT SIDE: ROOM INFO & GALLERY */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Custom Gallery Slider */}
            <div className="relative aspect-[16/10] bg-black overflow-hidden shadow-md group">
              <img 
                src={room.gallery[activeImgIdx]} 
                alt={`${room.name} Slide`} 
                className="w-full h-full object-cover transition-all duration-500"
              />
              
              {/* Controls */}
              <button 
                onClick={prevImg}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-dark-950/80 hover:bg-gold-500 hover:text-dark-950 text-white p-2.5 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft size={18} />
              </button>
              <button 
                onClick={nextImg}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-dark-950/80 hover:bg-gold-500 hover:text-dark-950 text-white p-2.5 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
              >
                <ChevronRight size={18} />
              </button>

              {/* Counter */}
              <div className="absolute bottom-4 right-4 bg-dark-950/80 text-white text-[10px] font-bold py-1 px-3">
                {activeImgIdx + 1} / {room.gallery.length}
              </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-4">
              {room.gallery.map((img, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveImgIdx(idx)}
                  className={`aspect-[16/10] overflow-hidden cursor-pointer border-2 transition-colors ${
                    idx === activeImgIdx ? 'border-gold-500' : 'border-transparent hover:border-gold-500/40'
                  }`}
                >
                  <img src={img} alt="Thumb" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            {/* Specifications Details */}
            <div className="space-y-6 pt-4">
              <div>
                <h3 className="font-serif font-bold text-2xl text-dark-900 border-b border-gray-100 pb-3 mb-4">Room Overview</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{room.longDescription}</p>
              </div>

              {/* Attributes Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gold-50/20 p-5 border border-gold-100/30 text-xs text-gray-600 font-semibold uppercase tracking-wider">
                <div>
                  <span className="text-gray-400 block text-[9px]">Room Size</span>
                  <span className="text-dark-900 font-bold text-sm mt-0.5 block">{room.size} m²</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[9px]">Capacity</span>
                  <span className="text-dark-900 font-bold text-sm mt-0.5 block">Max {room.guests} Guests</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[9px]">Beds</span>
                  <span className="text-dark-900 font-bold text-xs mt-1 block leading-tight">{room.beds}</span>
                </div>
                <div>
                  <span className="text-gray-400 block text-[9px]">Room View</span>
                  <span className="text-dark-900 font-bold text-xs mt-1 block leading-tight">{room.view}</span>
                </div>
              </div>

              {/* Amenities */}
              <div>
                <h3 className="font-serif font-bold text-xl text-dark-900 border-b border-gray-100 pb-3 mb-4">Room Amenities</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
                  {room.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-xs text-gray-600 font-medium">
                      <div className="w-5 h-5 bg-gold-50 border border-gold-100/50 rounded-full flex items-center justify-center text-gold-500">
                        <Check size={10} strokeWidth={3} />
                      </div>
                      <span>{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* House Rules */}
              <div>
                <h3 className="font-serif font-bold text-xl text-dark-900 border-b border-gray-100 pb-3 mb-4">Resort Policies</h3>
                <ul className="space-y-2 text-xs text-gray-500 leading-relaxed">
                  <li>• <strong className="text-dark-900 font-semibold">Check-In:</strong> From 02:00 PM</li>
                  <li>• <strong className="text-dark-900 font-semibold">Check-Out:</strong> Until 11:00 AM</li>
                  <li>• <strong className="text-dark-900 font-semibold">Cancellation:</strong> Free cancellation up to 48 hours before arrival.</li>
                  <li>• <strong className="text-dark-900 font-semibold">Pets:</strong> Pets are not allowed.</li>
                  <li>• <strong className="text-dark-900 font-semibold">Smoking:</strong> No smoking allowed inside the rooms (balcony permitted).</li>
                </ul>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE: BOOKING FORM WIDGET */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-gray-100 shadow-lg p-6 sm:p-8 lg:sticky lg:top-24 space-y-6">
              
              <div className="border-b border-gray-100 pb-4">
                <span className="text-[10px] tracking-widest uppercase font-bold text-gold-500">Direct Booking Rates</span>
                <div className="flex justify-between items-end mt-1.5">
                  <div className="flex items-baseline space-x-1">
                    <span className="font-serif text-3xl font-bold text-dark-900">€{room.price}</span>
                    <span className="text-xs text-gray-400">/ Night</span>
                  </div>
                  <div className="bg-gold-500 text-dark-950 py-0.5 px-2 text-[10px] font-bold flex items-center space-x-1">
                    <Star size={10} fill="currentColor" />
                    <span>{room.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleBookNow} className="space-y-4">
                
                {/* Check In */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500 flex items-center space-x-1.5">
                    <Calendar size={11} className="text-gold-500" />
                    <span>Check In Date</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={dates.checkIn}
                    onChange={(e) => setDates(prev => ({ ...prev, checkIn: e.target.value }))}
                    className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  />
                </div>

                {/* Check Out */}
                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500 flex items-center space-x-1.5">
                    <Calendar size={11} className="text-gold-500" />
                    <span>Check Out Date</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={dates.checkIn || new Date().toISOString().split('T')[0]}
                    value={dates.checkOut}
                    onChange={(e) => setDates(prev => ({ ...prev, checkOut: e.target.value }))}
                    className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  />
                </div>

                {/* Guests */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Adults</label>
                    <select
                      value={dates.adults}
                      onChange={(e) => setDates(prev => ({ ...prev, adults: parseInt(e.target.value) }))}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Children</label>
                    <select
                      value={dates.children}
                      onChange={(e) => setDates(prev => ({ ...prev, children: parseInt(e.target.value) }))}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    >
                      {[0, 1, 2, 3, 4].map(num => (
                        <option key={num} value={num}>{num}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Price Summary */}
                <div className="bg-gold-50/20 border border-gold-100/50 p-4 rounded space-y-2 text-xs text-gray-600 pt-3">
                  <div className="flex justify-between">
                    <span>Base Rate:</span>
                    <span>€{room.price} / night</span>
                  </div>
                  <div className="flex justify-between border-b border-gold-100 pb-2">
                    <span>Nights Count:</span>
                    <span>{nightsCount} {nightsCount === 1 ? 'night' : 'nights'}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-dark-900 pt-1">
                    <span>Est. Total:</span>
                    <span className="text-gold-600 font-serif text-lg">€{totalCost}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3.5 text-center transition-colors shadow-md cursor-pointer mt-2"
                >
                  Book Direct Now
                </button>
              </form>

              <div className="text-center text-[10px] text-gray-400 font-medium">
                🔒 Secure checkout. No booking fees.
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
