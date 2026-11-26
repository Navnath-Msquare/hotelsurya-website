import React, { useState, useEffect } from 'react';
import { hotelInfo } from '../data/hotelData';
import { Phone, Star, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

const heroSlides = [
  {
    image: '/hotel-surya/hero-bar.jpg',
    label: 'Executive Bar & Lounge'
  },
  {
    image: '/hotel-surya/jd-reception-team.jpg',
    label: 'Grand Reception & Front Desk'
  }
];

export default function Hero({ onOpenBooking }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides every 4.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center overflow-hidden bg-royal-950 text-white py-20">
      
      {/* Background Image Slider (Real Hotel Surya Pride Photos) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? 'opacity-100 z-0' : 'opacity-0 -z-10 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.label}
              className={`w-full h-full object-cover object-center contrast-110 brightness-90 transition-transform duration-[6000ms] ease-out ${
                idx === currentSlide ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        ))}

        {/* Deep, Rich Vignette Gradient: Keeps text super crisp while highlighting real background photos */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/35 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/45 z-[1]" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl">
          
          {/* Active Slide Category Pill */}
          <div className="animate-hero-fade mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>{heroSlides[currentSlide].label}</span>
          </div>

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

          {/* Action CTAs & Slider Controls */}
          <div className="animate-hero-delay-3 flex flex-wrap items-center justify-between gap-4">
            <a
              href={`tel:${hotelInfo.phoneRaw}`}
              className="gold-gradient-bg text-royal-950 font-bold px-8 py-3.5 rounded-xl shadow-xl hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all text-base flex items-center gap-2.5"
            >
              <Phone className="w-5 h-5 text-royal-950" />
              <span>Call: {hotelInfo.formattedPhone}</span>
            </a>

            {/* Slider Navigation Controls (Dots & Arrows) */}
            <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
              <button
                onClick={handlePrevSlide}
                className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Previous Photo"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === currentSlide
                        ? 'w-6 bg-amber-400'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextSlide}
                className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                title="Next Photo"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
