import React, { useState } from 'react';
import { restaurantMenu, hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { Utensils, Wine, Sparkles, MessageCircle, Phone, CheckCircle } from 'lucide-react';

export default function Dining({ onOpenBooking }) {
  const [activeTab, setActiveTab] = useState('starters');

  const handleOrderOrReserve = (itemName) => {
    const text = `Hello Hotel Surya Pride Restaurant, I would like to reserve a table / order: ${itemName || 'General Dining'}.`;
    window.open(`https://wa.me/${hotelInfo.phoneRaw}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section id="dining" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Bar & Family Restaurant</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Exquisite Dining & Refreshing Spirits
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-3">
              Treat your tastebuds to North Indian curries, savory Tandoori sizzlers, Chef's signature Murgh Malai Tikka, and refreshing beverages in a premium family ambiance.
            </p>
          </div>
        </AnimatedSection>

        {/* Ambience Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Family Restaurant Card */}
          <AnimatedSection animation="fade-right">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl group min-h-[300px] flex flex-col justify-end p-8">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
                alt="Surya Pride Family Dining"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/70 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-royal-950/80 px-2.5 py-1 rounded-md inline-block">
                  Multi-Cuisine Dining
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">Family Dining Section</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Cozy, hygienic, and spacious seating curated for peaceful family luncheons, dinners, and joyous celebrations.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Executive Bar Card */}
          <AnimatedSection animation="fade-left" delay={150}>
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl group min-h-[300px] flex flex-col justify-end p-8">
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80"
                alt="Surya Pride Executive Bar"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/70 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-royal-950/80 px-2.5 py-1 rounded-md inline-block">
                  Premium Bar Lounge
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">Executive Bar</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                  Unwind with single malts, classic blended whiskies, chilled beers, and handcrafted cocktails served with delicious munchies.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Menu Tabs Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-royal-950 border border-slate-800 p-1.5 rounded-2xl flex gap-2">
            <button
              onClick={() => setActiveTab('starters')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'starters'
                  ? 'gold-gradient-bg text-royal-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Starters & Tandoor
            </button>
            <button
              onClick={() => setActiveTab('mains')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'mains'
                  ? 'gold-gradient-bg text-royal-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Main Course & Biryani
            </button>
            <button
              onClick={() => setActiveTab('bar')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'bar'
                  ? 'gold-gradient-bg text-royal-950 shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Bar & Cocktails
            </button>
          </div>
        </div>

        {/* Menu Items Grid (White Card Background) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {restaurantMenu[activeTab].map((item, idx) => (
            <AnimatedSection key={idx} animation="fade-up" delay={(idx % 3) * 100}>
              <div
                className="h-full bg-white border border-slate-200 hover:border-blue-400 rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 group shadow-md text-left"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full ${
                          item.veg ? 'bg-emerald-500' : 'bg-red-500'
                        }`}
                        title={item.veg ? 'Vegetarian' : 'Non-Vegetarian'}
                      />
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {item.name}
                      </h4>
                    </div>
                    <span className="text-sm font-serif font-bold text-blue-700 whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                    {item.tag}
                  </span>

                  <button
                    onClick={() => handleOrderOrReserve(item.name)}
                    className="text-xs font-bold text-slate-700 hover:text-blue-700 flex items-center gap-1 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-blue-600" />
                    <span>Reserve Table</span>
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Table Reservation CTA Banner */}
        <div className="mt-14 bg-gradient-to-r from-royal-950 via-royal-900 to-royal-950 border border-amber-500/30 rounded-3xl p-8 sm:p-10 text-center max-w-4xl mx-auto shadow-2xl">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
            Planning a Dinner with Family or Friends in Nanded?
          </h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto mb-6">
            Reserve your table in advance to avoid waiting, especially during weekends & holidays.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking('dining')}
              className="gold-gradient-bg text-royal-950 font-bold px-7 py-3 rounded-xl shadow-lg hover:shadow-amber-500/25 active:scale-95 transition-all text-sm flex items-center gap-2"
            >
              <Utensils className="w-4 h-4" />
              <span>Reserve Table Now</span>
            </button>

            <a
              href={`tel:${hotelInfo.phoneRaw}`}
              className="bg-royal-900 border border-slate-700 hover:border-amber-400 text-white font-semibold px-6 py-3 rounded-xl text-sm flex items-center gap-2 transition-colors"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Call: {hotelInfo.formattedPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
