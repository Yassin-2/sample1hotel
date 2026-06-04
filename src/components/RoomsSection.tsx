import React from 'react';
import { Maximize2, Users, BedDouble, Eye, Star, Calendar } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { Room, roomsData } from '../data/hotelData';

export const RoomsSection: React.FC = () => {
  const { 
    searchResults, 
    isSearching, 
    searchParams, 
    setActiveRoomModal, 
    setActiveBookingRoom, 
    setBookingStep 
  } = useBooking();

  const handleBookNow = (room: Room) => {
    setActiveBookingRoom(room);
    setBookingStep('extras'); // Skip details, go straight to extras
  };

  const handleViewDetails = (room: Room) => {
    setActiveRoomModal(room);
  };

  return (
    <section id="rooms" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Dynamic Search Results Header (if searching or searched) */}
        <div id="search-results" className="scroll-mt-24">
          {searchResults.length !== roomsData.length ? (
            <div className="mb-12 bg-gold-50 border border-gold-200 p-5 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 bg-gold-500 text-dark-950 rounded-full">
                  <Calendar size={20} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-dark-900 text-sm">Available Rooms Found</h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    For <span className="font-semibold text-gold-600">{searchParams.checkIn}</span> to <span className="font-semibold text-gold-600">{searchParams.checkOut}</span> ({searchParams.guestsCount} Guests)
                  </p>
                </div>
              </div>
              
              <button 
                onClick={() => {
                  // Reset search to show all rooms
                  window.location.hash = '#rooms';
                }}
                className="text-xs font-bold tracking-wider uppercase text-gold-500 hover:text-gold-600 border border-gold-500/30 hover:border-gold-500 px-4 py-2 transition-colors cursor-pointer"
              >
                Show All Rooms
              </button>
            </div>
          ) : null}
        </div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold-500 font-sans text-xs font-bold tracking-[0.2em] uppercase block">
            Luxury Accommodations
          </span>
          <h2 className="text-dark-900 font-serif text-3xl sm:text-4xl font-bold leading-tight">
            Our Favorite Rooms
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Choose from a wide range of luxury rooms, suites, and penthouses. Each room is meticulously designed with your comfort and relaxation in mind.
          </p>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        {/* Rooms Grid */}
        {isSearching ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-gray-500 text-xs font-bold tracking-widest uppercase mt-4">Searching Live Rates...</p>
          </div>
        ) : searchResults.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-gray-300 rounded">
            <p className="text-gray-500 font-medium">No rooms available matching your exact criteria.</p>
            <p className="text-xs text-gray-400 mt-1">Try reducing guest count or selecting different dates.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {searchResults.map((room) => (
              <div 
                key={room.id} 
                className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                {/* Room Image */}
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Price Tag */}
                  <div className="absolute top-4 left-4 bg-dark-950/95 text-white py-2 px-4 text-xs font-bold tracking-wider font-sans">
                    <span className="text-gold-500 font-serif text-sm">€{room.price}</span> / Night
                  </div>
                  {/* Rating Tag */}
                  <div className="absolute top-4 right-4 bg-gold-500 text-dark-950 py-1 px-2.5 text-[10px] font-bold tracking-wider flex items-center space-x-1">
                    <Star size={10} fill="currentColor" />
                    <span>{room.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Room Details Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-serif font-bold text-xl text-dark-900 group-hover:text-gold-500 transition-colors">
                      {room.name}
                    </h3>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                      {room.description}
                    </p>

                    {/* Room Attributes */}
                    <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-100 text-[11px] text-gray-500 font-semibold uppercase tracking-wider">
                      <div className="flex items-center space-x-1.5">
                        <Maximize2 size={12} className="text-gold-500" />
                        <span>{room.size} m²</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Users size={12} className="text-gold-500" />
                        <span>Max {room.guests} Guests</span>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <Eye size={12} className="text-gold-500" />
                        <span>{room.view.split(' ')[0]} View</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    <button
                      onClick={() => handleViewDetails(room)}
                      className="border border-gold-500/30 hover:border-gold-500 text-gold-500 font-sans text-[10px] font-bold tracking-widest uppercase py-3 text-center transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => handleBookNow(room)}
                      className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase py-3 text-center transition-colors cursor-pointer shadow-sm"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
