import React from 'react';
import { hotelInfo } from '../data/hotelData';
import { Phone, MessageSquare, MapPin } from 'lucide-react';
import InstagramIcon from './InstagramIcon';

export default function FloatingActions({ onOpenBooking }) {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* Floating Instagram shortcut */}
      <a
        href={hotelInfo.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
        title="Follow Hotel Surya Pride on Instagram"
      >
        <InstagramIcon className="w-6 h-6" />
      </a>

      {/* Floating Call Button */}
      <a
        href={`tel:${hotelInfo.phoneRaw}`}
        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
        title="Call Hotel Surya Pride Nanded"
      >
        <Phone className="w-5 h-5" />
      </a>

      {/* Floating WhatsApp Action Button with Ping */}
      <a
        href={`https://wa.me/${hotelInfo.phoneRaw}?text=Hello%20Hotel%20Surya%20Pride,%20I%20would%20like%20to%20inquire%20about%20room%20and%20table%20reservations.`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform font-bold text-xs sm:text-sm"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-300"></span>
        </span>
        <MessageSquare className="w-5 h-5 fill-white text-emerald-600" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}
