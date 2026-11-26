import React from 'react';
import { roomCategories, hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { Check, Phone, MessageSquare, Sparkles, Shield, Wifi, Tv, Wind } from 'lucide-react';

export default function Rooms({ onOpenBooking }) {
  const handleBookRoomWhatsApp = (roomTitle) => {
    const text = `Hello Hotel Surya Pride, I want to book the *${roomTitle}*. Please share available dates, tariff details, and confirm the reservation.`;
    window.open(`https://wa.me/${hotelInfo.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="rooms" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Accommodations & Suites</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Restful Rooms Tailored for Your Comfort
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Spotlessly clean, air-conditioned guest rooms featuring modern fixtures, pristine bedding, and 24/7 personalized room service.
            </p>
          </div>
        </AnimatedSection>

        {/* Room Cards Grid (White Card Background) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomCategories.map((room, index) => (
            <AnimatedSection key={room.id} animation="fade-up" delay={index * 140}>
              <div
                className="h-full bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-blue-400 transition-all duration-300 flex flex-col group text-left"
              >
                {/* Image Container with Badges */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-amber-500 text-royal-950 font-bold text-xs uppercase px-3 py-1 rounded-full shadow-md tracking-wider">
                    {room.badge}
                  </div>

                  {/* Price pill */}
                  <div className="absolute bottom-4 left-4 bg-royal-950/90 border border-slate-700/80 backdrop-blur-md px-3.5 py-1.5 rounded-xl">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-serif font-bold text-amber-400">{room.price}</span>
                      <span className="text-[11px] text-slate-300">{room.period}</span>
                    </div>
                  </div>
                </div>

                {/* Room Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {room.title}
                    </h3>
                    <p className="text-xs text-blue-700 font-semibold mb-3">{room.subTitle}</p>
                    
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 border-t border-slate-100 pt-4 mb-6">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Key Amenities:</p>
                      <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                        {room.features.slice(0, 6).map((feature, i) => (
                          <div key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Booking Buttons */}
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <button
                      onClick={() => handleBookRoomWhatsApp(room.title)}
                      className="gold-gradient-bg text-royal-950 font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:shadow-lg transition-transform active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </button>

                    <a
                      href={`tel:${hotelInfo.phoneRaw}`}
                      className="bg-slate-100 border border-slate-300 text-slate-800 hover:bg-slate-200 hover:text-blue-700 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-blue-700" />
                      <span>Call Desk</span>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Stay Information Notice */}
        <AnimatedSection animation="fade-up" delay={200}>
          <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Check-in: 12:00 PM &bull; Check-out: 11:00 AM</p>
                <p className="text-xs text-slate-600">Early check-in & late checkout subject to availability. Government ID mandatory upon arrival.</p>
              </div>
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="shrink-0 text-xs sm:text-sm font-bold text-blue-700 hover:text-blue-800 underline underline-offset-4"
            >
              Need customized corporate or group tariff? Contact us &rarr;
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
