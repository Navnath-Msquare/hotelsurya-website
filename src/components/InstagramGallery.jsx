import React from 'react';
import { hotelInfo, instagramPosts } from '../data/hotelData';
import { Heart, MessageCircle, ExternalLink, Sparkles } from 'lucide-react';
import InstagramIcon from './InstagramIcon';

export default function InstagramGallery() {
  return (
    <section id="instagram" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Instagram Branding */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <span>Live Social Feed</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Follow Us on Instagram
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Catch daily glimpses of delicious sizzlers, guest memories, festival vibes & updates directly on <strong className="text-pink-400">{hotelInfo.instagramHandle}</strong>
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={hotelInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-rose-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-pink-500/25 hover:scale-105 active:scale-95 transition-all text-sm"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Follow @hotelsuryapride</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={hotelInfo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl overflow-hidden bg-royal-950 border border-slate-800 hover:border-pink-500/50 transition-all duration-300 shadow-xl flex flex-col"
            >
              {/* Photo */}
              <div className="relative aspect-square overflow-hidden bg-slate-800">
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Hover Overlay with Instagram Stats */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-bold text-sm">
                  <div className="flex items-center gap-2">
                    <Heart className="w-5 h-5 fill-pink-500 text-pink-500" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 fill-white text-white" />
                    <span>{post.comments}</span>
                  </div>
                </div>

                <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md p-1.5 rounded-full text-white">
                  <InstagramIcon className="w-4 h-4" />
                </div>
              </div>

              {/* Caption Preview */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {post.caption}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-pink-400 font-semibold">
                  <span>View on Instagram</span>
                  <span>&rarr;</span>
                </div>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
