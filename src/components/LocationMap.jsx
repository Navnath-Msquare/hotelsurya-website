import React from 'react';
import { hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { MapPin, Navigation, ExternalLink, Clock, Phone, Compass, MessageSquare, Briefcase, UserCheck } from 'lucide-react';

export default function LocationMap() {
  const { contacts } = hotelInfo;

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
              Official Contact Directory
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Reach out directly to our dedicated desks for Stay Reservations, Property Management, or Banquet & Corporate Bookings.
            </p>
          </div>
        </AnimatedSection>

        {/* 3 Dedicated Contact Department Cards + WhatsApp Card (Clean White Background) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          
          {/* 1. Reception Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-blue-400 transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center mb-3 shadow-sm">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">{contacts.reception.label}</h4>
            <a href={`tel:${contacts.reception.phoneRaw}`} className="text-lg font-bold text-slate-900 hover:text-blue-700 transition-colors block mt-1">
              {contacts.reception.phone}
            </a>
            <p className="text-[11px] text-slate-500 mt-1">{contacts.reception.desc}</p>
          </div>

          {/* 2. Manager Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-amber-400 transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center mb-3 shadow-sm">
              <UserCheck className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">{contacts.manager.label}</h4>
            <a href={`tel:${contacts.manager.phoneRaw}`} className="text-lg font-bold text-slate-900 hover:text-amber-700 transition-colors block mt-1">
              {contacts.manager.phone}
            </a>
            <p className="text-[11px] text-slate-500 mt-1">{contacts.manager.desc}</p>
          </div>

          {/* 3. Banquet & Corporate Bookings Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-purple-400 transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 flex items-center justify-center mb-3 shadow-sm">
              <Briefcase className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider truncate" title="Banquet & Other Corporate Bookings">
              Banquet & Corporate
            </h4>
            <a href={`tel:${contacts.banquet.phoneRaw}`} className="text-lg font-bold text-slate-900 hover:text-purple-700 transition-colors block mt-1">
              {contacts.banquet.phone}
            </a>
            <p className="text-[11px] text-slate-500 mt-1">{contacts.banquet.desc}</p>
          </div>

          {/* 4. WhatsApp Quick Chat Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-md hover:shadow-lg hover:border-emerald-400 transition-all text-left">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mb-3 shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider">WhatsApp Desk</h4>
            <a 
              href={`https://wa.me/${contacts.reception.phoneRaw}?text=Hello%20Hotel%20Surya%20Pride,%20I%20would%20like%20to%20inquire%20about%20stay%20and%20dining.`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-bold text-emerald-700 hover:text-emerald-800 transition-colors block mt-1"
            >
              {contacts.reception.phone}
            </a>
            <p className="text-[11px] text-slate-500 mt-1">Instant Inquiry & Response</p>
          </div>

        </div>

        {/* Location & Map Grid */}
        <div id="location" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Details & Distance Matrix */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Address Card (White Background) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md space-y-4 text-left">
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
                  href={`tel:${contacts.reception.phoneRaw}`}
                  className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-900 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-700" />
                  <span>Call Reception</span>
                </a>
              </div>
            </div>

            {/* Proximity Matrix (White Background) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-md text-left">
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
          <div className="lg:col-span-7 h-full">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-lg h-[460px] relative">
              <iframe
                title="Hotel Surya Pride Nanded Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.435760822659!2d77.3087413!3d19.1578326!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd1d7168db76e4b%3A0x6b107e3d1df4cfd1!2sHotel%20Surya%20Pride!5e0!3m2!1sen!2sin!4v1711000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full grayscale-[20%] contrast-105"
              />
              
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-xl shadow-md border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Opposite District Collector Office</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
