/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, MapPin, Calendar, Star, Ticket, ArrowRight, Compass, Flame } from "lucide-react";
import { POPULAR_DESTINATIONS, TRAVEL_DEALS, TESTIMONIALS, INSPIRATIONS } from "../data";

interface HeroSectionProps {
  onSelectDestination: (destName: string) => void;
  onPlanTripClick: () => void;
}

export default function HeroSection({ onSelectDestination, onPlanTripClick }: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const filteredDestinations = POPULAR_DESTINATIONS.filter(dest =>
    dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dest.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="space-y-16 pb-16 transition-colors duration-300">
      {/* 1. Immersive Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0a0f1d] via-[#030712] to-[#0c1224] border border-white/10 text-white shadow-2xl py-24 px-6 md:px-12 lg:px-20">
        {/* Background Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-overlay"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-indigo-500/20 text-indigo-300 text-xs font-mono tracking-wider uppercase">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>Next-Gen AI Travel Planner</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
            Escape Ordinary. <br />
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
              Let AI Design Your Next Journey.
            </span>
          </h1>

          <p className="text-slate-300 font-sans text-sm sm:text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Get personalized, hyper-detailed local itineraries, authentic budget estimations, weather predictions, and packing lists in seconds.
          </p>

          {/* Combined Search / Plan Input Area */}
          <div className="max-w-2xl mx-auto mt-8 bg-white/5 dark:bg-black/40 backdrop-blur-xl border border-white/15 p-2 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center gap-2">
            <div className="flex-1 flex items-center space-x-3 px-3 w-full">
              <Search className="w-5 h-5 text-indigo-400 shrink-0" />
              <input
                type="text"
                placeholder="Where do you want to go? (e.g. Lonavala, Goa, Munnar...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 focus:ring-0 focus:outline-none text-white placeholder-slate-400 text-sm font-sans"
              />
            </div>
            <button
              onClick={() => {
                if (searchQuery.trim()) {
                  onSelectDestination(searchQuery);
                } else {
                  onPlanTripClick();
                }
              }}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:opacity-95 rounded-xl font-sans font-bold text-sm transition-all shadow-md active:scale-95 text-white shrink-0"
              id="hero-plan-btn"
            >
              Plan My Trip
            </button>
          </div>
        </div>
      </section>

      {/* 2. Popular Destinations Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/80 dark:border-white/10 pb-4">
          <div>
            <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono">Trending Getaways</span>
            <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
              Popular Destinations
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 sm:mt-0 max-w-xs font-sans leading-relaxed">
            Click on any card to automatically load and customize its full AI trip planning setup!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              onClick={() => onSelectDestination(dest.name)}
              className="group cursor-pointer bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/10 shadow-sm hover:shadow-xl hover:border-indigo-500/50 dark:hover:border-indigo-500/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-900 dark:text-white flex items-center shadow-sm border border-slate-200/50 dark:border-white/10">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 mr-1" />
                  {dest.rating}
                </div>
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] text-white tracking-widest font-mono uppercase">
                  {dest.category}
                </div>
              </div>
              <div className="p-5 space-y-3">
                <div className="flex justify-between items-baseline">
                  <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                    {dest.name}
                  </h3>
                  <span className="text-xs font-mono font-semibold text-indigo-500 dark:text-indigo-400 bg-indigo-500/5 dark:bg-indigo-500/10 px-2 py-0.5 rounded-md">
                    {dest.approxBudget}
                  </span>
                </div>
                <p className="text-xs font-serif text-slate-600 dark:text-slate-400 italic">
                  &ldquo;{dest.tagline}&rdquo;
                </p>
                <p className="text-xs font-sans text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>
                <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 font-sans">
                  <span>Best Season: <strong>{dest.bestSeason}</strong></span>
                  <span className="flex items-center text-indigo-500 dark:text-indigo-400 font-semibold group-hover:translate-x-1 transition-transform">
                    Plan now <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredDestinations.length === 0 && (
            <div className="col-span-full py-12 text-center bg-slate-50 dark:bg-[#0a0f1d]/30 rounded-2xl border border-dashed border-slate-200 dark:border-white/10">
              <Compass className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3 animate-spin" style={{ animationDuration: '8s' }} />
              <p className="text-sm font-sans text-slate-500">No popular destinations match your search query. Try typing something else or plan directly!</p>
            </div>
          )}
        </div>
      </section>

      {/* 3. Featured Travel Deals */}
      <section className="space-y-6">
        <div className="border-b border-slate-200/80 dark:border-white/10 pb-4">
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono">Travel Budget Boosters</span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            Exclusive Deals & Discounts
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAVEL_DEALS.map((deal) => (
            <div
              key={deal.id}
              className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm p-4 flex flex-col justify-between hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all"
            >
              <div className="space-y-3">
                <div className="relative h-36 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={deal.image}
                    alt={deal.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 left-2 bg-rose-500 text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg flex items-center shadow-md">
                    <Ticket className="w-3 h-3 mr-1" />
                    {deal.discount}
                  </div>
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {deal.title}
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-sans">
                  Provider: {deal.provider} &bull; {deal.expiryDate}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-2 py-1 rounded-lg border border-slate-200/50 dark:border-white/10 uppercase tracking-wider font-bold">
                  Code: {deal.code}
                </span>
                <button
                  onClick={() => handleCopyCode(deal.code)}
                  className="px-3.5 py-1.5 bg-indigo-500 hover:opacity-95 text-white text-xs font-bold rounded-lg font-sans transition-all active:scale-95"
                >
                  {copiedCode === deal.code ? "Copied!" : "Copy Code"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Testimonials */}
      <section className="bg-gradient-to-br from-indigo-50/10 via-white/80 to-sky-50/10 dark:from-[#0a0f1d]/40 dark:via-[#030712] dark:to-[#0a0f1d]/40 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-white/10 py-12 px-6 md:px-12 text-center space-y-8">
        <div className="space-y-2">
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono">Client Testimonials</span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white">
            What Fellow Roamers Are Saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white/90 dark:bg-[#0a0f1d]/80 backdrop-blur-md p-6 rounded-2xl border border-slate-200/50 dark:border-white/10 flex flex-col justify-between text-left shadow-sm hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(test.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs font-sans text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{test.feedback}&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-slate-100 dark:border-white/5">
                <img
                  src={test.avatar}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover border border-indigo-200 dark:border-indigo-500/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white font-sans">{test.name}</h4>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-sans">
                    {test.role} &bull; {test.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Travel Inspiration Cards */}
      <section className="space-y-6">
        <div className="border-b border-slate-200/80 dark:border-white/10 pb-4">
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono">Travel Insights</span>
          <h2 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            Get Inspired for Your Next Run
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSPIRATIONS.map((ins) => (
            <div
              key={ins.id}
              className="group bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl overflow-hidden border border-slate-200/60 dark:border-white/10 shadow-sm hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all"
            >
              <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-slate-950">
                <img
                  src={ins.image}
                  alt={ins.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-3 left-3 bg-white/95 dark:bg-slate-900/95 text-indigo-600 dark:text-indigo-400 font-mono text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider border border-slate-200/50 dark:border-white/10">
                  {ins.category}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-sans font-medium uppercase">
                  {ins.readTime}
                </span>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-snug line-clamp-2">
                  {ins.title}
                </h3>
                <p className="text-xs font-sans text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {ins.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
