import React from 'react';
import { hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { 
  Sparkles, 
  Users, 
  Award, 
  Calendar, 
  Phone, 
  CheckCircle2, 
  Tv, 
  Volume2, 
  UtensilsCrossed, 
  Wind,
  ShieldCheck,
  Clock
} from 'lucide-react';

export default function Banquet({ onOpenBooking }) {
  const banquetPhoneRaw = hotelInfo.contacts.banquet.phoneRaw;
  const banquetPhoneFormatted = hotelInfo.contacts.banquet.phone;

  const handleBanquetInquiry = () => {
    const text = `Hello Hotel Surya Pride Banquet Team, I am planning an event/celebration in Nanded. Please provide hall availability, guest packages, and catering menu options.`;
    window.open(`https://wa.me/${banquetPhoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const hallSpecs = [
    { icon: Users, title: "Guest Capacity", desc: "Comfortable seating & dining for 50 up to 200 guests" },
    { icon: Wind, title: "Climate Controlled", desc: "Centralized powerful air-conditioning across the hall" },
    { icon: Volume2, title: "Audio & Acoustics", desc: "Integrated surround sound, podium & cordless mics" },
    { icon: Tv, title: "Visual & Projection", desc: "HD screen & projector support for corporate presentations" },
    { icon: UtensilsCrossed, title: "Custom Catering", desc: "Lavish multi-cuisine veg & non-veg buffet spreads" },
    { icon: ShieldCheck, title: "Valet & Dedicated Parking", desc: "Ample secure parking space with on-premise security" }
  ];

  return (
    <section id="banquet" className="py-20 bg-slate-950 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Details Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left">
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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "Birthday Parties & Anniversaries",
                    "Engagement & Ring Ceremonies",
                    "Corporate Meets & Seminars",
                    "Family Get-Togethers & Feasts",
                    "Custom Buffet Catering",
                    "Sound & Projector Facilities"
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200 bg-royal-900/60 border border-slate-800/80 px-3.5 py-2.5 rounded-xl">
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Direct Booking Desk Card */}
                <div className="bg-royal-900/90 border border-amber-500/30 rounded-2xl p-5 text-xs sm:text-sm text-slate-200 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-amber-400 font-bold uppercase tracking-wider text-[11px] mb-1">
                        Direct Banquet & Corporate Inquiries:
                      </p>
                      <a 
                        href={`tel:${banquetPhoneRaw}`}
                        className="text-white font-bold text-lg sm:text-xl hover:text-amber-400 transition-colors block"
                      >
                        {banquetPhoneFormatted}
                      </a>
                      <p className="text-slate-400 text-xs mt-0.5">
                        Connect with our Banquet Manager for dates, customized catering, and package inquiries.
                      </p>
                    </div>

                    <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                      <button
                        onClick={handleBanquetInquiry}
                        className="gold-gradient-bg text-royal-950 font-bold px-5 py-2.5 rounded-xl shadow hover:shadow-amber-500/25 active:scale-95 transition-all text-xs flex items-center justify-center gap-1.5"
                      >
                        <Calendar className="w-4 h-4" />
                        <span>Inquire on WhatsApp</span>
                      </button>

                      <a
                        href={`tel:${banquetPhoneRaw}`}
                        className="bg-royal-950 border border-slate-700 hover:border-amber-400 text-white font-semibold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <Phone className="w-4 h-4 text-amber-400" />
                        <span>Call Banquet Desk</span>
                      </a>
                    </div>
                  </div>
                </div>

              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Venue Specifications & Features Card (No Photo Image) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <AnimatedSection animation="fade-left" delay={150}>
              <div className="h-full bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col justify-between text-left relative overflow-hidden">
                {/* Top Decorative Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500" />

                <div>
                  {/* Header Badge */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="bg-amber-500/15 border border-amber-500/30 text-amber-800 font-bold text-xs uppercase px-3 py-1 rounded-full tracking-wider">
                      Venue Specifications
                    </span>
                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
                      AC Banquet Hall
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-slate-900 mb-2">
                    Event Facilities & Amenities
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mb-6">
                    Designed to cater seamlessly to formal board conferences, festive celebrations, and wedding ceremonies with complete logistical support.
                  </p>

                  {/* Specifications Grid */}
                  <div className="space-y-4">
                    {hallSpecs.map((spec, i) => {
                      const Icon = spec.icon;
                      return (
                        <div key={i} className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-colors">
                          <div className="w-9 h-9 rounded-xl bg-blue-100/70 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900">{spec.title}</h4>
                            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">{spec.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Capacity Pill at bottom */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-semibold">Ideal Gathering Size:</span>
                  <span className="font-bold text-slate-900 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1 rounded-lg">
                    50 to 200 Guests
                  </span>
                </div>

              </div>
            </AnimatedSection>
          </div>

        </div>

      </div>
    </section>
  );
}
