import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { BookingProvider } from './context/BookingContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Modals } from './components/Modals';

// Page imports
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Rooms } from './pages/Rooms';
import { RoomDetail } from './pages/RoomDetail';
import { Services } from './pages/Services';
import { Gallery } from './pages/Gallery';
import { Blog } from './pages/Blog';
import { BlogDetail } from './pages/BlogDetail';
import { Contact } from './pages/Contact';
import { Booking } from './pages/Booking';
import { Dashboard } from './pages/Dashboard';

function App() {
  return (
    <BookingProvider>
      <div className="relative min-h-screen overflow-x-hidden selection:bg-gold-500 selection:text-dark-950 flex flex-col justify-between">
        {/* Header Navigation */}
        <Header />

        {/* Page Router Routes */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/rooms/:slug" element={<RoomDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>

        {/* Footer & Instagram Feed & Newsletter */}
        <Footer />

        {/* Global Modals Handler */}
        <Modals />
      </div>
    </BookingProvider>
  );
}

export default App;
