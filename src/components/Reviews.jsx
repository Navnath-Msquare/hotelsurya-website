import React from 'react';
import { reviews, hotelInfo } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { Star, Quote, CheckCircle, ExternalLink } from 'lucide-react';

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection animation="fade-up">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Guest Experiences</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Loved by Travelers, Families & Pilgrims
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Hear what our esteemed guests have to say about their memorable stays and dining moments at Hotel Surya Pride.
            </p>
          </div>
        </AnimatedSection>

        {/* Reviews Cards Grid (White Card Background with Staggered Scroll Animation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev, idx) => (
            <AnimatedSection key={idx} animation="fade-up" delay={idx * 110}>
              <div
                className="h-full bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 hover:border-blue-300 transition-all duration-300 shadow-md group text-left"
              >
                <div>
                  {/* 5-Star Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <Quote className="w-8 h-8 text-blue-200 mb-2" />

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-6">
                    "{rev.text}"
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-slate-500">{rev.city}</p>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full">
                    {rev.purpose}
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-14 p-6 bg-royal-950 border border-slate-800 rounded-2xl flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">4.5 / 5.0</p>
            <p className="text-xs text-slate-400 mt-0.5">Average Guest Rating</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-800" />
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-white">100%</p>
            <p className="text-xs text-slate-400 mt-0.5">Guest Satisfaction Focus</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-800" />
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-white">4 Mins</p>
            <p className="text-xs text-slate-400 mt-0.5">From Hazur Sahib Station</p>
          </div>
          <div className="hidden sm:block w-px h-10 bg-slate-800" />
          <div>
            <p className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">24 / 7</p>
            <p className="text-xs text-slate-400 mt-0.5">Front Desk & Room Service</p>
          </div>
        </div>

      </div>
    </section>
  );
}
