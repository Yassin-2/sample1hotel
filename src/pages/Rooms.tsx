import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Maximize2, Users, Eye, Star, SlidersHorizontal, Search, Grid, List } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { Room, roomsData } from '../data/hotelData';
import { PageHeader } from '../components/PageHeader';

export const Rooms: React.FC = () => {
  const navigate = useNavigate();
  const { searchParams, updateSearchParams, setActiveBookingRoom, setBookingStep } = useBooking();

  // local states for filtering
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [maxPrice, setMaxPrice] = useState(400);
  const [selectedView, setSelectedView] = useState('all');

  const handleBookNow = (room: Room) => {
    setActiveBookingRoom(room);
    setBookingStep('extras');
    navigate('/booking');
  };

  const handleViewDetails = (room: Room) => {
    navigate(`/rooms/${room.slug}`);
  };

  // Apply filters
  const filteredRooms = roomsData.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          room.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Type filter
    const matchesType = selectedType === 'all' || 
                        (selectedType === 'single' && room.id === 'single-room') ||
                        (selectedType === 'double' && room.id === 'double-room') ||
                        (selectedType === 'deluxe' && room.id === 'deluxe-room') ||
                        (selectedType === 'family' && room.id === 'family-suite') ||
                        (selectedType === 'royal' && room.id === 'royal-suite');

    // Price filter
    const matchesPrice = room.price <= maxPrice;

    // View filter
    const matchesView = selectedView === 'all' || 
                        room.view.toLowerCase().includes(selectedView.toLowerCase());

    return matchesSearch && matchesType && matchesPrice && matchesView;
  });

  return (
    <div className="bg-gold-50/10 min-h-screen">
      <PageHeader 
        title="Rooms & Suites" 
        breadcrumbs={[{ label: 'Our Rooms' }]} 
        bgImage="/images/room_deluxe.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN: FILTER SIDEBAR */}
          <aside className="lg:col-span-3 space-y-6 lg:sticky lg:top-24 self-start">
            <div className="bg-white border border-gray-100 p-6 shadow-sm space-y-6">
              
              <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
                <SlidersHorizontal size={16} className="text-gold-500" />
                <h3 className="font-serif font-bold text-dark-900 text-base">Filter Rooms</h3>
              </div>

              {/* Search input */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Keyword Search</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="e.g. Deluxe, Single..."
                    className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 pl-3 pr-8 focus:outline-none focus:border-gold-500 transition-colors"
                  />
                  <Search size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
              </div>

              {/* Room Type select */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Room Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                >
                  <option value="all">All Room Types</option>
                  <option value="single">Single Rooms</option>
                  <option value="double">Double Rooms</option>
                  <option value="deluxe">Deluxe Rooms</option>
                  <option value="family">Family Suites</option>
                  <option value="royal">Royal Penthouses</option>
                </select>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10px] tracking-wider uppercase font-bold text-gray-500">
                  <span>Max Price</span>
                  <span className="text-gold-600 font-bold">€{maxPrice}</span>
                </div>
                <input
                  type="range"
                  min="80"
                  max="400"
                  step="10"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-gold-500 cursor-pointer"
                />
                <div className="flex justify-between text-[9px] text-gray-400 font-bold">
                  <span>€80</span>
                  <span>€400</span>
                </div>
              </div>

              {/* View Type select */}
              <div className="space-y-1.5">
                <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Room View</label>
                <select
                  value={selectedView}
                  onChange={(e) => setSelectedView(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                >
                  <option value="all">Any View</option>
                  <option value="sea">Sea View</option>
                  <option value="garden">Garden View</option>
                  <option value="panoramic">Panoramic View</option>
                </select>
              </div>

              {/* Reset button */}
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('all');
                  setMaxPrice(400);
                  setSelectedView('all');
                }}
                className="w-full border border-gold-500/20 hover:border-gold-500 text-gold-500 font-sans text-[10px] font-bold tracking-widest uppercase py-2.5 text-center transition-colors cursor-pointer"
              >
                Clear Filters
              </button>

            </div>
          </aside>

          {/* RIGHT COLUMN: ROOMS LISTING */}
          <main className="lg:col-span-9 space-y-6">
            
            {/* Header controls (Grid/List toggle, Results count) */}
            <div className="bg-white border border-gray-100 p-4 shadow-sm flex justify-between items-center">
              <span className="text-xs text-gray-500 font-semibold uppercase tracking-wider">
                Showing <span className="text-gold-600 font-bold">{filteredRooms.length}</span> of {roomsData.length} Rooms
              </span>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 border transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'bg-gold-500 border-gold-500 text-dark-950' : 'border-gray-200 text-gray-400 hover:text-gold-500'
                  }`}
                >
                  <Grid size={14} />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 border transition-colors cursor-pointer ${
                    viewMode === 'list' ? 'bg-gold-500 border-gold-500 text-dark-950' : 'border-gray-200 text-gray-400 hover:text-gold-500'
                  }`}
                >
                  <List size={14} />
                </button>
              </div>
            </div>

            {/* Empty State */}
            {filteredRooms.length === 0 ? (
              <div className="bg-white border border-gray-100 p-16 text-center shadow-sm space-y-3">
                <SlidersHorizontal size={36} className="text-gray-300 mx-auto" />
                <h4 className="font-serif font-bold text-lg text-dark-900">No Rooms Found</h4>
                <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                  We couldn't find any rooms matching your search. Try resetting the filters or broadening your budget.
                </p>
              </div>
            ) : viewMode === 'grid' ? (
              
              /* GRID VIEW */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredRooms.map((room) => (
                  <div 
                    key={room.id} 
                    className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative overflow-hidden aspect-[4/3] cursor-pointer" onClick={() => handleViewDetails(room)}>
                      <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-dark-950/95 text-white py-2 px-4 text-xs font-bold tracking-wider">
                        <span className="text-gold-500 font-serif text-sm">€{room.price}</span> / Night
                      </div>
                      <div className="absolute top-4 right-4 bg-gold-500 text-dark-950 py-1 px-2.5 text-[10px] font-bold flex items-center space-x-1">
                        <Star size={10} fill="currentColor" />
                        <span>{room.rating.toFixed(1)}</span>
                      </div>
                    </div>

                    <div className="p-6 flex-grow flex flex-col justify-between">
                      <div className="space-y-3">
                        <h3 
                          onClick={() => handleViewDetails(room)}
                          className="font-serif font-bold text-lg text-dark-900 group-hover:text-gold-500 transition-colors cursor-pointer"
                        >
                          {room.name}
                        </h3>
                        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{room.description}</p>
                        
                        <div className="grid grid-cols-3 gap-2 py-4 border-t border-b border-gray-100 text-[10px] text-gray-500 font-semibold uppercase tracking-wider">
                          <div className="flex items-center space-x-1">
                            <Maximize2 size={11} className="text-gold-500" />
                            <span>{room.size} m²</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users size={11} className="text-gold-500" />
                            <span>{room.guests} Guests</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Eye size={11} className="text-gold-500" />
                            <span>{room.view.split(' ')[0]}</span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mt-6">
                        <button
                          onClick={() => handleViewDetails(room)}
                          className="border border-gold-500/30 hover:border-gold-500 text-gold-500 font-sans text-[10px] font-bold tracking-widest uppercase py-3 text-center transition-colors cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleBookNow(room)}
                          className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase py-3 text-center transition-colors cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              
              /* LIST VIEW */
              <div className="space-y-6">
                {filteredRooms.map((room) => (
                  <div 
                    key={room.id} 
                    className="bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group overflow-hidden"
                  >
                    <div className="relative md:w-2/5 aspect-video md:aspect-auto h-48 md:h-auto overflow-hidden cursor-pointer shrink-0" onClick={() => handleViewDetails(room)}>
                      <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-dark-950/95 text-white py-2 px-4 text-xs font-bold tracking-wider">
                        <span className="text-gold-500 font-serif text-sm">€{room.price}</span> / Night
                      </div>
                    </div>

                    <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 
                              onClick={() => handleViewDetails(room)}
                              className="font-serif font-bold text-xl text-dark-900 group-hover:text-gold-500 transition-colors cursor-pointer"
                            >
                              {room.name}
                            </h3>
                            <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider block mt-0.5">{room.view}</span>
                          </div>
                          <div className="bg-gold-500 text-dark-950 py-1 px-2 text-[10px] font-bold flex items-center space-x-1 shrink-0">
                            <Star size={10} fill="currentColor" />
                            <span>{room.rating.toFixed(1)}</span>
                          </div>
                        </div>

                        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2 md:line-clamp-3">{room.longDescription}</p>

                        <div className="flex space-x-6 text-[11px] text-gray-500 font-semibold uppercase tracking-wider border-t border-b border-gray-100/50 py-3">
                          <div className="flex items-center space-x-1.5">
                            <Maximize2 size={12} className="text-gold-500" />
                            <span>Size: {room.size} m²</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Users size={12} className="text-gold-500" />
                            <span>Capacity: {room.guests} Guests</span>
                          </div>
                          <div className="flex items-center space-x-1.5">
                            <Eye size={12} className="text-gold-500" />
                            <span>Beds: {room.beds}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-end space-x-4 mt-6">
                        <button
                          onClick={() => handleViewDetails(room)}
                          className="border border-gold-500/30 hover:border-gold-500 text-gold-500 font-sans text-[10px] font-bold tracking-widest uppercase px-6 py-3 text-center transition-colors cursor-pointer"
                        >
                          Details
                        </button>
                        <button
                          onClick={() => handleBookNow(room)}
                          className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase px-6 py-3 text-center transition-colors cursor-pointer"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};
