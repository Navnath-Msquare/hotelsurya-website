import React from 'react';
import { hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { MapPin, Navigation, ExternalLink, Clock, Phone, Compass, MessageSquare } from 'lucide-react';

export default function LocationMap() {
  return (
    <section id="contact" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Contact & Location</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Contact Hotel Surya Pride
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Reach out to our front desk team 24/7 or visit us opposite the Collector Office in Nanded.
            </p>
          </div>
        </AnimatedSection>

        {/* 4 Contact Highlight Cards (Clean White Background) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          
          {/* Contact Desk Phone Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-blue-400 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center mb-3 shadow-sm">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">Contact Desk</h4>
            <a href={`tel:${hotelInfo.phoneRaw}`} className="text-lg font-bold text-slate-900 hover:text-blue-700 transition-colors block mt-1">
              +91 96076 66880
            </a>
            <p className="text-[11px] text-slate-500 mt-1">24/7 Helpline & Reservations</p>
          </div>

          {/* Location Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-amber-400 transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-3 shadow-sm">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">Location</h4>
            <p className="text-base font-bold text-slate-900 mt-1 leading-snug">
              Opp. Collector Office
            </p>
            <p className="text-[11px] text-slate-600 mt-1">Collector Office Road, Nanded - 431601</p>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-emerald-400 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3 shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">WhatsApp Chat</h4>
            <a 
              href={`https://wa.me/${hotelInfo.phoneRaw}?text=Hello%20Hotel%20Surya%20Pride,%20I%20would%20like%20to%20inquire%20about%20stay%20and%20dining.`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-bold text-emerald-700 hover:text-emerald-800 transition-colors block mt-1"
            >
              +91 96076 66880
            </a>
            <p className="text-[11px] text-slate-500 mt-1">Instant Inquiry & Response</p>
          </div>

          {/* Hours Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-purple-400 transition-all">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 flex items-center justify-center mb-3 shadow-sm">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">Service Hours</h4>
            <p className="text-base font-bold text-slate-900 mt-1">
              24/7 Front Desk
            </p>
            <p className="text-[11px] text-slate-500 mt-1">Restaurant: 11:00 AM – 11:30 PM</p>
          </div>

        </div>

        {/* Location & Map Grid */}
        <div id="location" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Details & Distance Matrix */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Address Card (White Background) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-slate-900">Hotel Surya Pride</h3>
                  <p className="text-xs text-blue-700 font-semibold">Opp. Collector Office, Khadakpura, Nanded - 431601</p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                    {hotelInfo.address}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Landmark: {hotelInfo.landmark}
                  </p>
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={hotelInfo.googleShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center shadow-md shadow-blue-600/20 transition-all text-center"
                >
                  <span>Get Directions</span>
                </a>

                <a
                  href={`tel:${hotelInfo.phoneRaw}`}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  <span>Call Reception</span>
                </a>
              </div>
            </div>

            {/* Proximity Matrix (White Background) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md">
              <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Compass className="w-4 h-4 text-blue-700" />
                <span>Nearby Transit & Landmarks</span>
              </h4>

              <div className="space-y-3">
                {hotelInfo.nearbyAttractions.map((place, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 border-b border-slate-100 last:border-none text-xs sm:text-sm"
                  >
                    <span className="text-slate-700 font-medium">{place.name}</span>
                    <div className="flex items-center gap-2 text-right">
                      <span className="text-blue-700 font-bold">{place.distance}</span>
                      <span className="text-[11px] text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                        {place.time}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Embedded Interactive Map */}
          <div className="lg:col-span-7 bg-royal-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            <div className="p-4 bg-royal-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-semibold text-slate-200">Google Map Live View</span>
              </div>
              <a
                href={hotelInfo.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative w-full h-[420px] bg-slate-900">
              <iframe
                title="Hotel Surya Pride Nanded Map Location"
                src="https://maps.google.com/maps?q=Hotel+Surya+Pride+Nanded+Collector+Office+Road&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[20%] contrast-110"
              />
            </div>

            <div className="p-4 bg-royal-950 text-xs text-slate-400 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800">
              <span>Google Location Link: <strong className="text-amber-400">share.google/iIDnu5tdzzwTZvfhK</strong></span>
              <a
                href={hotelInfo.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-slate-300 hover:text-white"
              >
                Direct Link &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
