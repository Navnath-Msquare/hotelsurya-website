import React from 'react';
import { hotelInfo } from '../data/hotelData';
import { Phone, Star, CheckCircle2 } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-royal-950 text-white py-20">
      {/* Background Image - Original, Sharp, Deep & High Definition */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=2400&q=95"
          alt="Hotel Surya Pride Nanded"
          className="w-full h-full object-cover object-center scale-100 contrast-115 brightness-90 transition-transform duration-1000"
        />
        {/* Deep, Rich Vignette Gradient: Keeps image original & vivid while text is crisp */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/40" />
      </div>

      {/* Main Content Area with Smooth Entrance Animations */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          {/* Heading */}
          <h1 className="animate-hero-fade text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-[1.15] mb-4 drop-shadow-md">
            Welcome to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-500">
              HOTEL SURYA PRIDE
            </span>
          </h1>

          <p className="animate-hero-delay-1 text-base sm:text-xl text-slate-200 font-normal leading-relaxed mb-6 drop-shadow">
            Luxury Stay &bull; Multi-Cuisine Family Dining &bull; Executive Bar &bull; Grand Celebrations.
            Conveniently situated opposite District Collector Office & minutes from Hazur Sahib Nanded Railway Station.
          </p>

          {/* Key Quick Badges */}
          <div className="animate-hero-delay-2 flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-slate-200 mb-8">
            <span className="flex items-center gap-1.5 bg-royal-950/80 backdrop-blur-md border border-slate-700/80 px-2.5 sm:px-3.5 py-1.5 rounded-lg shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> Opposite Collector Office
            </span>
            <span className="flex items-center gap-1.5 bg-royal-950/80 backdrop-blur-md border border-slate-700/80 px-2.5 sm:px-3.5 py-1.5 rounded-lg shadow-sm">
              <CheckCircle2 className="w-4 h-4 text-amber-400" /> 4 Mins from Nanded Station
            </span>
            <span className="flex items-center gap-1.5 bg-royal-950/80 backdrop-blur-md border border-slate-700/80 px-2.5 sm:px-3.5 py-1.5 rounded-lg shadow-sm">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 4.5+ Verified Ratings
            </span>
          </div>

          {/* Action CTAs */}
          <div className="animate-hero-delay-3 flex flex-wrap items-center gap-4">
            <a
              href={`tel:${hotelInfo.phoneRaw}`}
              className="gold-gradient-bg text-royal-950 font-bold px-8 py-3.5 rounded-xl shadow-xl hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all text-base flex items-center gap-2.5"
            >
              <Phone className="w-5 h-5 text-royal-950" />
              <span>Call: {hotelInfo.formattedPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
