import React from 'react';
import { hotelInfo } from '../data/hotelData';
import { Phone, MapPin, Mail, ExternalLink, Clock, UserCheck, Briefcase } from 'lucide-react';
import InstagramIcon from './InstagramIcon';

export default function Footer({ onOpenBooking }) {
  const { contacts } = hotelInfo;

  return (
    <footer 
      className="bg-white text-slate-700 border-t border-slate-200 shadow-inner"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info with Logo */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3.5">
              <img
                src="/Logo 2.png"
                alt="Hotel Surya Pride Logo"
                className="h-20 sm:h-24 w-auto object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm"
              />
              <div>
                <h3 className="font-serif text-lg font-black text-slate-900 tracking-wide">
                  HOTEL SURYA <span className="text-blue-700">PRIDE</span>
                </h3>
                <p className="text-[11px] text-blue-700 font-semibold">Nanded, Maharashtra • Premier Hospitality</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Your premier destination for luxury lodging, delicious multi-cuisine family meals, fine bar spirits, and memorable events in Nanded.
            </p>

            {/* Social & Contact Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href={hotelInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-purple-600 via-pink-600 to-rose-500 text-white flex items-center justify-center hover:scale-110 transition-all shadow-sm"
                title="Instagram @hotelsuryapride"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={hotelInfo.googleShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 border border-slate-200 flex items-center justify-center hover:scale-110 transition-all shadow-sm"
                title="Google Maps"
              >
                <MapPin className="w-4 h-4 text-emerald-600" />
              </a>

              <a
                href={`tel:${contacts.reception.phoneRaw}`}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 flex items-center justify-center hover:scale-110 transition-all shadow-sm"
                title="Call Reception"
              >
                <Phone className="w-4 h-4 text-blue-600" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
              <li><a href="#about" className="hover:text-blue-700 transition-colors">About Surya Pride</a></li>
              <li><a href="#rooms" className="hover:text-blue-700 transition-colors">Rooms & Executive Suites</a></li>
              <li><a href="#dining" className="hover:text-blue-700 transition-colors">Multi-Cuisine Restaurant & Bar</a></li>
              <li><a href="#banquet" className="hover:text-blue-700 transition-colors">AC Banquet Hall</a></li>
              <li><a href="#contact" className="hover:text-blue-700 transition-colors">Contact & Directions</a></li>
              <li><a href="#reviews" className="hover:text-blue-700 transition-colors">Customer Testimonials</a></li>
            </ul>
          </div>

          {/* Timing & Hours */}
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Timings & Services
            </h4>
            <ul className="space-y-3 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Front Desk:</strong> 24 Hours / 7 Days
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Check-in:</strong> 12:00 PM <br />
                  <strong className="text-slate-900">Check-out:</strong> 11:00 AM
                </div>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900">Restaurant & Bar:</strong> 11:00 AM – 11:30 PM
                </div>
              </li>
            </ul>
          </div>

          {/* Official Contact Directory */}
          <div className="text-left">
            <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              Contact Directory
            </h4>
            <ul className="space-y-3 text-xs text-slate-600">
              {/* Reception */}
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Reception:</span>
                  <a href={`tel:${contacts.reception.phoneRaw}`} className="text-slate-900 hover:text-blue-700 font-bold block text-sm">
                    {contacts.reception.phone}
                  </a>
                </div>
              </li>

              {/* Manager */}
              <li className="flex items-start gap-2">
                <UserCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Manager:</span>
                  <a href={`tel:${contacts.manager.phoneRaw}`} className="text-slate-900 hover:text-amber-700 font-bold block text-sm">
                    {contacts.manager.phone}
                  </a>
                </div>
              </li>

              {/* Banquet */}
              <li className="flex items-start gap-2">
                <Briefcase className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">Banquet & Corporate:</span>
                  <a href={`tel:${contacts.banquet.phoneRaw}`} className="text-slate-900 hover:text-purple-700 font-bold block text-sm">
                    {contacts.banquet.phone}
                  </a>
                </div>
              </li>

              {/* Location link */}
              <li className="flex items-start gap-2 pt-1">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <span className="text-slate-800 font-medium block">Opp. Collector Office, Nanded</span>
                  <a
                    href={hotelInfo.googleShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline inline-flex items-center gap-1 mt-0.5 font-bold text-[11px]"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center md:text-left">
          <p className="order-2 md:order-1">
            &copy; {new Date().getFullYear()} Hotel Surya Pride, Nanded. All Rights Reserved.
          </p>
          <div className="order-1 md:order-2 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2 text-xs font-medium">
            <a 
              href={hotelInfo.googleShareUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-blue-700 transition-colors"
            >
              Google Maps
            </a>
            <span className="text-slate-300 hidden sm:inline">&bull;</span>
            <a 
              href={hotelInfo.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-blue-700 transition-colors"
            >
              Instagram
            </a>
            <span className="text-slate-300 hidden sm:inline">&bull;</span>
            <a 
              href="#contact" 
              className="hover:text-blue-700 transition-colors"
            >
              Contact Us
            </a>
            <span className="text-slate-300 hidden sm:inline">&bull;</span>
            <a 
              href={`tel:${contacts.reception.phoneRaw}`} 
              className="text-blue-700 hover:text-blue-800 font-bold transition-colors"
            >
              Call Reception
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
