import React, { createContext, useContext, useState, useEffect } from 'react';
import { Room, roomsData } from '../data/hotelData';

export interface BookingSearch {
  checkIn: string;
  checkOut: string;
  guestsCount: number;
  adults: number;
  children: number;
  roomType: string;
  branchId: string;
}

export interface BookingExtra {
  id: string;
  name: string;
  price: number;
  type: 'per_day' | 'fixed';
  description: string;
}

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

export interface SavedBooking {
  id: string;
  room: Room;
  search: BookingSearch;
  extras: BookingExtra[];
  guest: GuestDetails;
  totalPrice: number;
  bookingDate: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

interface BookingContextType {
  // Search state
  searchParams: BookingSearch;
  updateSearchParams: (params: Partial<BookingSearch>) => void;
  isSearching: boolean;
  setIsSearching: (val: boolean) => void;
  searchResults: Room[];
  performSearch: () => void;
  
  // Active booking process
  activeBookingRoom: Room | null;
  setActiveBookingRoom: (room: Room | null) => void;
  selectedExtras: BookingExtra[];
  toggleExtra: (extra: BookingExtra) => void;
  guestDetails: GuestDetails;
  updateGuestDetails: (details: Partial<GuestDetails>) => void;
  bookingStep: 'room_details' | 'extras' | 'guest_info' | 'payment' | 'confirmation';
  setBookingStep: (step: 'room_details' | 'extras' | 'guest_info' | 'payment' | 'confirmation') => void;
  
  // Saved Bookings
  savedBookings: SavedBooking[];
  addBooking: (booking: Omit<SavedBooking, 'id' | 'bookingDate' | 'status'>) => SavedBooking;
  cancelBooking: (id: string) => void;
  
  // Available Extras
  availableExtras: BookingExtra[];
  
  // General Modal / UI states
  activeRoomModal: Room | null;
  setActiveRoomModal: (room: Room | null) => void;
  activeBlogModal: any | null;
  setActiveBlogModal: (post: any | null) => void;
  activeVideoModal: boolean;
  setActiveVideoModal: (val: boolean) => void;
  activeSpaModal: boolean;
  setActiveSpaModal: (val: boolean) => void;
  activeRestaurantModal: boolean;
  setActiveRestaurantModal: (val: boolean) => void;
  showDashboard: boolean;
  setShowDashboard: (val: boolean) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const defaultSearch = (): BookingSearch => {
  const checkInDate = new Date();
  checkInDate.setDate(checkInDate.getDate() + 1); // tomorrow
  const checkOutDate = new Date();
  checkOutDate.setDate(checkOutDate.getDate() + 4); // +3 days
  
  return {
    checkIn: checkInDate.toISOString().split('T')[0],
    checkOut: checkOutDate.toISOString().split('T')[0],
    guestsCount: 2,
    adults: 2,
    children: 0,
    roomType: 'all',
    branchId: 'zakynthos'
  };
};

const defaultGuest = (): GuestDetails => ({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  specialRequests: ''
});

export const availableExtras: BookingExtra[] = [
  { id: 'breakfast', name: 'Premium Buffet Breakfast', price: 20, type: 'per_day', description: 'Fresh local ingredients, organic fruits, live cooking station.' },
  { id: 'spa', name: 'Aura Spa Day Pass', price: 45, type: 'fixed', description: 'Full access to heated pool, Finnish sauna, steam bath, and lounge.' },
  { id: 'transfer', name: 'Private Luxury Airport Transfer', price: 60, type: 'fixed', description: 'Chauffeur service in a premium Mercedes-Benz vehicle.' },
  { id: 'halfboard', name: 'Half Board Dining (Lunch or Dinner)', price: 40, type: 'per_day', description: '3-course meal at Ambrosia Restaurant (excluding drinks).' }
];

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchParams, setSearchParams] = useState<BookingSearch>(defaultSearch);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<Room[]>(roomsData);
  
  const [activeBookingRoom, setActiveBookingRoom] = useState<Room | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<BookingExtra[]>([]);
  const [guestDetails, setGuestDetails] = useState<GuestDetails>(defaultGuest);
  const [bookingStep, setBookingStep] = useState<'room_details' | 'extras' | 'guest_info' | 'payment' | 'confirmation'>('room_details');
  
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>([]);
  
  // Modal states
  const [activeRoomModal, setActiveRoomModal] = useState<Room | null>(null);
  const [activeBlogModal, setActiveBlogModal] = useState<any | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState(false);
  const [activeSpaModal, setActiveSpaModal] = useState(false);
  const [activeRestaurantModal, setActiveRestaurantModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('zante_bookings');
    if (stored) {
      try {
        setSavedBookings(JSON.parse(stored));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save bookings to localStorage
  const saveBookingsToStorage = (bookings: SavedBooking[]) => {
    localStorage.setItem('zante_bookings', JSON.stringify(bookings));
  };

  const updateSearchParams = (params: Partial<BookingSearch>) => {
    setSearchParams(prev => {
      const updated = { ...prev, ...params };
      // Keep guestsCount in sync with adults + children
      if (params.adults !== undefined || params.children !== undefined) {
        updated.guestsCount = (updated.adults || 0) + (updated.children || 0);
      }
      return updated;
    });
  };

  const performSearch = () => {
    setIsSearching(true);
    // Simulate a slight API delay
    setTimeout(() => {
      let filtered = roomsData;
      
      // Filter by room type if not "all"
      if (searchParams.roomType !== 'all') {
        filtered = filtered.filter(room => room.id === searchParams.roomType);
      }
      
      // Filter by capacity
      filtered = filtered.filter(room => room.guests >= searchParams.guestsCount);
      
      setSearchResults(filtered);
      setIsSearching(false);
      
      // Scroll to results section
      const el = document.getElementById('search-results');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 800);
  };

  const toggleExtra = (extra: BookingExtra) => {
    setSelectedExtras(prev => {
      if (prev.some(e => e.id === extra.id)) {
        return prev.filter(e => e.id !== extra.id);
      } else {
        return [...prev, extra];
      }
    });
  };

  const updateGuestDetails = (details: Partial<GuestDetails>) => {
    setGuestDetails(prev => ({ ...prev, ...details }));
  };

  const addBooking = (bookingData: Omit<SavedBooking, 'id' | 'bookingDate' | 'status'>) => {
    const newBooking: SavedBooking = {
      ...bookingData,
      id: 'ZNT-' + Math.floor(100000 + Math.random() * 900000),
      bookingDate: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      status: 'confirmed'
    };
    
    setSavedBookings(prev => {
      const updated = [newBooking, ...prev];
      saveBookingsToStorage(updated);
      return updated;
    });
    
    // Reset booking state
    setSelectedExtras([]);
    setGuestDetails(defaultGuest());
    
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setSavedBookings(prev => {
      const updated = prev.map(b => b.id === id ? { ...b, status: 'cancelled' as const } : b);
      saveBookingsToStorage(updated);
      return updated;
    });
  };

  return (
    <BookingContext.Provider value={{
      searchParams,
      updateSearchParams,
      isSearching,
      setIsSearching,
      searchResults,
      performSearch,
      
      activeBookingRoom,
      setActiveBookingRoom,
      selectedExtras,
      toggleExtra,
      guestDetails,
      updateGuestDetails,
      bookingStep,
      setBookingStep,
      
      savedBookings,
      addBooking,
      cancelBooking,
      
      availableExtras,
      
      activeRoomModal,
      setActiveRoomModal,
      activeBlogModal,
      setActiveBlogModal,
      activeVideoModal,
      setActiveVideoModal,
      activeSpaModal,
      setActiveSpaModal,
      activeRestaurantModal,
      setActiveRestaurantModal,
      showDashboard,
      setShowDashboard
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
