import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Trash2, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useBooking } from '../context/BookingContext';
import { PageHeader } from '../components/PageHeader';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { savedBookings, cancelBooking } = useBooking();

  return (
    <div className="bg-gold-50/10 min-h-screen">
      <PageHeader 
        title="My Reservations" 
        breadcrumbs={[{ label: 'Dashboard' }]} 
        bgImage="/images/hero3.jpg"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-8 py-16">
        
        <div className="border-b border-gray-200 pb-4 mb-8">
          <h3 className="font-serif font-bold text-2xl text-dark-900">Guest Dashboard</h3>
          <p className="text-xs text-gray-500 mt-0.5">View, track, and manage your active and cancelled reservations.</p>
        </div>

        {savedBookings.length === 0 ? (
          <div className="bg-white border border-gray-100 p-16 text-center shadow-sm flex flex-col items-center justify-center space-y-4">
            <Calendar size={42} className="text-gray-300" />
            <div className="space-y-1">
              <h4 className="font-serif font-bold text-lg text-dark-900">No Reservations Yet</h4>
              <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
                You do not have any active bookings at Zante Hotel & Spa. Explore our luxury rooms and book your holiday today.
              </p>
            </div>
            
            <button
              onClick={() => navigate('/rooms')}
              className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer"
            >
              Browse Rooms & Suites
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {savedBookings.map((booking) => {
              const checkInDate = new Date(booking.search.checkIn);
              const checkOutDate = new Date(booking.search.checkOut);
              const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
              const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

              return (
                <div 
                  key={booking.id}
                  className={`bg-white border p-6 flex flex-col sm:flex-row justify-between gap-6 transition-all relative ${
                    booking.status === 'cancelled' 
                      ? 'border-gray-100 bg-gray-50/50 opacity-60' 
                      : 'border-gold-100 shadow-sm'
                  }`}
                >
                  {/* Status Badge */}
                  <span className={`absolute top-6 right-6 text-[9px] font-bold uppercase tracking-wider py-0.5 px-2.5 ${
                    booking.status === 'confirmed' 
                      ? 'bg-emerald-100 text-emerald-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {booking.status}
                  </span>

                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <img 
                      src={booking.room.image} 
                      alt={booking.room.name} 
                      className="w-full sm:w-28 h-24 object-cover border" 
                    />
                    <div className="space-y-2 text-xs text-gray-600">
                      <div>
                        <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">{booking.id}</span>
                        <h4 className="font-serif font-bold text-base text-dark-900 mt-0.5">{booking.room.name}</h4>
                      </div>
                      
                      <div className="space-y-1">
                        <p><span className="font-semibold text-dark-900">Dates:</span> {booking.search.checkIn} to {booking.search.checkOut} ({nightsCount} nights)</p>
                        <p><span className="font-semibold text-dark-900">Guest:</span> {booking.guest.firstName} {booking.guest.lastName} ({booking.guest.email})</p>
                        {booking.extras.length > 0 && (
                          <p><span className="font-semibold text-dark-900">Extras:</span> {booking.extras.map(e => e.name).join(', ')}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between items-end shrink-0 sm:border-l sm:border-gray-100 sm:pl-6">
                    <div className="text-right">
                      <span className="text-[9px] text-gray-400 font-semibold uppercase block">Total Price</span>
                      <span className="text-gold-600 font-serif text-lg font-bold">€{booking.totalPrice}</span>
                    </div>

                    {booking.status === 'confirmed' ? (
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to cancel this reservation? This cannot be undone.')) {
                            cancelBooking(booking.id);
                          }
                        }}
                        className="text-red-500 hover:text-red-700 flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-widest cursor-pointer mt-4"
                      >
                        <Trash2 size={12} />
                        <span>Cancel Stay</span>
                      </button>
                    ) : (
                      <div className="flex items-center space-x-1 text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-4">
                        <ShieldAlert size={12} />
                        <span>Stay Cancelled</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
