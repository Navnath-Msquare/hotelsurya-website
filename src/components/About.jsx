import React from 'react';
import { hotelInfo, hotelAmenities } from '../data/hotelData';
import AnimatedSection from './AnimatedSection';
import { 
  Wifi, 
  UtensilsCrossed, 
  Wine, 
  Users, 
  Car, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Award,
  CheckCircle,
  Sparkles
} from 'lucide-react';

const iconMap = {
  Wifi: Wifi,
  UtensilsCrossed: UtensilsCrossed,
  Wine: Wine,
  Users: Users,
  Car: Car,
  Clock: Clock,
  MapPin: MapPin,
  ShieldCheck: ShieldCheck
};

export default function About() {
  return (
    <section id="about" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Story Collage */}
          <div className="lg:col-span-5 space-y-4">
            <AnimatedSection animation="fade-right">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 group">
                <img
                  src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
                  alt="Hotel Surya Pride Atmosphere"
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="text-xs uppercase text-amber-400 font-semibold tracking-wider">Prime Location</p>
                    <p className="text-base font-serif font-bold">Opposite Collector Office, Nanded</p>
                  </div>
                  <div className="px-2.5 py-1 rounded-full bg-amber-500 text-royal-950 flex items-center justify-center font-bold text-xs">
                    4.5 / 5
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={150}>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl overflow-hidden shadow border border-slate-800 relative group h-40">
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
                    alt="Delicious Dining"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-2.5 text-xs font-medium text-amber-200">
                    Multi-Cuisine Delicacies
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden shadow border border-slate-800 relative group h-40">
                  <img
                    src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80"
                    alt="Executive Bar"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end p-2.5 text-xs font-medium text-amber-200">
                    Executive Bar & Lounge
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: About Details */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatedSection animation="fade-left">
              <div className="space-y-6">
                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
                  <span>About Hotel Surya Pride Nanded</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white leading-snug">
                  A Signature Destination for <br />
                  <span className="text-amber-400">Comfort, Dining & Celebrations</span>
                </h2>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Welcome to <strong>Hotel Surya Pride</strong>, one of Nanded’s premier hospitality establishments conveniently nestled along Collector Office Road near Shivaji Putala. Whether you are traveling for a spiritual pilgrimage to the holy <strong>Sachkhand Hazur Sahib Gurudwara</strong>, attending governmental and corporate commitments, or celebrating milestones with family, Surya Pride offers a truly seamless, relaxing experience.
                </p>

                <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                  Featuring tastefully crafted modern air-conditioned guest rooms, an esteemed multi-cuisine family restaurant, a fully stocked executive bar, and a state-of-the-art banquet hall, we blend traditional Marathwada warmth with modern amenities and hygiene.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Central Transit Proximity</h4>
                      <p className="text-xs text-slate-600 mt-0.5">1.2 km from Hazur Sahib Railway Station & 2.4 km from Gurudwara.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                    <CheckCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Culinary Excellence</h4>
                      <p className="text-xs text-slate-600 mt-0.5">Tandoori specialties, authentic curries & bar service crafted by master chefs.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>

        {/* Full Amenities Grid */}
        <div className="mt-20">
          <AnimatedSection animation="fade-up">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs uppercase font-bold tracking-widest text-amber-400">World-Class Facilities</span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                Thoughtfully Curated For Your Comfort
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-2">
                Every detail is tailored to make your stay in Nanded hassle-free, secure, and delightful.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotelAmenities.map((amenity, index) => {
              const IconComponent = iconMap[amenity.icon] || Sparkles;
              return (
                <AnimatedSection 
                  key={index} 
                  animation="fade-up" 
                  delay={(index % 4) * 100}
                >
                  <div className="h-full bg-white border border-slate-200/90 rounded-2xl p-6 hover:border-blue-500/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group shadow-md text-left flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">{amenity.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{amenity.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
