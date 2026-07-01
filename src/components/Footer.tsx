/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Github, Heart, MessageSquare } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: any) => void;
}

export default function Footer({ setActiveTab }: FooterProps) {
  return (
    <footer className="bg-slate-50 dark:bg-[#030712] border-t border-slate-200/80 dark:border-white/10 py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Slogan */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="p-1.5 bg-gradient-to-tr from-indigo-500 to-indigo-600 rounded-lg text-white">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-display text-lg font-black tracking-tight text-slate-900 dark:text-white">
                RoamAI
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
              We leverage cutting-edge artificial intelligence to deliver ultra-personalized, authentic, and memorable travel itineraries.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
              Explore
            </h3>
            <ul className="space-y-2 text-xs font-sans text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => setActiveTab("home")} className="hover:text-sky-500 hover:underline">
                  Discover Places
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("plan")} className="hover:text-sky-500 hover:underline">
                  Plan Itinerary
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab("dashboard")} className="hover:text-sky-500 hover:underline">
                  Trips Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Featured cities */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
              Featured
            </h3>
            <ul className="space-y-2 text-xs font-sans text-slate-600 dark:text-slate-400">
              <li>Lonavala Hills</li>
              <li>Goa Beach Coast</li>
              <li>Pink City Jaipur</li>
              <li>Munnar Tea Gardens</li>
            </ul>
          </div>

          {/* Tech stack */}
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-4">
              Powered By
            </h3>
            <ul className="space-y-2 text-xs font-sans text-slate-600 dark:text-slate-400">
              <li>Gemini 3.5 Flash</li>
              <li>Express Server</li>
              <li>React & Tailwind v4</li>
              <li>Vite Bundler</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200/80 dark:border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-xs font-mono text-slate-400 dark:text-slate-500">
            © 2026 RoamAI. Built for Google AI Studio.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <span className="text-xs font-sans text-slate-500 dark:text-slate-400 flex items-center">
              Crafted with <Heart className="w-3 h-3 text-rose-500 mx-1 fill-current" /> for travelers worldwide.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
