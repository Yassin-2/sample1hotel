import React from 'react';
import { Calendar, User, Home, MapPin, Search } from 'lucide-react';
import { useBooking, availableExtras } from '../context/BookingContext';
import { branches, roomsData } from '../data/hotelData';

export const BookingBar: React.FC = () => {
  const { searchParams, updateSearchParams, performSearch, isSearching } = useBooking();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-4 -mt-16 md:-mt-20">
      <div className="bg-dark-950/95 backdrop-blur-md p-6 md:p-8 shadow-2xl border border-gray-800/50">
        <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 items-end">
          
          {/* Branch / Destination */}
          <div className="flex flex-col space-y-2">
            <label className="text-[10px] tracking-widest uppercase font-bold text-gold-500 flex items-center space-x-1.5">
              <MapPin size={11} />
              <span>Destination</span>
            </label>
            <div className="relative">
              <select
                value={searchParams.branchId}
                onChange={(e) => updateSearchParams({ branchId: e.target.value })}
                className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
              >
                {branches.map(branch => (
                  <option key={branch.id} value={branch.id}>
                    {branch.name.split(' - ')[1]}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold-500 text-[10px]">▼</div>
            </div>
          </div>

          {/* Dates: Check-in / Check-out */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-2">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-gold-500 flex items-center space-x-1.5">
                <Calendar size={11} />
                <span>Check In</span>
              </label>
              <input
                type="date"
                value={searchParams.checkIn}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => updateSearchParams({ checkIn: e.target.value })}
                className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
              />
            </div>
            
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-gold-500 flex items-center space-x-1.5">
                <Calendar size={11} />
                <span>Check Out</span>
              </label>
              <input
                type="date"
                value={searchParams.checkOut}
                min={searchParams.checkIn || new Date().toISOString().split('T')[0]}
                onChange={(e) => updateSearchParams({ checkOut: e.target.value })}
                className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
              />
            </div>
          </div>

          {/* Guests: Adults / Children */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-gold-500 flex items-center space-x-1.5">
                <User size={11} />
                <span>Adults</span>
              </label>
              <div className="relative">
                <select
                  value={searchParams.adults}
                  onChange={(e) => updateSearchParams({ adults: parseInt(e.target.value) })}
                  className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold-500 text-[10px]">▼</div>
              </div>
            </div>
            
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest uppercase font-bold text-gold-500 flex items-center space-x-1.5">
                <User size={11} />
                <span>Children</span>
              </label>
              <div className="relative">
                <select
                  value={searchParams.children}
                  onChange={(e) => updateSearchParams({ children: parseInt(e.target.value) })}
                  className="w-full bg-dark-900 border border-gray-800 text-white text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors appearance-none cursor-pointer"
                >
                  {[0, 1, 2, 3, 4].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gold-500 text-[10px]">▼</div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSearching}
            className="w-full bg-gold-500 hover:bg-gold-600 disabled:bg-gold-500/50 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3.5 rounded-none transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg cursor-pointer h-[42px]"
          >
            {isSearching ? (
              <span className="w-5 h-5 border-2 border-dark-950 border-t-transparent rounded-full animate-spin"></span>
            ) : (
              <>
                <Search size={14} />
                <span>Check Availability</span>
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};
