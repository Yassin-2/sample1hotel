import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Check, Trash2, Star, CreditCard, ChevronRight, CheckCircle2, ShieldCheck, Mail, MapPin, Sparkles, MessageSquare, Clock, Plus, Minus } from 'lucide-react';
import { useBooking, availableExtras, BookingExtra, SavedBooking } from '../context/BookingContext';
import { Room } from '../data/hotelData';

export const Modals: React.FC = () => {
  const {
    activeRoomModal, setActiveRoomModal,
    activeBlogModal, setActiveBlogModal,
    activeVideoModal, setActiveVideoModal,
    activeSpaModal, setActiveSpaModal,
    activeRestaurantModal, setActiveRestaurantModal,
    showDashboard, setShowDashboard,
    
    // Booking Flow
    activeBookingRoom, setActiveBookingRoom,
    selectedExtras, toggleExtra,
    guestDetails, updateGuestDetails,
    bookingStep, setBookingStep,
    searchParams, updateSearchParams,
    addBooking,
    
    // Saved bookings
    savedBookings, cancelBooking
  } = useBooking();

  // --- LOCAL STATES ---
  // Blog comments state
  const [blogComments, setBlogComments] = useState<any[]>([]);
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentNameText] = useState('');
  
  // Spa reservation state
  const [spaForm, setSpaForm] = useState({ date: '', time: '', treatment: 'massage', guests: 1 });
  const [spaSuccess, setSpaSuccess] = useState(false);
  
  // Restaurant reservation state
  const [restaurantForm, setRestaurantForm] = useState({ date: '', time: '', guests: 2, meal: 'dinner' });
  const [restaurantSuccess, setRestaurantSuccess] = useState(false);

  // Credit card form state
  const [cardForm, setCardForm] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [cardErrors, setCardFormErrors] = useState<any>({});
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [finishedBooking, setFinishedBooking] = useState<SavedBooking | null>(null);

  // Sync comments when blog modal opens
  useEffect(() => {
    if (activeBlogModal) {
      setBlogComments(activeBlogModal.comments);
    }
  }, [activeBlogModal]);

  // --- CALCULATE DATES AND NIGHTS ---
  const checkInDate = new Date(searchParams.checkIn);
  const checkOutDate = new Date(searchParams.checkOut);
  const diffTime = Math.abs(checkOutDate.getTime() - checkInDate.getTime());
  const nightsCount = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // --- CALC PRICING ---
  const getRoomTotalPrice = (room: Room) => room.price * nightsCount;
  
  const getExtrasTotalPrice = () => {
    return selectedExtras.reduce((sum, extra) => {
      if (extra.type === 'per_day') {
        return sum + (extra.price * nightsCount * searchParams.guestsCount);
      } else {
        return sum + extra.price;
      }
    }, 0);
  };

  const getTotalBookingPrice = (room: Room) => {
    return getRoomTotalPrice(room) + getExtrasTotalPrice();
  };

  // --- SUBMIT COMMENT ---
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCommentName && newCommentText) {
      const newComment = {
        author: newCommentName,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        text: newCommentText
      };
      setBlogComments([...blogComments, newComment]);
      setNewCommentName('');
      setNewCommentNameText('');
    }
  };

  // --- BOOKING STEP SUBMITS ---
  const handleExtrasSubmit = () => {
    setBookingStep('guest_info');
  };

  const handleGuestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStep('payment');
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

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const errors: any = {};
    if (cardForm.number.replace(/\s/g, '').length !== 16) errors.number = 'Invalid card number';
    if (!cardForm.name) errors.name = 'Cardholder name is required';
    if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry)) errors.expiry = 'Use MM/YY format';
    if (cardForm.cvv.length !== 3) errors.cvv = 'CVV must be 3 digits';

    if (Object.keys(errors).length > 0) {
      setCardFormErrors(errors);
      return;
    }

    setCardFormErrors({});
    setIsProcessingPayment(true);

    // Simulate payment processing
    setTimeout(() => {
      if (activeBookingRoom) {
        const newBooking = addBooking({
          room: activeBookingRoom,
          search: searchParams,
          extras: selectedExtras,
          guest: guestDetails,
          totalPrice: getTotalBookingPrice(activeBookingRoom)
        });
        
        setFinishedBooking(newBooking);
        setIsProcessingPayment(false);
        setBookingStep('confirmation');
      }
    }, 2000);
  };

  const closeBookingFlow = () => {
    setActiveBookingRoom(null);
    setFinishedBooking(null);
    setCardForm({ number: '', name: '', expiry: '', cvv: '' });
  };

  // --- SPA RESERVATION ---
  const handleSpaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSpaSuccess(true);
    setTimeout(() => {
      setSpaSuccess(false);
      setActiveSpaModal(false);
      setSpaForm({ date: '', time: '', treatment: 'massage', guests: 1 });
    }, 3000);
  };

  // --- RESTAURANT RESERVATION ---
  const handleRestaurantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRestaurantSuccess(true);
    setTimeout(() => {
      setRestaurantSuccess(false);
      setActiveRestaurantModal(false);
      setRestaurantForm({ date: '', time: '', guests: 2, meal: 'dinner' });
    }, 3000);
  };

  return (
    <>
      {/* 1. ROOM DETAILS MODAL */}
      {activeRoomModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveRoomModal(null)}
              className="absolute top-4 right-4 z-10 bg-dark-950/80 hover:bg-gold-500 text-white hover:text-dark-950 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Hero Image */}
            <div className="h-64 sm:h-96 w-full relative">
              <img 
                src={activeRoomModal.image} 
                alt={activeRoomModal.name} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-6 left-6 sm:left-8 text-white">
                <span className="text-gold-500 text-xs font-bold tracking-widest uppercase">{activeRoomModal.view}</span>
                <h2 className="font-serif font-bold text-2xl sm:text-4xl mt-1">{activeRoomModal.name}</h2>
              </div>
              <div className="absolute bottom-6 right-6 sm:right-8 bg-gold-500 text-dark-950 font-sans font-bold text-sm py-2 px-4 shadow-md">
                €{activeRoomModal.price} <span className="text-xs font-normal">/ Night</span>
              </div>
            </div>

            {/* Room Info */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Descriptions & Amenities */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className="font-serif font-bold text-lg text-dark-900 mb-3 border-b border-gray-100 pb-2">Room Overview</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{activeRoomModal.longDescription}</p>
                </div>

                {/* Attributes */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-gold-50/30 p-4 border border-gold-100/50 text-xs text-gray-600 font-semibold uppercase tracking-wider">
                  <div>
                    <span className="text-gray-400 block text-[9px]">Room Size</span>
                    <span className="text-dark-900 font-bold text-sm mt-0.5 block">{activeRoomModal.size} m²</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px]">Capacity</span>
                    <span className="text-dark-900 font-bold text-sm mt-0.5 block">Max {activeRoomModal.guests} Guests</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px]">Bed Type</span>
                    <span className="text-dark-900 font-bold text-xs mt-1 block leading-tight">{activeRoomModal.beds}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[9px]">Room View</span>
                    <span className="text-dark-900 font-bold text-xs mt-1 block leading-tight">{activeRoomModal.view}</span>
                  </div>
                </div>

                {/* Amenities Grid */}
                <div>
                  <h3 className="font-serif font-bold text-lg text-dark-900 mb-4 border-b border-gray-100 pb-2">Room Amenities</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {activeRoomModal.amenities.map((amenity, idx) => (
                      <div key={idx} className="flex items-center space-x-2.5 text-xs text-gray-600 font-medium">
                        <span className="w-1.5 h-1.5 bg-gold-500 rounded-full" />
                        <span>{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Quick Booking Form */}
              <div className="lg:col-span-4 bg-gold-50/20 border border-gold-100 p-5 self-start">
                <h4 className="font-serif font-bold text-base text-dark-900 mb-4">Book This Room</h4>
                
                <div className="space-y-4">
                  <div className="text-xs text-gray-500 flex justify-between">
                    <span>Base Rate:</span>
                    <span className="font-bold text-dark-900">€{activeRoomModal.price} / night</span>
                  </div>
                  <div className="text-xs text-gray-500 flex justify-between">
                    <span>Selected Dates:</span>
                    <span className="font-bold text-dark-900">{searchParams.checkIn} to {searchParams.checkOut}</span>
                  </div>
                  <div className="text-xs text-gray-500 flex justify-between border-b border-gold-100 pb-3">
                    <span>Nights Count:</span>
                    <span className="font-bold text-dark-900">{nightsCount} {nightsCount === 1 ? 'night' : 'nights'}</span>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm font-bold text-dark-900 pt-1">
                    <span>Total Est:</span>
                    <span className="text-gold-600 font-serif text-lg">€{getRoomTotalPrice(activeRoomModal)}</span>
                  </div>

                  <button
                    onClick={() => {
                      setActiveRoomModal(null);
                      setActiveBookingRoom(activeRoomModal);
                      setBookingStep('extras');
                    }}
                    className="w-full bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3 text-center transition-colors cursor-pointer shadow-sm mt-4"
                  >
                    Configure Booking
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 2. BLOG POST DETAILS MODAL */}
      {activeBlogModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
            
            {/* Close Button */}
            <button 
              onClick={() => setActiveBlogModal(null)}
              className="absolute top-4 right-4 z-10 bg-dark-950/80 hover:bg-gold-500 text-white hover:text-dark-950 p-2 rounded-full transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Post Image */}
            <div className="h-56 sm:h-80 w-full relative">
              <img 
                src={activeBlogModal.image} 
                alt={activeBlogModal.title} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="bg-gold-500 text-dark-950 py-1 px-2.5 text-[9px] font-bold tracking-wider uppercase">{activeBlogModal.category}</span>
                <h2 className="font-serif font-bold text-xl sm:text-3xl mt-2 leading-tight">{activeBlogModal.title}</h2>
              </div>
            </div>

            {/* Post Content */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Meta information */}
              <div className="flex items-center space-x-4 text-[10px] text-gray-500 font-bold uppercase tracking-wider border-b border-gray-100 pb-4">
                <div className="flex items-center space-x-1">
                  <Calendar size={12} className="text-gold-500" />
                  <span>{activeBlogModal.date}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={12} className="text-gold-500" />
                  <span>{activeBlogModal.readTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User size={12} className="text-gold-500" />
                  <span>By {activeBlogModal.author}</span>
                </div>
              </div>

              {/* Text content split by newlines */}
              <div className="text-gray-600 text-sm leading-relaxed space-y-4">
                {activeBlogModal.content.split('\n\n').map((paragraph: string, idx: number) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Comments Section */}
              <div className="border-t border-gray-100 pt-6 space-y-6">
                <h3 className="font-serif font-bold text-lg text-dark-900 flex items-center space-x-2">
                  <MessageSquare size={18} className="text-gold-500" />
                  <span>Comments ({blogComments.length})</span>
                </h3>

                {/* Comments List */}
                {blogComments.length === 0 ? (
                  <p className="text-xs text-gray-400 italic">No comments yet. Be the first to share your thoughts!</p>
                ) : (
                  <div className="space-y-4">
                    {blogComments.map((comment: any, idx: number) => (
                      <div key={idx} className="bg-gold-50/20 border border-gold-100/50 p-4 rounded text-xs">
                        <div className="flex justify-between items-center mb-1.5">
                          <span className="font-bold text-dark-900">{comment.author}</span>
                          <span className="text-[10px] text-gray-400">{comment.date}</span>
                        </div>
                        <p className="text-gray-600 leading-relaxed">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Write a comment form */}
                <form onSubmit={handleAddComment} className="space-y-4 pt-2">
                  <h4 className="font-serif font-bold text-sm text-dark-900">Leave a Reply</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={newCommentName}
                      onChange={(e) => setNewCommentName(e.target.value)}
                      placeholder="Your Name *"
                      className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors"
                    />
                  </div>
                  
                  <textarea
                    required
                    rows={3}
                    value={newCommentText}
                    onChange={(e) => setNewCommentNameText(e.target.value)}
                    placeholder="Write your comment here... *"
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                  />

                  <button
                    type="submit"
                    className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-[10px] font-bold tracking-widest uppercase px-5 py-2.5 transition-colors cursor-pointer"
                  >
                    Post Comment
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. VIDEO PLAYER MODAL */}
      {activeVideoModal && (
        <div 
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setActiveVideoModal(false)}
        >
          <button 
            onClick={() => setActiveVideoModal(false)}
            className="absolute top-6 right-6 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X size={32} />
          </button>

          <div className="w-full max-w-4xl aspect-video bg-black shadow-2xl relative border-4 border-white/5" onClick={(e) => e.stopPropagation()}>
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" // Placeholder video link, or a beautiful travel video
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}

      {/* 4. BOOKING FLOW MODAL (THE WIZARD) */}
      {activeBookingRoom && (
        <div className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col relative">
            
            {/* Close Trigger */}
            {bookingStep !== 'confirmation' && (
              <button 
                onClick={closeBookingFlow}
                className="absolute top-4 right-4 z-10 bg-dark-950/80 hover:bg-gold-500 text-white hover:text-dark-950 p-1.5 rounded-full transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            )}

            {/* Header / Step Indicator */}
            <div className="bg-dark-950 text-white px-6 py-5 border-b border-gray-800">
              <span className="text-[10px] tracking-widest uppercase font-bold text-gold-500">Hotel Zante Booking Portal</span>
              <h3 className="font-serif font-bold text-lg sm:text-xl mt-0.5">Complete Your Reservation</h3>
              
              {/* Step indicator bar */}
              {bookingStep !== 'confirmation' && (
                <div className="grid grid-cols-4 gap-2 mt-4 text-[9px] font-bold uppercase tracking-wider text-center">
                  {[
                    { id: 'room_details', label: '1. Review' },
                    { id: 'extras', label: '2. Extras' },
                    { id: 'guest_info', label: '3. Details' },
                    { id: 'payment', label: '4. Payment' }
                  ].map((step, idx) => {
                    const steps = ['room_details', 'extras', 'guest_info', 'payment'];
                    const currentIdx = steps.indexOf(bookingStep);
                    const stepIdx = steps.indexOf(step.id);
                    const isActive = bookingStep === step.id;
                    const isCompleted = stepIdx < currentIdx;

                    return (
                      <div 
                        key={step.id} 
                        className={`pb-1 border-b-2 transition-colors ${
                          isActive 
                            ? 'border-gold-500 text-gold-500' 
                            : isCompleted 
                              ? 'border-emerald-500 text-emerald-500' 
                              : 'border-gray-800 text-gray-500'
                        }`}
                      >
                        {step.label}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Content Body */}
            <div className="p-6 flex-grow overflow-y-auto">
              
              {/* STEP 1: ROOM DETAILS REVIEW */}
              {bookingStep === 'room_details' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row gap-5 bg-gold-50/20 border border-gold-100 p-4">
                    <img src={activeBookingRoom.image} className="w-full sm:w-36 h-28 object-cover border border-gold-100 shadow-sm" />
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

                  <div className="space-y-4">
                    <h5 className="font-sans font-bold text-xs uppercase tracking-widest text-gold-600 border-b border-gold-100 pb-1.5">Reservation Parameters</h5>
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
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Nights</span>
                        <span className="font-bold text-dark-900">{nightsCount} nights</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block text-[9px] uppercase font-bold">Guests</span>
                        <span className="font-bold text-dark-900">{searchParams.guestsCount} ({searchParams.adults} Ad, {searchParams.children} Ch)</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                    <div>
                      <span className="text-xs text-gray-400 block">Room Base Cost:</span>
                      <span className="text-dark-900 font-serif text-xl font-bold">€{getRoomTotalPrice(activeBookingRoom)}</span>
                    </div>
                    <button
                      onClick={() => setBookingStep('extras')}
                      className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors flex items-center space-x-1 cursor-pointer"
                    >
                      <span>Add Optional Extras</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: ADD EXTRAS */}
              {bookingStep === 'extras' && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-lg text-dark-900">Enhance Your Stay</h4>
                    <p className="text-xs text-gray-500">Select any extra services you would like to add to your luxury reservation.</p>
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
                              ? 'bg-gold-50/40 border-gold-500/50 shadow-sm' 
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

                  <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                    <div>
                      <span className="text-xs text-gray-400 block">Est. Subtotal:</span>
                      <span className="text-dark-900 font-serif text-xl font-bold">€{getTotalBookingPrice(activeBookingRoom)}</span>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setBookingStep('room_details')}
                        className="border border-gray-200 hover:border-gold-500 text-gray-500 hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        onClick={handleExtrasSubmit}
                        className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Guest Details</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: GUEST INFORMATION FORM */}
              {bookingStep === 'guest_info' && (
                <form onSubmit={handleGuestSubmit} className="space-y-6">
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-lg text-dark-900">Guest Information</h4>
                    <p className="text-xs text-gray-500">Please provide the details of the primary guest occupying the room.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">First Name *</label>
                      <input
                        type="text"
                        required
                        value={guestDetails.firstName}
                        onChange={(e) => updateGuestDetails({ firstName: e.target.value })}
                        className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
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
                        className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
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
                        className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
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
                        className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col space-y-1.5">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Special Requests / Preferences</label>
                    <textarea
                      rows={3}
                      value={guestDetails.specialRequests}
                      onChange={(e) => updateGuestDetails({ specialRequests: e.target.value })}
                      className="w-full bg-white border border-gray-200 text-xs py-3 px-4 focus:outline-none focus:border-gold-500 transition-colors resize-none"
                      placeholder="e.g. High floor, dietary restrictions, airport shuttle flight number, etc."
                    />
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                    <div>
                      <span className="text-xs text-gray-400 block">Est. Subtotal:</span>
                      <span className="text-dark-900 font-serif text-xl font-bold">€{getTotalBookingPrice(activeBookingRoom)}</span>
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
                        className="bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors flex items-center space-x-1 cursor-pointer"
                      >
                        <span>Secure Checkout</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 4: PAYMENT SIMULATION */}
              {bookingStep === 'payment' && (
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  <div className="space-y-1">
                    <h4 className="font-serif font-bold text-lg text-dark-900">Secure Payment</h4>
                    <p className="text-xs text-gray-500">Your transaction is fully encrypted. Enter your billing details below.</p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-gold-50/20 border border-gold-100 p-4 space-y-2 text-xs">
                    <div className="flex justify-between font-bold text-dark-900 border-b border-gold-100/50 pb-2">
                      <span>Room ({activeBookingRoom.name} x {nightsCount} nights)</span>
                      <span>€{getRoomTotalPrice(activeBookingRoom)}</span>
                    </div>
                    {selectedExtras.map(extra => (
                      <div key={extra.id} className="flex justify-between text-gray-500">
                        <span>{extra.name}</span>
                        <span>+€{extra.type === 'per_day' ? (extra.price * nightsCount * searchParams.guestsCount) : extra.price}</span>
                      </div>
                    ))}
                    <div className="flex justify-between font-bold text-dark-900 text-sm pt-2 border-t border-gold-100/50">
                      <span>Total Amount:</span>
                      <span className="text-gold-600 font-serif text-base">€{getTotalBookingPrice(activeBookingRoom)}</span>
                    </div>
                  </div>

                  {/* Credit Card Inputs */}
                  <div className="space-y-4">
                    <div className="flex flex-col space-y-1.5">
                      <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500 flex items-center space-x-1">
                        <CreditCard size={11} />
                        <span>Card Number *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={cardForm.number}
                        onChange={handleCardNumberChange}
                        maxLength={19}
                        className={`w-full bg-white border text-xs py-3 px-4 focus:outline-none transition-colors ${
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
                        className={`w-full bg-white border text-xs py-3 px-4 focus:outline-none transition-colors ${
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
                          className={`w-full bg-white border text-xs py-3 px-4 focus:outline-none transition-colors ${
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
                          className={`w-full bg-white border text-xs py-3 px-4 focus:outline-none transition-colors ${
                            cardErrors.cvv ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-gold-500'
                          }`}
                          placeholder="123"
                        />
                        {cardErrors.cvv && <span className="text-[10px] text-red-500 font-semibold">{cardErrors.cvv}</span>}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                    <div className="flex items-center space-x-1.5 text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      <ShieldCheck size={14} className="text-emerald-500" />
                      <span>SSL Encrypted</span>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        type="button"
                        onClick={() => setBookingStep('guest_info')}
                        disabled={isProcessingPayment}
                        className="border border-gray-200 hover:border-gold-500 text-gray-500 hover:text-gold-500 font-sans text-xs font-bold tracking-widest uppercase px-5 py-3 transition-colors cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isProcessingPayment}
                        className="bg-gold-500 hover:bg-gold-600 disabled:bg-gold-500/50 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors flex items-center justify-center space-x-2 shadow-md cursor-pointer"
                      >
                        {isProcessingPayment ? (
                          <>
                            <span className="w-4 h-4 border-2 border-dark-950 border-t-transparent rounded-full animate-spin"></span>
                            <span>Authorizing...</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck size={13} />
                            <span>Authorize & Book</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* STEP 5: BOOKING CONFIRMATION VOUCHER */}
              {bookingStep === 'confirmation' && finishedBooking && (
                <div className="space-y-6 text-center py-4">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 text-emerald-500 rounded-full flex items-center justify-center shadow-sm">
                      <Check size={28} strokeWidth={3} />
                    </div>
                    <h4 className="font-serif font-bold text-2xl text-dark-900 mt-2">Booking Confirmed!</h4>
                    <p className="text-xs text-gray-500 max-w-md mx-auto">
                      Thank you, <span className="font-bold text-dark-900">{finishedBooking.guest.firstName}</span>! Your luxury stay at Zante Hotel & Spa has been successfully reserved. A confirmation voucher has been sent to <span className="font-semibold text-gold-600">{finishedBooking.guest.email}</span>.
                    </p>
                  </div>

                  {/* Voucher Card */}
                  <div className="border border-gold-200 bg-gold-50/10 max-w-md mx-auto text-left overflow-hidden shadow-md">
                    {/* Header */}
                    <div className="bg-dark-950 text-white p-4 flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="font-serif text-lg font-bold tracking-widest leading-none">ZANTE</span>
                        <span className="text-[8px] tracking-[0.2em] text-gold-500 font-sans uppercase">HOTEL & SPA</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] text-gray-400 uppercase font-bold block">Booking ID</span>
                        <span className="text-gold-500 font-sans font-bold text-sm tracking-wider">{finishedBooking.id}</span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-4 space-y-4 text-xs text-gray-600">
                      <div className="grid grid-cols-2 gap-2 border-b border-gold-100/50 pb-3">
                        <div>
                          <span className="text-gray-400 block text-[9px] uppercase font-bold">Room Booked</span>
                          <span className="font-bold text-dark-900">{finishedBooking.room.name}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block text-[9px] uppercase font-bold">Nights Stay</span>
                          <span className="font-bold text-dark-900">{nightsCount} nights</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 border-b border-gold-100/50 pb-3">
                        <div>
                          <span className="text-gray-400 block text-[9px] uppercase font-bold">Check-In Date</span>
                          <span className="font-bold text-dark-900">{finishedBooking.search.checkIn}</span>
                        </div>
                        <div>
                          <span className="text-gray-400 block text-[9px] uppercase font-bold">Check-Out Date</span>
                          <span className="font-bold text-dark-900">{finishedBooking.search.checkOut}</span>
                        </div>
                      </div>

                      {finishedBooking.extras.length > 0 && (
                        <div className="border-b border-gold-100/50 pb-3">
                          <span className="text-gray-400 block text-[9px] uppercase font-bold mb-1">Add-on Extras</span>
                          <div className="flex flex-wrap gap-1.5">
                            {finishedBooking.extras.map(e => (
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
                          <span className="text-gold-600 font-serif text-lg font-bold">€{finishedBooking.totalPrice}</span>
                        </div>
                        
                        {/* Barcode Mockup */}
                        <div className="flex flex-col items-end">
                          <div className="w-24 h-6 bg-[repeating-linear-gradient(90deg,#000,#000_1px,transparent_1px,transparent_4px,#000_4px,#000_6px,transparent_6px,transparent_10deg)] opacity-70"></div>
                          <span className="text-[7px] text-gray-400 font-mono tracking-widest mt-1">{finishedBooking.id}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-center space-x-3">
                    <button
                      onClick={closeBookingFlow}
                      className="bg-dark-950 hover:bg-gold-500 hover:text-dark-950 text-white font-sans text-xs font-bold tracking-widest uppercase px-6 py-3 transition-colors cursor-pointer"
                    >
                      Done & Close
                    </button>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

      {/* 5. SPA RESERVATION MODAL */}
      {activeSpaModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-md w-full shadow-2xl relative p-6 sm:p-8">
            <button 
              onClick={() => setActiveSpaModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="text-center mb-6 space-y-1">
              <Sparkles size={24} className="text-gold-500 mx-auto" />
              <h3 className="font-serif font-bold text-xl text-dark-900">Book Spa Treatment</h3>
              <p className="text-xs text-gray-500">Reserve your holistic session at Aura Spa.</p>
            </div>

            {spaSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 flex items-start space-x-3 mb-4 animate-fadeIn">
                <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold">Reservation Confirmed!</h4>
                  <p className="mt-1">Your Aura Spa session has been successfully booked. We will verify your requested slot and email you a reservation slip.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSpaSubmit} className="space-y-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Select Treatment</label>
                  <select
                    value={spaForm.treatment}
                    onChange={(e) => setSpaForm(prev => ({ ...prev, treatment: e.target.value }))}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  >
                    <option value="massage">Aura Signature Massage (60 min) - €85</option>
                    <option value="hotstone">Therapeutic Hot Stone Massage (75 min) - €110</option>
                    <option value="facial">Marine Biotech Facial Care (45 min) - €70</option>
                    <option value="honeywrap">Organic Honey & Olive Oil Wrap (60 min) - €90</option>
                    <option value="sound">Tibetan Sound-Healing Session (60 min) - €80</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Select Date</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={spaForm.date}
                      onChange={(e) => setSpaForm(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Select Time</label>
                    <input
                      type="time"
                      required
                      min="08:00"
                      max="20:00"
                      value={spaForm.time}
                      onChange={(e) => setSpaForm(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Number of Guests</label>
                  <div className="flex items-center border border-gray-200 w-28">
                    <button
                      type="button"
                      onClick={() => setSpaForm(p => ({ ...p, guests: Math.max(1, p.guests - 1) }))}
                      className="px-3 py-2 border-r border-gray-200 text-gray-500 hover:bg-gray-50"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="flex-grow text-center text-xs font-bold text-dark-900">{spaForm.guests}</span>
                    <button
                      type="button"
                      onClick={() => setSpaForm(p => ({ ...p, guests: Math.min(4, p.guests + 1) }))}
                      className="px-3 py-2 border-l border-gray-200 text-gray-500 hover:bg-gray-50"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3 text-center transition-colors shadow-sm cursor-pointer mt-2"
                >
                  Book Aura Spa Slot
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 6. RESTAURANT RESERVATION MODAL */}
      {activeRestaurantModal && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-md w-full shadow-2xl relative p-6 sm:p-8">
            <button 
              onClick={() => setActiveRestaurantModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="text-center mb-6 space-y-1">
              <Sparkles size={24} className="text-gold-500 mx-auto" />
              <h3 className="font-serif font-bold text-xl text-dark-900">Ambrosia Fine Dining</h3>
              <p className="text-xs text-gray-500">Reserve your table overlooking the sea.</p>
            </div>

            {restaurantSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-5 flex items-start space-x-3 mb-4 animate-fadeIn">
                <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                <div className="text-xs">
                  <h4 className="font-bold">Table Reserved!</h4>
                  <p className="mt-1">Your dinner table at Ambrosia has been successfully reserved. We look forward to hosting you for an exquisite dining experience.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleRestaurantSubmit} className="space-y-4">
                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Meal Session</label>
                  <select
                    value={restaurantForm.meal}
                    onChange={(e) => setRestaurantForm(prev => ({ ...prev, meal: e.target.value }))}
                    className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                  >
                    <option value="breakfast">Buffet Breakfast Session (07:30 AM - 10:30 AM)</option>
                    <option value="lunch">Gourmet Lunch Session (12:30 PM - 03:30 PM)</option>
                    <option value="dinner">Candlelit Dinner Session (07:00 PM - 11:00 PM)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Select Date</label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split('T')[0]}
                      value={restaurantForm.date}
                      onChange={(e) => setRestaurantForm(prev => ({ ...prev, date: e.target.value }))}
                      className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    />
                  </div>
                  
                  <div className="flex flex-col space-y-1">
                    <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Select Time</label>
                    <input
                      type="time"
                      required
                      value={restaurantForm.time}
                      onChange={(e) => setRestaurantForm(prev => ({ ...prev, time: e.target.value }))}
                      className="w-full bg-white border border-gray-200 text-xs py-2.5 px-3 focus:outline-none focus:border-gold-500 transition-colors cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-col space-y-1">
                  <label className="text-[10px] tracking-wider uppercase font-bold text-gray-500">Number of Guests</label>
                  <div className="flex items-center border border-gray-200 w-28">
                    <button
                      type="button"
                      onClick={() => setRestaurantForm(p => ({ ...p, guests: Math.max(1, p.guests - 1) }))}
                      className="px-3 py-2 border-r border-gray-200 text-gray-500 hover:bg-gray-50"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="flex-grow text-center text-xs font-bold text-dark-900">{restaurantForm.guests}</span>
                    <button
                      type="button"
                      onClick={() => setRestaurantForm(p => ({ ...p, guests: Math.min(12, p.guests + 1) }))}
                      className="px-3 py-2 border-l border-gray-200 text-gray-500 hover:bg-gray-50"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gold-500 hover:bg-gold-600 text-dark-950 font-sans text-xs font-bold tracking-widest uppercase py-3 text-center transition-colors shadow-sm cursor-pointer mt-2"
                >
                  Book Table Table
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 7. DASHBOARD MODAL (MY BOOKINGS) */}
      {showDashboard && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
          <div className="bg-white max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl relative p-6 sm:p-8">
            <button 
              onClick={() => setShowDashboard(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-dark-900 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="border-b border-gray-100 pb-4 mb-6">
              <h3 className="font-serif font-bold text-2xl text-dark-900">My Reservations</h3>
              <p className="text-xs text-gray-500 mt-0.5">View and manage your active and past reservations.</p>
            </div>

            {savedBookings.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-gray-200 rounded flex flex-col items-center justify-center space-y-3">
                <Calendar size={32} className="text-gray-300" />
                <p className="text-gray-500 text-sm font-medium">You have no active reservations yet.</p>
                <p className="text-xs text-gray-400 max-w-xs leading-relaxed">Book a room on our homepage or select dates to check availability and experience true luxury.</p>
              </div>
            ) : (
              <div className="space-y-6">
                {savedBookings.map((booking) => (
                  <div 
                    key={booking.id}
                    className={`border p-4 flex flex-col sm:flex-row justify-between gap-4 transition-all relative ${
                      booking.status === 'cancelled' 
                        ? 'border-gray-200 bg-gray-50/50 opacity-60' 
                        : 'border-gold-100 bg-gold-50/10'
                    }`}
                  >
                    {/* Status Badge */}
                    <span className={`absolute top-4 right-4 text-[9px] font-bold uppercase tracking-wider py-0.5 px-2 ${
                      booking.status === 'confirmed' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {booking.status}
                    </span>

                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                      <img src={booking.room.image} className="w-24 h-20 object-cover border border-gray-100 shadow-sm" />
                      <div className="space-y-1.5 text-xs text-gray-600">
                        <div>
                          <span className="text-[10px] text-gold-600 font-bold uppercase tracking-wider">{booking.id}</span>
                          <h4 className="font-serif font-bold text-sm text-dark-900 mt-0.5">{booking.room.name}</h4>
                        </div>
                        
                        <div className="space-y-0.5">
                          <p><span className="font-semibold text-dark-900">Dates:</span> {booking.search.checkIn} to {booking.search.checkOut}</p>
                          <p><span className="font-semibold text-dark-900">Guest:</span> {booking.guest.firstName} {booking.guest.lastName} ({booking.guest.email})</p>
                          {booking.extras.length > 0 && (
                            <p><span className="font-semibold text-dark-900">Extras:</span> {booking.extras.map(e => e.name).join(', ')}</p>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between items-end shrink-0 sm:border-l sm:border-gray-100 sm:pl-4">
                      <div className="text-right">
                        <span className="text-[9px] text-gray-400 font-semibold uppercase block">Total Price</span>
                        <span className="text-gold-600 font-serif text-base font-bold">€{booking.totalPrice}</span>
                      </div>

                      {booking.status === 'confirmed' && (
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
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
