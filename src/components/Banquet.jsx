import React from 'react';
import { hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { Sparkles, Users, Award, Calendar, Phone, CheckCircle2 } from 'lucide-react';

export default function Banquet({ onOpenBooking }) {
  const banquetPhoneRaw = hotelInfo.contacts.banquet.phoneRaw;
  const banquetPhoneFormatted = hotelInfo.contacts.banquet.phone;

  const handleBanquetInquiry = () => {
    const text = `Hello Hotel Surya Pride Banquet Team, I am planning an event/celebration in Nanded. Please provide hall availability, guest packages, and catering menu options.`;
    window.open(`https://wa.me/${banquetPhoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="banquet" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Details */}
          <div className="lg:col-span-6 space-y-6">
            <AnimatedSection animation="fade-right">
              <div className="space-y-6">
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <span>Events & Celebrations</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-tight">
                  Grand Banquet Hall for <br />
                  <span className="text-amber-400">Unforgettable Gatherings</span>
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  Celebrate your milestone occasions at Hotel Surya Pride’s fully air-conditioned banquet venue. From joyful birthday parties, ring ceremonies, and anniversary dinners to corporate conferences, board meets, and seminars—we provide customized banquet setups, crystal-clear audio-visual facilities, and customized buffet catering.
                </p>

                {/* Event Types Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[
                    "Birthday Parties & Anniversaries",
                    "Engagement & Ring Ceremonies",
                    "Corporate Meets & Seminars",
                    "Family Get-Togethers & Feasts",
                    "Custom Buffet Catering",
                    "Sound & Projector Facilities"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Direct Booking Desk Highlight */}
                <div className="bg-royal-900/90 border border-amber-500/30 rounded-2xl p-4 text-xs sm:text-sm text-slate-200">
                  <p className="text-amber-400 font-bold uppercase tracking-wider text-[11px] mb-1">
                    Direct Banquet & Corporate Inquiries:
                  </p>
                  <p className="text-white font-bold text-base sm:text-lg">
                    {banquetPhoneFormatted}
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    Connect directly with our Banquet Manager for dates, customized catering, and package inquiries.
                  </p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={handleBanquetInquiry}
                    className="gold-gradient-bg text-royal-950 font-bold px-7 py-3.5 rounded-xl shadow-lg hover:shadow-amber-500/25 active:scale-95 transition-all text-sm flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </button>

                  <a
                    href={`tel:${banquetPhoneRaw}`}
                    className="bg-royal-900 border border-slate-700 hover:border-amber-400 text-white font-semibold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-amber-400" />
                    <span>Call Banquet: {banquetPhoneFormatted}</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Visual Collage - Grand Banquet Hall Photo */}
          <div className="lg:col-span-6 relative">
            <AnimatedSection animation="fade-left" delay={150}>
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl group">
                <img
                  src="/hotel-surya/banquet-grand-hall.jpg"
                  alt="Hotel Surya Pride Grand Banquet Hall for Gatherings"
                  className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-transparent to-transparent opacity-90" />
                
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-royal-950/80 border border-slate-700 backdrop-blur-md flex items-center justify-between">
                  <div>
                    <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Capacity & Venue</p>
                    <p className="text-base font-serif font-bold text-white">Up to 150 - 200 Guests</p>
                  </div>
                  <div className="px-3 py-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs font-semibold">
                    AC Banquet & Events
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

        </div>

      </div>
    </section>
  );
}
