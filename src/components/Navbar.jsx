import React, { useState } from 'react';
import { hotelInfo } from '../data/hotelData';
import { Phone, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header 
      className="sticky top-0 z-50 bg-white text-slate-800 border-b border-slate-200/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.06)] transition-all w-full"
      style={{ backgroundColor: '#ffffff', color: '#1e293b' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 md:h-22">
          
          {/* Brand Logo (Crisp & Responsive) */}
          <a href="#" className="flex items-center group py-1.5 shrink-0" title="Hotel Surya Pride Nanded">
            <img
              src="/Logo 2.png"
              alt="Hotel Surya Pride"
              className="h-12 sm:h-14 md:h-16 lg:h-18 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop & Tablet Navigation Links (Responsive Spacing for iPad / Desktop) */}
          <nav className="hidden md:flex items-center space-x-3.5 lg:space-x-7 xl:space-x-9 text-xs sm:text-sm lg:text-[15px] font-semibold text-slate-700">
            <a 
              href="#about" 
              className="hover:text-blue-600 transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:rounded-full whitespace-nowrap"
            >
              About Us
            </a>
            <a 
              href="#rooms" 
              className="hover:text-blue-600 transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:rounded-full whitespace-nowrap"
            >
              Rooms & Suites
            </a>
            <a 
              href="#dining" 
              className="hover:text-blue-600 transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:rounded-full whitespace-nowrap"
            >
              Restaurant & Bar
            </a>
            <a 
              href="#banquet" 
              className="hover:text-blue-600 transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-blue-600 hover:after:w-full after:transition-all after:rounded-full whitespace-nowrap"
            >
              Banquet Hall
            </a>
            <a 
              href="#contact" 
              className="text-blue-600 font-bold transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-blue-600 after:rounded-full whitespace-nowrap"
            >
              Contact
            </a>
          </nav>

          {/* Mobile Menu & Quick Call Button (Mobile & Small Tablet) */}
          <div className="md:hidden flex items-center gap-2">
            <a
              href={`tel:${hotelInfo.phoneRaw}`}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-full text-xs font-bold flex items-center shadow-md shadow-blue-500/20 transition-all"
              title="Call Reception"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-colors"
              aria-label="Toggle Navigation"
            >
  
              {mobileMenuOpen ? <X className="w-6 h-6 text-blue-600" /> : <Menu className="w-6 h-6 text-slate-800" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu (Solid Pure White, Touch-Friendly) */}
      {mobileMenuOpen && (
        <div 
          className="md:hidden bg-white border-t border-slate-100 px-6 pt-3 pb-6 space-y-2 shadow-2xl animate-hero-fade"
          style={{ backgroundColor: '#ffffff' }}
        >
          <a 
            href="#about" 
            onClick={() => setMobileMenuOpen(false)} 
            className="block py-3 text-slate-800 font-semibold hover:text-blue-600 border-b border-slate-100 text-base transition-colors"
          >
            About Us
          </a>
          <a 
            href="#rooms" 
            onClick={() => setMobileMenuOpen(false)} 
            className="block py-3 text-slate-800 font-semibold hover:text-blue-600 border-b border-slate-100 text-base transition-colors"
          >
            Rooms & Suites
          </a>
          <a 
            href="#dining" 
            onClick={() => setMobileMenuOpen(false)} 
            className="block py-3 text-slate-800 font-semibold hover:text-blue-600 border-b border-slate-100 text-base transition-colors"
          >
            Restaurant & Bar
          </a>
          <a 
            href="#banquet" 
            onClick={() => setMobileMenuOpen(false)} 
            className="block py-3 text-slate-800 font-semibold hover:text-blue-600 border-b border-slate-100 text-base transition-colors"
          >
            Banquet Hall
          </a>
          <a 
            href="#contact" 
            onClick={() => setMobileMenuOpen(false)} 
            className="block py-3 text-blue-600 font-bold text-base transition-colors"
          >
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
