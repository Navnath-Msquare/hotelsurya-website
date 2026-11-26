import React from 'react';
import { roomCategories, hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { Check, Phone, MessageSquare, BedDouble, Sparkles, Crown, Shield } from 'lucide-react';

const roomIcons = {
  'deluxe-ac': BedDouble,
  'super-deluxe': Sparkles,
  'family-suite': Crown
};

export default function Rooms({ onOpenBooking }) {
  const handleBookRoomWhatsApp = (roomTitle) => {
    const text = `Hello Hotel Surya Pride, I want to inquire about availability and reserve the *${roomTitle}*. Please share room details and tariff.`;
    window.open(`https://wa.me/${hotelInfo.contacts.reception.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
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

        {/* Room Cards Grid (No Images, Elegant Clean Card Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {roomCategories.map((room, index) => {
            const IconComponent = roomIcons[room.id] || BedDouble;

            return (
              <AnimatedSection key={room.id} animation="fade-up" delay={index * 140}>
                <div
                  className="h-full bg-white border border-slate-200 rounded-3xl p-6 sm:p-7 shadow-lg hover:shadow-2xl hover:border-blue-400 transition-all duration-300 flex flex-col justify-between group text-left relative overflow-hidden"
                >
                  {/* Top Decorative Header Accent */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500" />

                  <div>
                    {/* Header: Icon & Category Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5 pt-1">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <IconComponent className="w-6 h-6 text-blue-700" />
                      </div>
                      <span className="bg-amber-500/15 border border-amber-500/30 text-amber-800 font-bold text-xs uppercase px-3 py-1 rounded-full tracking-wider">
                        {room.badge}
                      </span>
                    </div>

                    {/* Room Title & Subtitle */}
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {room.title}
                    </h3>
                    <p className="text-xs text-blue-700 font-semibold mt-1 mb-4">
                      {room.subTitle}
                    </p>
                    
                    {/* Room Description */}
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                      {room.description}
                    </p>

                    {/* Features List */}
                    <div className="border-t border-slate-100 pt-5 mb-6">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                        Key Amenities & Inclusions:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                        {room.features.map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span className="truncate">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Booking Buttons */}
                  <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => handleBookRoomWhatsApp(room.title)}
                      className="gold-gradient-bg text-royal-950 font-bold py-2.5 px-3 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-1.5 hover:shadow-lg transition-transform active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Inquire Tariff</span>
                    </button>

                    <a
                      href={`tel:${hotelInfo.contacts.reception.phoneRaw}`}
                      className="bg-slate-100 border border-slate-300 text-slate-800 hover:bg-slate-200 hover:text-blue-700 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-4 h-4 text-blue-700" />
                      <span>Call Reception</span>
                    </a>
                  </div>

                </div>
              </AnimatedSection>
            );
          })}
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
              Need customized corporate or group stay? Contact us &rarr;
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
