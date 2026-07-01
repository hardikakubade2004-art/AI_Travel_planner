/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Sun, Moon, LayoutDashboard, Calendar, MessageSquare, Map } from "lucide-react";

interface NavBarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  hasActiveTrip: boolean;
}

export default function NavBar({ activeTab, setActiveTab, darkMode, setDarkMode, hasActiveTrip }: NavBarProps) {
  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 dark:bg-black/40 border-b border-slate-200/80 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => setActiveTab("home")}
          >
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-indigo-600 rounded-xl text-white shadow-md shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <span className="font-display text-xl font-black tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              RoamAI
            </span>
          </div>

          {/* Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-colors ${
                activeTab === "home"
                  ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Discover
            </button>
            <button
              onClick={() => setActiveTab("plan")}
              className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-colors ${
                activeTab === "plan"
                  ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              Plan Trip
            </button>
            {hasActiveTrip && (
              <button
                onClick={() => setActiveTab("trip")}
                className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                  activeTab === "trip"
                    ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Map className="w-4 h-4" />
                <span>Active Itinerary</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                activeTab === "dashboard"
                  ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => setActiveTab("chat")}
              className={`px-3 py-2 rounded-lg font-sans text-sm font-semibold transition-colors flex items-center space-x-1.5 ${
                activeTab === "chat"
                  ? "text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>AI Chatbot</span>
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
              aria-label="Toggle Theme"
              id="theme-toggle"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Quick Plan Button */}
            <button
              onClick={() => setActiveTab("plan")}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white font-sans font-bold text-sm rounded-xl hover:opacity-95 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
              id="quick-plan-btn"
            >
              New Trip
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="grid grid-cols-5 py-2 px-1 text-center">
          <button
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
              activeTab === "home" ? "text-sky-500" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Compass className="w-5 h-5 mb-0.5" />
            Discover
          </button>
          <button
            onClick={() => setActiveTab("plan")}
            className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
              activeTab === "plan" ? "text-sky-500" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Calendar className="w-5 h-5 mb-0.5" />
            Plan
          </button>
          <button
            onClick={() => setActiveTab(hasActiveTrip ? "trip" : "plan")}
            disabled={!hasActiveTrip}
            className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
              !hasActiveTrip ? "opacity-30 cursor-not-allowed" : activeTab === "trip" ? "text-sky-500" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <Map className="w-5 h-5 mb-0.5" />
            Itinerary
          </button>
          <button
            onClick={() => setActiveTab("dashboard")}
            className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
              activeTab === "dashboard" ? "text-sky-500" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <LayoutDashboard className="w-5 h-5 mb-0.5" />
            Dashboard
          </button>
          <button
            onClick={() => setActiveTab("chat")}
            className={`flex flex-col items-center justify-center py-1 rounded-lg text-[10px] font-sans font-medium transition-colors ${
              activeTab === "chat" ? "text-sky-500" : "text-slate-500 dark:text-slate-400"
            }`}
          >
            <MessageSquare className="w-5 h-5 mb-0.5" />
            AI Chat
          </button>
        </div>
      </div>
    </nav>
  );
}
