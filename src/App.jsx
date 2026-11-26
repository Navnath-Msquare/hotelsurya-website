import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Dining from './components/Dining';
import Banquet from './components/Banquet';
import InstagramGallery from './components/InstagramGallery';
import LocationMap from './components/LocationMap';
import Reviews from './components/Reviews';
import BookingModal from './components/BookingModal';
import FloatingActions from './components/FloatingActions';
import Footer from './components/Footer';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingType, setBookingType] = useState('stay');

  const handleOpenBooking = (type = 'stay') => {
    setBookingType(type);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-royal-950 overflow-x-hidden w-full">
      {/* Navigation Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} />
        <About />
        <Rooms onOpenBooking={handleOpenBooking} />
        <Dining onOpenBooking={handleOpenBooking} />
        <Banquet onOpenBooking={handleOpenBooking} />
        <InstagramGallery />
        <LocationMap />
        <Reviews />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Reservation / Inquiry Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
        initialType={bookingType}
      />
    </div>
  );
}
