import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, CreditCard, ShieldCheck, Check, ChevronRight, CheckCircle2, ShoppingBag, Plus, Minus } from 'lucide-react';
import { useBooking, availableExtras, BookingExtra, SavedBooking } from '../context/BookingContext';
import { PageHeader } from '../components/PageHeader';

export const Booking: React.FC = () => {
  const navigate = useNavigate();
  const {
    activeBookingRoom, setActiveBookingRoom,
    selectedExtras, toggleExtra,
    guestDetails, updateGuestDetails,
    bookingStep, setBookingStep,
    searchParams,
    addBooking
  } = useBooking();

  // Redirect to rooms list if no room is selected in active booking
  if (!activeBookingRoom) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
        <h2 className="font-serif text-3xl font-bold text-dark-900">No Room Selected</h2>
        <p className="text-gray-500 text-sm mt-2">Please select a room to start your reservation process.</p>
        <button
          onClick={() => navigate('/rooms')}
          className="mt-6 bg-gold-500 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 cursor-pointer"
        >
          Browse Rooms
        </button>
      </div>
    );
  }

  // Local payment form states
  const [cardForm, setCardForm] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [cardErrors, setCardErrors] = useState<any>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<SavedBooking | null>(null);

  // Calculate dates and nights
  const checkInDate = new Date(searchParams.checkIn);
  const checkOutDate = new Date(searchParams.checkOut);
  const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
  const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const getRoomTotalPrice = () => activeBookingRoom.price * nightsCount;
  
  const getExtrasTotalPrice = () => {
    return selectedExtras.reduce((sum, extra) => {
      if (extra.type === 'per_day') {
        return sum + (extra.price * nightsCount * searchParams.guestsCount);
      } else {
        return sum + extra.price;
      }
    }, 0);
  };

  const getTotalBookingPrice = () => {
    return getRoomTotalPrice() + getExtrasTotalPrice();
  };

  // Format Card Number
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    let matches = val.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || '';
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardForm(prev => ({ ...prev, number: parts.join(' ') }));
    } else {
      setCardForm(prev => ({ ...prev, number: val }));
    }
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const errors: any = {};
    if (cardForm.number.replace(/\s/g, '').length !== 16) errors.number = 'Invalid card number';
    if (!cardForm.name) errors.name = 'Cardholder name is required';
    if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry)) errors.expiry = 'Use MM/YY format';
    if (cardForm.cvv.length !== 3) errors.cvv = 'CVV must be 3 digits';

    if (Object.keys(errors).length > 0) {
      setCardErrors(errors);
      return;
    }

    setCardErrors({});
    setIsProcessing(true);

    setTimeout(() => {
      const newBooking = addBooking({
        room: activeBookingRoom,
        search: searchParams,
        extras: selectedExtras,
        guest: guestDetails,
        totalPrice: getTotalBookingPrice()
      });
      
      setConfirmedBooking(newBooking);
      setIsProcessing(false);
      setBookingStep('confirmation');
    }, 2000);
  };

  const handleDone = () => {
    setActiveBookingRoom(null);
    setConfirmedBooking(null);
    setCardForm({ number: '', name: '', expiry: '', cvv: '' });
    navigate('/dashboard');
  };

  return (
    <div className="bg-gold-50/10 min-h-screen">
      <PageHeader 
        title="Complete Booking" 
        breadcrumbs={[{ label: 'Booking Portal' }]} 
        bgImage="/images/hero2.jpg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-16">
        
        {/* Step Navigation Bar */}
        {bookingStep !== 'confirmation' && (
          <div className="bg-white border border-gray-100 p-4 shadow-sm flex flex-wrap justify-between items-center gap-4 mb-8">
            <div className="flex items-center space-x-3">
              <ShoppingBag size={18} className="text-gold-500" />
              <span className="font-sans font-bold text-xs uppercase tracking-widest text-dark-900">Booking Steps</span>
            </div>
            
            <div className="flex items-center space-x-6 text-[10px] font-bold uppercase tracking-wider">
              {[
                { id: 'room_details', label: '1. Review' },
                { id: 'extras', label: '2. Extras' },
                { id: 'guest_info', label: '3. Details' },
                { id: 'payment', label: '4. Payment' }
              ].map((step) => {
                const steps = ['room_details', 'extras', 'guest_info', 'payment'];
                const currentIdx = steps.indexOf(bookingStep);
                const stepIdx = steps.indexOf(step.id);
                const isActive = bookingStep === step.id;
                const isCompleted = stepIdx < currentIdx;

                return (
                  <span 
                    key={step.id}
                    className={`pb-1 border-b-2 transition-colors ${
                      isActive 
                        ? 'border-gold-500 text-gold-500' 
                        : isCompleted 
                          ? 'border-emerald-500 text-emerald-500' 
                          : 'border-transparent text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT AREA: FLOW CONTENT */}
          <div className="lg:col-span-8 bg-white border border-gray-100 p-6 sm:p-8 shadow-sm">
            
            {/* STEP 1: REVIEW */}
            {bookingStep === 'room_details' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-dark-900">Review Your Reservation</h3>
                  <p className="text-xs text-gray-500">Verify your selected dates and room type details before proceeding.</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-5 bg-gold-50/20 border border-gold-100/50 p-4">
                  <img src={activeBookingRoom.image} className="w-full sm:w-36 h-28 object-cover border" />
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-lg text-dark-900">{activeBookingRoom.name}</h4>
                    <p className="text-xs text-gray-500">{activeBookingRoom.description}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-gray-600 font-semibold uppercase tracking-wider pt-2">
                      <span>{activeBookingRoom.size} m²</span>
                      <span>•</span>
                      <span>{activeBookingRoom.beds}</span>
                      <span>•</span>
                      <span>{activeBookingRoom.view}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-gold-600 border-b border-gold-100 pb-1.5">Reservation Details</h5>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs text-gray-600">
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Check In</span>
                      <span className="font-bold text-dark-900">{searchParams.checkIn}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Check Out</span>
                      <span className="font-bold text-dark-900">{searchParams.checkOut}</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Nights Stay</span>
                      <span className="font-bold text-dark-900">{nightsCount} nights</span>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px] uppercase font-bold">Guests Occupancy</span>
                      <span className="font-bold text-dark-900">{searchParams.guestsCount} ({searchParams.adults} Ad, {searchParams.children} Ch)</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-6 mt-6">
                  <div>
                    <span className="text-xs text-gray-400 block">Room Total Cost:</span>
                    <span className="text-dark-900 font-serif text-2xl font-bold">€{getRoomTotalPrice()}</span>
                  </div>
                  <button
                    onClick={() => setBookingStep('extras')}
                    className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors flex items-center space-x-1 cursor-pointer shadow-sm"
                  >
                    <span>Configure Extras</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: EXTRAS */}
            {bookingStep === 'extras' && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-dark-900">Add Optional Extras</h3>
                  <p className="text-xs text-gray-500">Enhance your luxury vacation with our premium resort services.</p>
                </div>

                <div className="space-y-3">
                  {availableExtras.map((extra) => {
                    const isSelected = selectedExtras.some(e => e.id === extra.id);
                    return (
                      <div 
                        key={extra.id}
                        onClick={() => toggleExtra(extra)}
                        className={`border p-4 flex justify-between items-center gap-4 cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-gold-50/30 border-gold-500/50 shadow-sm' 
                            : 'bg-white border-gray-100 hover:border-gold-500/20'
                        }`}
                      >
                        <div className="space-y-1 flex-grow">
                          <div className="flex items-center space-x-2">
                            <div className={`w-4 h-4 border flex items-center justify-center rounded-sm transition-colors ${
                              isSelected ? 'bg-gold-500 border-gold-500 text-dark-950' : 'border-gray-300 bg-white'
                            }`}>
                              {isSelected && <Check size={12} strokeWidth={3} />}
                            </div>
                            <span className="font-sans font-bold text-sm text-dark-900">{extra.name}</span>
                          </div>
                          <p className="text-xs text-gray-500 pl-6 leading-relaxed">{extra.description}</p>
                        </div>
                        
                        <div className="text-right shrink-0">
                          <span className="font-serif font-bold text-sm text-gold-600 block">€{extra.price}</span>
                          <span className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider">
                            {extra.type === 'per_day' ? 'Per Day / Guest' : 'Fixed Price'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-6 mt-6">
                  <div>
                    <span className="text-xs text-gray-400 block">Est. Subtotal:</span>
                    <span className="text-dark-900 font-serif text-2xl font-bold">€{getTotalBookingPrice()}</span>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setBookingStep('room_details')}
                      className="border border-gray-200 hover:border-gold-500 text-gray-500 hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      onClick={() => setBookingStep('guest_info')}
                      className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors flex items-center space-x-1 cursor-pointer shadow-sm"
                    >
                      <span>Guest Details</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: GUEST INFO */}
            {bookingStep === 'guest_info' && (
              <form onSubmit={handleGuestSubmit} className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-dark-900">Guest Information</h3>
                  <p className="text-xs text-gray-500">Please provide contact details for the primary occupant of the room.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">First Name *</label>
                    <input
                      type="text"
                      required
                      value={guestDetails.firstName}
                      onChange={(e) => updateGuestDetails({ firstName: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="John"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Last Name *</label>
                    <input
                      type="text"
                      required
                      value={guestDetails.lastName}
                      onChange={(e) => updateGuestDetails({ lastName: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={guestDetails.email}
                      onChange={(e) => updateGuestDetails({ email: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={guestDetails.phone}
                      onChange={(e) => updateGuestDetails({ phone: e.target.value })}
                      className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Special Requests / Dietary Needs</label>
                  <textarea
                    rows={3}
                    value={guestDetails.specialRequests}
                    onChange={(e) => updateGuestDetails({ specialRequests: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                    placeholder="e.g. High floor, allergen restrictions, early arrival..."
                  />
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-6 mt-6">
                  <div>
                    <span className="text-xs text-gray-400 block">Est. Subtotal:</span>
                    <span className="text-dark-900 font-serif text-2xl font-bold">€{getTotalBookingPrice()}</span>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setBookingStep('extras')}
                      className="border border-gray-200 hover:border-gold-500 text-gray-500 hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors flex items-center space-x-1 cursor-pointer shadow-sm"
                    >
                      <span>Secure Checkout</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* STEP 4: SECURE PAYMENT */}
            {bookingStep === 'payment' && (
              <form onSubmit={handlePaymentSubmit} className="space-y-6">
                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-xl text-dark-900 flex items-center space-x-2">
                    <CreditCard size={20} className="text-gold-500" />
                    <span>Secure Payment</span>
                  </h3>
                  <p className="text-xs text-gray-500">Your billing transaction is fully SSL encrypted and secure.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Card Number *</label>
                    <input
                      type="text"
                      required
                      value={cardForm.number}
                      onChange={handleCardNumberChange}
                      maxLength={19}
                      className={`w-full bg-gray-50 border text-xs py-3 px-4 focus:outline-none transition-colors ${
                        cardErrors.number ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold-500'
                      }`}
                      placeholder="4111 2222 3333 4444"
                    />
                    {cardErrors.number && <span className="text-[10px] text-red-500 font-semibold">{cardErrors.number}</span>}
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Cardholder Name *</label>
                    <input
                      type="text"
                      required
                      value={cardForm.name}
                      onChange={(e) => setCardForm(prev => ({ ...prev, name: e.target.value }))}
                      className={`w-full bg-gray-50 border text-xs py-3 px-4 focus:outline-none transition-colors ${
                        cardErrors.name ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold-500'
                      }`}
                      placeholder="John Doe"
                    />
                    {cardErrors.name && <span className="text-[10px] text-red-500 font-semibold">{cardErrors.name}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Expiry Date *</label>
                      <input
                        type="text"
                        required
                        maxLength={5}
                        value={cardForm.expiry}
                        onChange={(e) => setCardForm(prev => ({ ...prev, expiry: e.target.value }))}
                        className={`w-full bg-gray-50 border text-xs py-3 px-4 focus:outline-none transition-colors ${
                          cardErrors.expiry ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold-500'
                        }`}
                        placeholder="MM/YY"
                      />
                      {cardErrors.expiry && <span className="text-[10px] text-red-500 font-semibold">{cardErrors.expiry}</span>}
                    </div>

                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">CVV *</label>
                      <input
                        type="password"
                        required
                        maxLength={3}
                        value={cardForm.cvv}
                        onChange={(e) => setCardForm(prev => ({ ...prev, cvv: e.target.value.replace(/\D/g, '') }))}
                        className={`w-full bg-gray-50 border text-xs py-3 px-4 focus:outline-none transition-colors ${
                          cardErrors.cvv ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold-500'
                        }`}
                        placeholder="123"
                      />
                      {cardErrors.cvv && <span className="text-[10px] text-red-500 font-semibold">{cardErrors.cvv}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-gray-100 pt-6 mt-6">
                  <div className="flex items-center space-x-1 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    <ShieldCheck size={14} className="text-emerald-500" />
                    <span>SSL Encrypted</span>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setBookingStep('guest_info')}
                      disabled={isProcessing}
                      className="border border-gray-200 hover:border-gold-500 text-gray-500 hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="bg-gold-500 hover:bg-gold-600 disabled:bg-gold-500/50 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3.5 transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                    >
                      {isProcessing ? (
                        <>
                          <span className="w-4 h-4 border-2 border-dark-950 border-t-transparent rounded-full animate-spin"></span>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck size={13} />
                          <span>Pay & Confirm</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* STEP 5: CONFIRMATION VOUCHER */}
            {bookingStep === 'confirmation' && confirmedBooking && (
              <div className="space-y-6 text-center py-4">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                    <Check size={28} strokeWidth={3} />
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-dark-900 mt-2">Reservation Confirmed!</h3>
                  <p className="text-xs text-gray-500 max-w-md mx-auto">
                    Thank you, <span className="font-bold text-dark-900">{confirmedBooking.guest.firstName}</span>! Your luxury stay has been secured. A confirmation voucher has been sent to your email.
                  </p>
                </div>

                {/* Voucher Card */}
                <div className="border border-gold-200 bg-gold-50/10 max-w-md mx-auto text-left overflow-hidden shadow-md">
                  <div className="bg-dark-950 text-white p-4 flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="font-serif text-lg font-bold tracking-widest leading-none">ZANTE</span>
                      <span className="text-[8px] tracking-[0.2em] text-gold-500 font-sans uppercase">HOTEL & SPA</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-gray-400 uppercase font-bold block">Booking ID</span>
                      <span className="text-gold-500 font-sans font-bold text-sm tracking-wider">{confirmedBooking.id}</span>
                    </div>
                  </div>

                  <div className="p-4 space-y-4 text-xs text-gray-600">
                    <div className="grid grid-cols-2 gap-2 border-b border-gold-100/50 pb-3">
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Room Booked</span>
                        <span className="font-bold text-dark-900">{confirmedBooking.room.name}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Nights Stay</span>
                        <span className="font-bold text-dark-900">{nightsCount} nights</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-b border-gold-100/50 pb-3">
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Check-In Date</span>
                        <span className="font-bold text-dark-900">{confirmedBooking.search.checkIn}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Check-Out Date</span>
                        <span className="font-bold text-dark-900">{confirmedBooking.search.checkOut}</span>
                      </div>
                    </div>

                    {confirmedBooking.extras.length > 0 && (
                      <div className="border-b border-gold-100/50 pb-3">
                        <span className="text-gray-400 block text-[9px] uppercase font-bold mb-1">Add-on Extras</span>
                        <div className="flex flex-wrap gap-1.5">
                          {confirmedBooking.extras.map(e => (
                            <span key={e.id} className="bg-gold-100/50 text-gold-800 text-[10px] font-semibold py-0.5 px-2">
                              {e.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-center pt-2">
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Total Paid</span>
                        <span className="text-gold-600 font-serif text-lg font-bold">€{confirmedBooking.totalPrice}</span>
                      </div>
                      
                      <div className="flex flex-col items-end">
                        <div className="w-24 h-6 bg-[repeating-linear-gradient(90deg,#000,#000_1px,transparent_1px,transparent_4px,#000_4px,#000_6px,transparent_6px,transparent_10deg)] opacity-70"></div>
                        <span className="text-[7px] text-gray-400 font-mono tracking-widest mt-1">{confirmedBooking.id}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-center">
                  <button
                    onClick={handleDone}
                    className="bg-dark-950 hover:bg-gold-500 hover:text-dark-950 text-white font-sans text-xs font-bold tracking-widest uppercase px-8 py-3.5 transition-colors cursor-pointer"
                  >
                    Go to My Bookings
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT AREA: STICKY SUMMARY SIDEBAR */}
          {bookingStep !== 'confirmation' && (
            <div className="lg:col-span-4 bg-white border border-gray-100 p-6 shadow-sm space-y-6 lg:sticky lg:top-24">
              <h4 className="font-serif font-bold text-base text-dark-900 border-b border-gray-100 pb-2">Booking Summary</h4>
              
              <div className="space-y-4 text-xs text-gray-600">
                <div className="flex justify-between font-bold text-dark-900">
                  <span>{activeBookingRoom.name} x {nightsCount} nights</span>
                  <span>€{getRoomTotalPrice()}</span>
                </div>
                
                {selectedExtras.length > 0 && (
                  <div className="space-y-2 border-t border-gray-50 pt-3">
                    <span className="text-gray-400 block text-[9px] uppercase font-bold">Selected Extras</span>
                    {selectedExtras.map(extra => (
                      <div key={extra.id} className="flex justify-between text-gray-500">
                        <span>{extra.name}</span>
                        <span>+€{extra.type === 'per_day' ? (extra.price * nightsCount * searchParams.guestsCount) : extra.price}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="border-t border-gold-100 pt-4 flex justify-between items-center text-sm font-bold text-dark-900">
                  <span>Grand Total:</span>
                  <span className="text-gold-600 font-serif text-xl">€{getTotalBookingPrice()}</span>
                </div>
              </div>

              <div className="bg-gold-50/20 border border-gold-100/50 p-4 rounded text-[10px] text-gray-500 space-y-1.5">
                <p>✓ Best Rate Guaranteed</p>
                <p>✓ Direct Booking Perks Enabled</p>
                <p>✓ Secure 256-bit SSL checkout</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
