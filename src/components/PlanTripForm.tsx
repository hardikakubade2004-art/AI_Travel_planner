/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  MapPin, Users, Wallet, Calendar, Check, Compass, 
  Leaf, Zap, Utensils, ShoppingBag, Landmark, Sun, Coffee, Camera,
  Train, Bus, Plane, Car, Sparkles, AlertCircle
} from "lucide-react";
import { TravelPreferences } from "../types";

interface PlanTripFormProps {
  initialPreferences: TravelPreferences;
  onGenerate: (prefs: TravelPreferences) => void;
  isLoading: boolean;
}

const INTERESTS_OPTIONS = [
  { id: "Nature", label: "Nature & Parks", icon: Leaf, desc: "Forests, hills, trails" },
  { id: "Adventure", label: "Adventure", icon: Zap, desc: "Trekking, sports" },
  { id: "Food", label: "Local Food", icon: Utensils, desc: "Special dishes, street food" },
  { id: "Shopping", label: "Shopping", icon: ShoppingBag, desc: "Traditional bazaars, local arts" },
  { id: "History", label: "History & Heritage", icon: Landmark, desc: "Forts, temples, museums" },
  { id: "Beaches", label: "Beaches & Water", icon: Sun, desc: "Sunny coasts, lake sides" },
  { id: "Cafes", label: "Cafes & Hangouts", icon: Coffee, desc: "Aesthetic bakeries, coffee spots" },
  { id: "Photography", label: "Photography", icon: Camera, desc: "Scenery, beautiful backdrops" },
];

export default function PlanTripForm({ initialPreferences, onGenerate, isLoading }: PlanTripFormProps) {
  const [prefs, setPrefs] = useState<TravelPreferences>({ ...initialPreferences });
  const [errorMsg, setErrorMsg] = useState("");

  const handleInterestToggle = (id: string) => {
    const updated = prefs.interests.includes(id)
      ? prefs.interests.filter(item => item !== id)
      : [...prefs.interests, id];
    setPrefs({ ...prefs, interests: updated });
  };

  const handleSelectType = (tripType: any) => {
    setPrefs({ ...prefs, tripType });
  };

  const handleSelectTransport = (preferredTransport: any) => {
    setPrefs({ ...prefs, preferredTransport });
  };

  const handleSelectAccommodation = (accommodationType: any) => {
    setPrefs({ ...prefs, accommodationType });
  };

  const handleSelectPace = (travelPace: any) => {
    setPrefs({ ...prefs, travelPace });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!prefs.startingLocation.trim()) {
      setErrorMsg("Please enter a starting location.");
      return;
    }
    if (!prefs.destination.trim()) {
      setErrorMsg("Please enter your desired destination.");
      return;
    }
    if (prefs.budget <= 0) {
      setErrorMsg("Please provide a valid travel budget (min ₹500).");
      return;
    }
    if (prefs.travellers <= 0) {
      setErrorMsg("Please specify at least 1 traveller.");
      return;
    }

    const start = new Date(prefs.startDate);
    const end = new Date(prefs.endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      setErrorMsg("Please select valid start and end dates.");
      return;
    }
    if (end < start) {
      setErrorMsg("End date cannot be earlier than start date.");
      return;
    }

    // Call callback to trigger AI Generation
    onGenerate(prefs);
  };

  return (
    <div className="max-w-4xl mx-auto py-4 transition-colors duration-300">
      <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-white/10 shadow-xl overflow-hidden">
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-indigo-700 px-6 py-8 text-white relative">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-10" />
          <div className="relative z-10 space-y-2">
            <h1 className="font-display text-2xl sm:text-3xl font-black flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-amber-300 fill-amber-300 animate-pulse" />
              Plan Your AI-Powered Getaway
            </h1>
            <p className="text-xs sm:text-sm font-sans text-indigo-100 font-light">
              Enter your preferences and watch our premium Gemini AI planner design your dream travel package instantly!
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
          {errorMsg && (
            <div className="bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-400 p-4 rounded-xl flex items-start space-x-2 text-xs font-sans">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Step 1: Base Locations & Logistics */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
              1. Basic Logistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Starting location */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                  <span>Starting From</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Kharghar, Mumbai"
                  value={prefs.startingLocation}
                  onChange={(e) => setPrefs({ ...prefs, startingLocation: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Destination */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-indigo-500 animate-bounce" />
                  <span>Destination Spot</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Lonavala, Goa, Manali"
                  value={prefs.destination}
                  onChange={(e) => setPrefs({ ...prefs, destination: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {/* Travellers */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>Travellers</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={prefs.travellers}
                  onChange={(e) => setPrefs({ ...prefs, travellers: parseInt(e.target.value) || 1 })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Budget INR */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <Wallet className="w-3.5 h-3.5 text-slate-400" />
                  <span>Total Budget (₹ INR)</span>
                </label>
                <input
                  type="number"
                  min="500"
                  step="500"
                  value={prefs.budget}
                  onChange={(e) => setPrefs({ ...prefs, budget: parseInt(e.target.value) || 3000 })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Start Date */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Start Date</span>
                </label>
                <input
                  type="date"
                  value={prefs.startDate}
                  onChange={(e) => setPrefs({ ...prefs, startDate: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* End Date */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>End Date</span>
                </label>
                <input
                  type="date"
                  value={prefs.endDate}
                  onChange={(e) => setPrefs({ ...prefs, endDate: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-4 py-2.5 text-sm font-sans focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
                />
              </div>
            </div>
          </div>

          {/* Step 2: Trip Type & Transport */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Trip Type */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
                2. Type of Trip
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {["Solo", "Couple", "Friends", "Family"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => handleSelectType(t as any)}
                    className={`p-3 rounded-xl border text-xs font-sans font-bold transition-all ${
                      prefs.tripType === t
                        ? "bg-indigo-500 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 dark:bg-black/30 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred Transport */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
                3. Transport Preference
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: "Train", label: "Train Route", icon: Train },
                  { id: "Car", label: "Private Car", icon: Car },
                  { id: "Bus", label: "Bus Coach", icon: Bus },
                  { id: "Flight", label: "Flight Ticket", icon: Plane },
                ].map((trans) => {
                  const Icon = trans.icon;
                  return (
                    <button
                      key={trans.id}
                      type="button"
                      onClick={() => handleSelectTransport(trans.id as any)}
                      className={`p-3 rounded-xl border text-xs font-sans font-bold flex items-center space-x-2 transition-all ${
                        prefs.preferredTransport === trans.id
                          ? "bg-indigo-500 text-white border-indigo-600 shadow-sm"
                          : "bg-slate-50 dark:bg-black/30 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{trans.id}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Step 3: Interests */}
          <div className="space-y-3 pt-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
              4. Travel Interests & Mood (Select multiple)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INTERESTS_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const isSelected = prefs.interests.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleInterestToggle(opt.id)}
                    className={`p-3 rounded-xl border text-left flex flex-col justify-between h-20 transition-all ${
                      isSelected
                        ? "bg-indigo-500 text-white border-indigo-600 shadow-md shadow-indigo-500/10"
                        : "bg-slate-50 dark:bg-black/30 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? "text-white" : "text-indigo-500 dark:text-indigo-400"}`} />
                    <div className="space-y-0.5 mt-2">
                      <p className="text-xs font-bold font-sans leading-none">{opt.label}</p>
                      <p className={`text-[9px] font-sans ${isSelected ? "text-indigo-100" : "text-slate-400"}`}>
                        {opt.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 4: Food, Accomodation, and Pacing */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {/* Food preference */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
                5. Food Preference
              </label>
              <select
                value={prefs.foodPreference}
                onChange={(e) => setPrefs({ ...prefs, foodPreference: e.target.value })}
                className="w-full bg-slate-50 dark:bg-black/30 text-slate-900 dark:text-white border border-slate-200/80 dark:border-white/10 rounded-xl px-3 py-2.5 text-xs font-sans focus:border-indigo-500 focus:outline-none transition-all"
              >
                {["Anything", "Vegetarian", "Non-Vegetarian", "Vegan", "Halal", "Kosher"].map((f) => (
                  <option key={f} value={f}>
                    {f} Options
                  </option>
                ))}
              </select>
            </div>

            {/* Accommodation style */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
                6. Accommodation Style
              </label>
              <div className="grid grid-cols-3 gap-1">
                {["Budget", "Standard", "Luxury"].map((acc) => (
                  <button
                    key={acc}
                    type="button"
                    onClick={() => handleSelectAccommodation(acc as any)}
                    className={`py-2 rounded-xl border text-[11px] font-sans font-bold transition-all ${
                      prefs.accommodationType === acc
                        ? "bg-indigo-500 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 dark:bg-black/30 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {acc}
                  </button>
                ))}
              </div>
            </div>

            {/* Travel pacing */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans">
                7. Travel Pacing
              </label>
              <div className="grid grid-cols-3 gap-1">
                {["Relaxed", "Balanced", "Fast"].map((pace) => (
                  <button
                    key={pace}
                    type="button"
                    onClick={() => handleSelectPace(pace as any)}
                    className={`py-2 rounded-xl border text-[11px] font-sans font-bold transition-all ${
                      prefs.travelPace === pace
                        ? "bg-indigo-500 text-white border-indigo-600 shadow-sm"
                        : "bg-slate-50 dark:bg-black/30 text-slate-700 dark:text-slate-300 border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {pace}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form Action */}
          <div className="pt-6 border-t border-slate-200/85 dark:border-white/10 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className={`px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:opacity-95 text-white font-sans font-bold text-sm rounded-xl shadow-lg shadow-indigo-500/25 active:scale-[0.98] transition-all flex items-center space-x-2 ${
                isLoading ? "opacity-60 cursor-not-allowed" : ""
              }`}
              id="generate-itinerary-submit"
            >
              {isLoading ? (
                <>
                  <Compass className="w-5 h-5 animate-spin" />
                  <span>Gemini is planning your trip...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
                  <span>Generate AI Itinerary</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
