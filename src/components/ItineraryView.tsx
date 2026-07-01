/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  Calendar, MapPin, Clock, CloudSun, Briefcase, Utensils, 
  Map, BookOpen, Star, Sparkles, Printer, Share2, 
  Plus, CheckSquare, PlusCircle, Trash2, ShieldAlert,
  ChevronRight, IndianRupee, Heart, Send, CheckCircle2,
  Camera, Eye
} from "lucide-react";
import { Trip, Expense, JournalEntry, WishlistDestination, PackingItem } from "../types";

interface ItineraryViewProps {
  trip: Trip;
  onUpdateTrip: (updated: Trip) => void;
  onBackToDashboard: () => void;
}

export default function ItineraryView({ trip, onUpdateTrip, onBackToDashboard }: ItineraryViewProps) {
  const [subTab, setSubTab] = useState<"itinerary" | "budget" | "weather" | "food" | "map" | "journal">("itinerary");
  const { preferences, generated } = trip;

  // Actual Expense States
  const [expenseTitle, setExpenseTitle] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const [expenseCategory, setExpenseCategory] = useState<'transport' | 'hotel' | 'food' | 'entertainment' | 'shopping' | 'other'>("other");

  // Journal States
  const [journalTitle, setJournalTitle] = useState("");
  const [journalContent, setJournalContent] = useState("");
  const [journalRating, setJournalRating] = useState(5);
  const [journalPhotoUrl, setJournalPhotoUrl] = useState("");

  // Wishlist States
  const [newWishlistName, setNewWishlistName] = useState("");
  const [newWishlistNotes, setNewWishlistNotes] = useState("");

  // Copy/Share Notice State
  const [shareNotice, setShareNotice] = useState(false);

  // 1. Expense Tracking Functions
  const totalActualExpense = useMemo(() => {
    return trip.actualExpenses?.reduce((sum, e) => sum + e.amount, 0) || 0;
  }, [trip.actualExpenses]);

  const remainingBalance = preferences.budget - totalActualExpense;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseTitle.trim() || !expenseAmount || parseFloat(expenseAmount) <= 0) return;

    const newExpense: Expense = {
      id: Math.random().toString(36).substr(2, 9),
      title: expenseTitle,
      amount: parseFloat(expenseAmount),
      category: expenseCategory,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedTrip = {
      ...trip,
      actualExpenses: [...(trip.actualExpenses || []), newExpense]
    };
    onUpdateTrip(updatedTrip);
    setExpenseTitle("");
    setExpenseAmount("");
  };

  const handleDeleteExpense = (id: string) => {
    const updatedTrip = {
      ...trip,
      actualExpenses: (trip.actualExpenses || []).filter(e => e.id !== id)
    };
    onUpdateTrip(updatedTrip);
  };

  // 2. Packing List Toggle Function
  const handleTogglePacking = (index: number) => {
    const updatedList = [...generated.packingList];
    updatedList[index].checked = !updatedList[index].checked;
    const updatedTrip = {
      ...trip,
      generated: {
        ...generated,
        packingList: updatedList
      }
    };
    onUpdateTrip(updatedTrip);
  };

  // 3. Journal Entry Add
  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalTitle.trim() || !journalContent.trim()) return;

    const newEntry: JournalEntry = {
      id: Math.random().toString(36).substr(2, 9),
      title: journalTitle,
      date: new Date().toISOString().split('T')[0],
      content: journalContent,
      photos: journalPhotoUrl ? [journalPhotoUrl] : [
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80"
      ],
      rating: journalRating
    };

    const updatedTrip = {
      ...trip,
      journal: [...(trip.journal || []), newEntry]
    };
    onUpdateTrip(updatedTrip);
    setJournalTitle("");
    setJournalContent("");
    setJournalRating(5);
    setJournalPhotoUrl("");
  };

  const handleDeleteJournal = (id: string) => {
    const updatedTrip = {
      ...trip,
      journal: (trip.journal || []).filter(j => j.id !== id)
    };
    onUpdateTrip(updatedTrip);
  };

  // 4. Wishlist Operations
  const handleAddWishlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishlistName.trim()) return;

    const newDest: WishlistDestination = {
      id: Math.random().toString(36).substr(2, 9),
      name: newWishlistName,
      rating: 5,
      notes: newWishlistNotes,
      visited: false
    };

    const updatedTrip = {
      ...trip,
      wishlist: [...(trip.wishlist || []), newDest]
    };
    onUpdateTrip(updatedTrip);
    setNewWishlistName("");
    setNewWishlistNotes("");
  };

  const handleToggleVisited = (id: string) => {
    const updatedList = (trip.wishlist || []).map(dest => {
      if (dest.id === id) {
        return { ...dest, visited: !dest.visited };
      }
      return dest;
    });
    onUpdateTrip({ ...trip, wishlist: updatedList });
  };

  const handleRatingWishlist = (id: string, rating: number) => {
    const updatedList = (trip.wishlist || []).map(dest => {
      if (dest.id === id) {
        return { ...dest, rating };
      }
      return dest;
    });
    onUpdateTrip({ ...trip, wishlist: updatedList });
  };

  const handleDeleteWishlist = (id: string) => {
    const updatedTrip = {
      ...trip,
      wishlist: (trip.wishlist || []).filter(d => d.id !== id)
    };
    onUpdateTrip(updatedTrip);
  };

  // 5. Shared Utilities (Print & Share)
  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    const shareText = `Check out my custom AI Travel Itinerary from ${preferences.startingLocation} to ${preferences.destination}! Budget: ₹${preferences.budget} INR. Powered by RoamAI.`;
    navigator.clipboard.writeText(shareText);
    setShareNotice(true);
    setTimeout(() => setShareNotice(false), 3000);
  };

  // 6. Interactive Coordinate Map Calculations
  // Calculate relative grid positions for pins based on min/max of generated map lat/long coordinates
  const relativeMapPoints = useMemo(() => {
    if (!generated.mapPoints || generated.mapPoints.length === 0) return [];
    let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
    
    generated.mapPoints.forEach(p => {
      if (p.lat < minLat) minLat = p.lat;
      if (p.lat > maxLat) maxLat = p.lat;
      if (p.lng < minLng) minLng = p.lng;
      if (p.lng > maxLng) maxLng = p.lng;
    });

    const latRange = Math.max(0.01, maxLat - minLat);
    const lngRange = Math.max(0.01, maxLng - minLng);

    return generated.mapPoints.map(p => {
      // Map to 10% - 90% space of container
      const x = 10 + ((p.lng - minLng) / lngRange) * 80;
      const y = 90 - ((p.lat - minLat) / latRange) * 80; // invert y for latitude
      return { ...p, x, y };
    });
  }, [generated.mapPoints]);

  return (
    <div className="space-y-8 pb-16 transition-colors duration-300">
      
      {/* Print-only layout header */}
      <div className="hidden print:block text-black space-y-4 mb-8">
        <h1 className="text-3xl font-extrabold">ROAMAI TRAVEL TRIP PACKAGE</h1>
        <p className="text-sm">Prepared for: <strong>{preferences.travellers} Travelers</strong> &bull; Destination: <strong>{preferences.destination}</strong></p>
        <p className="text-sm">Transit: {preferences.startDate} to {preferences.endDate} &bull; Transport: {preferences.preferredTransport}</p>
        <hr className="border-black" />
      </div>

      {/* 1. Header with details & action tools */}
      <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-3xl border border-slate-200/60 dark:border-white/10 p-6 md:p-8 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:hidden">
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-indigo-200/20 dark:border-indigo-500/10">
              {preferences.tripType} Getaway
            </span>
            <span className="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 font-mono text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider border border-emerald-200/20 dark:border-emerald-500/10">
              {preferences.preferredTransport}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black font-display text-slate-900 dark:text-white leading-tight">
            Trip to <span className="text-indigo-500 dark:text-indigo-400 capitalize">{preferences.destination}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-sans flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-500" />
            <span>{preferences.startDate} to {preferences.endDate}</span>
            <span>&bull;</span>
            <span>Budget: <strong>₹{preferences.budget.toLocaleString()}</strong></span>
          </p>
        </div>

        {/* Action utility bar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center space-x-2 transition-all active:scale-95"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Itinerary / PDF</span>
          </button>
          <button
            onClick={handleShare}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center space-x-2 transition-all active:scale-95"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share Itinerary</span>
          </button>
          <button
            onClick={onBackToDashboard}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition-all active:scale-95 shadow-md shadow-indigo-500/20"
          >
            Dashboard
          </button>
        </div>
      </div>

      {shareNotice && (
        <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 p-3 rounded-xl text-center text-xs font-sans shadow-sm flex items-center justify-center space-x-1 animate-fade-in print:hidden">
          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          <span>Itinerary share text copied to clipboard successfully!</span>
        </div>
      )}

      {/* 2. Sub-Tab Navigation */}
      <div className="flex overflow-x-auto pb-1 gap-1 border-b border-slate-200 dark:border-white/10 print:hidden">
        {[
          { id: "itinerary", label: "Itinerary", icon: Calendar },
          { id: "budget", label: "Budget Planner", icon: IndianRupee },
          { id: "weather", label: "Weather & Packing", icon: CloudSun },
          { id: "food", label: "Local Food Guide", icon: Utensils },
          { id: "map", label: "Interactive Map", icon: Map },
          { id: "journal", label: "Journal & Wishlist", icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-t-xl font-sans text-xs font-bold transition-all flex items-center space-x-2 shrink-0 ${
                subTab === tab.id
                  ? "bg-indigo-500 text-white shadow-md shadow-indigo-500/20"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white bg-slate-50 dark:bg-[#0a0f1d]/40 border-x border-t border-slate-200/50 dark:border-white/5"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3. Sub-Tab Content Rendering */}
      <div className="space-y-6">

        {/* A. ITINERARY DAY BY DAY */}
        {(subTab === "itinerary" || window.matchMedia("print").matches) && (
          <div className="space-y-6">
            {/* Best Time & Travel summaries */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:hidden">
              <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-1.5">
                <h4 className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Departure Wisdom</h4>
                <p className="font-sans font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {generated.bestTimeToLeave}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-1.5">
                <h4 className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Transit Forecast</h4>
                <p className="font-sans font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  Est. travel time: {generated.estimatedTravelTime}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-150 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-1.5">
                <h4 className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Suggested Route Mode</h4>
                <p className="font-sans text-xs text-slate-700 dark:text-slate-300 leading-snug">
                  {generated.transportSuggestions}
                </p>
              </div>
            </div>

            {/* Main Day Timeline */}
            <div className="space-y-8">
              {generated.itinerary.map((day) => (
                <div key={day.dayNumber} className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-3xl p-6 shadow-sm space-y-4">
                  <div className="border-b border-slate-100 dark:border-white/5 pb-3 flex justify-between items-baseline">
                    <h3 className="font-display font-black text-lg text-slate-900 dark:text-white flex items-center">
                      <span className="bg-indigo-500 text-white px-2.5 py-0.5 rounded-lg text-xs font-extrabold mr-2 shadow-sm">
                        Day {day.dayNumber}
                      </span>
                      {day.title}
                    </h3>
                  </div>

                  {/* Day Activities */}
                  <div className="space-y-4 relative before:absolute before:left-3.5 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-100 dark:before:bg-white/5">
                    {day.activities.map((act, aIdx) => (
                      <div key={aIdx} className="flex gap-4 relative group">
                        {/* Bullet Circle */}
                        <div className="w-7 h-7 rounded-full bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-400 flex items-center justify-center text-indigo-500 shrink-0 z-10">
                          <Clock className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 bg-slate-50/50 dark:bg-[#0a0f1d]/40 rounded-xl p-3 border border-slate-100 dark:border-white/5 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-colors">
                          <div className="flex flex-wrap items-baseline justify-between gap-1">
                            <span className="font-mono text-xs font-bold text-indigo-500">{act.time}</span>
                            {act.cost > 0 && (
                              <span className="text-[10px] font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/25 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded">
                                Est: ₹{act.cost}
                              </span>
                            )}
                          </div>
                          <h4 className="font-sans font-extrabold text-sm text-slate-900 dark:text-white mt-1">
                            {act.title}
                          </h4>
                          <p className="text-xs font-sans text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {act.description}
                          </p>
                          <p className="text-[10px] font-sans text-slate-400 dark:text-slate-500 mt-2 flex items-center">
                            <MapPin className="w-3 h-3 text-rose-400 mr-1 shrink-0" />
                            Location: {act.location}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Travel Guides, Safety Tips & Hidden Gems */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:hidden">
              {/* Hidden Gems */}
              <div className="bg-gradient-to-br from-indigo-50/40 via-white to-sky-50/40 dark:from-indigo-950/10 dark:via-slate-900 dark:to-slate-900 rounded-3xl border border-indigo-150 dark:border-slate-800 p-6 space-y-4">
                <h3 className="font-sans font-black text-base text-indigo-900 dark:text-indigo-400 flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-indigo-500 fill-indigo-400" />
                  <span>Hidden Gems & Offbeat Spots</span>
                </h3>
                <ul className="space-y-3">
                  {generated.hiddenGems?.map((gem, idx) => (
                    <li key={idx} className="text-xs font-sans text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                      <span className="text-indigo-500 font-extrabold mt-0.5">&bull;</span>
                      <span className="leading-relaxed">{gem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tips & Safety */}
              <div className="bg-gradient-to-br from-rose-50/30 via-white to-amber-50/30 dark:from-rose-950/5 dark:via-slate-900 dark:to-slate-900 rounded-3xl border border-rose-150 dark:border-slate-800 p-6 space-y-4">
                <h3 className="font-sans font-black text-base text-rose-900 dark:text-rose-400 flex items-center space-x-2">
                  <ShieldAlert className="w-5 h-5 text-rose-500" />
                  <span>Safety Tips & Guidelines</span>
                </h3>
                <ul className="space-y-3">
                  {generated.safetyTips?.map((tip, idx) => (
                    <li key={idx} className="text-xs font-sans text-slate-600 dark:text-slate-300 flex items-start space-x-2">
                      <span className="text-rose-500 font-extrabold mt-0.5">&bull;</span>
                      <span className="leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* B. BUDGET PLANNER & LOGS */}
        {subTab === "budget" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Visual breakdown & Balance */}
            <div className="lg:col-span-2 space-y-6">
              {/* Balances card */}
              <div className="bg-gradient-to-r from-sky-500 to-indigo-600 text-white rounded-3xl p-6 shadow-md flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-sky-100">Wallet Overview</span>
                  <h3 className="font-sans font-black text-2xl mt-1">Remaining Balance</h3>
                  <p className="text-[11px] text-sky-200 mt-1">Total Limit: ₹{preferences.budget.toLocaleString()} INR</p>
                </div>
                <div className="text-right">
                  <h3 className={`font-sans font-black text-3xl ${remainingBalance < 0 ? "text-rose-300" : "text-emerald-300"}`}>
                    ₹{remainingBalance.toLocaleString()}
                  </h3>
                  <p className="text-[11px] text-sky-100 mt-1">Actual spent: ₹{totalActualExpense.toLocaleString()}</p>
                </div>
              </div>

              {/* Progress sliders for categories */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-widest text-sky-500">
                  Estimated Costs Allocation
                </h3>

                <div className="space-y-4">
                  {[
                    { label: "Transport & Commute", cost: generated.budgetPlanner.transportCost, color: "bg-sky-500" },
                    { label: "Accommodation Lodging", cost: generated.budgetPlanner.hotelCost, color: "bg-indigo-500" },
                    { label: "Dining & Food Guide", cost: generated.budgetPlanner.foodCost, color: "bg-emerald-500" },
                    { label: "Entry Tickets & Landmarks", cost: generated.budgetPlanner.entryTicketCost, color: "bg-amber-500" },
                    { label: "Shopping & Souvenirs", cost: generated.budgetPlanner.shoppingBudget, color: "bg-pink-500" },
                    { label: "Emergency Emergency buffer", cost: generated.budgetPlanner.emergencyFund, color: "bg-slate-500" }
                  ].map((item, idx) => {
                    const percentage = Math.min(100, Math.round((item.cost / generated.budgetPlanner.totalEstimatedCost) * 100));
                    return (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-baseline text-xs font-sans font-semibold text-slate-700 dark:text-slate-300">
                          <span>{item.label}</span>
                          <span>₹{item.cost.toLocaleString()} ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${percentage}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Actual Logged Expenses List */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-widest text-indigo-500 flex items-center justify-between">
                  <span>Actual Logged Expenses</span>
                  <span className="text-xs font-normal lowercase font-sans">({trip.actualExpenses?.length || 0} entries)</span>
                </h3>

                <div className="space-y-2">
                  {trip.actualExpenses?.map((e) => (
                    <div key={e.id} className="flex justify-between items-center bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      <div>
                        <span className="text-[10px] uppercase font-mono font-bold text-slate-400 dark:text-slate-500 tracking-wider bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                          {e.category}
                        </span>
                        <h4 className="font-sans font-bold text-xs text-slate-900 dark:text-white mt-1">
                          {e.title}
                        </h4>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-sans">{e.date}</p>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          ₹{e.amount}
                        </span>
                        <button
                          onClick={() => handleDeleteExpense(e.id)}
                          className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {(!trip.actualExpenses || trip.actualExpenses.length === 0) && (
                    <p className="text-xs text-center py-6 text-slate-400 font-sans">No actual expenses logged yet. Keep track of your wallet below!</p>
                  )}
                </div>
              </div>
            </div>

            {/* Logger Form */}
            <div className="space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-sky-500">
                  Log New Expense
                </h3>

                <form onSubmit={handleAddExpense} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Expense Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Train dinner snacks, Hotel room service"
                      value={expenseTitle}
                      onChange={(e) => setExpenseTitle(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Amount (₹ INR)</label>
                    <input
                      type="number"
                      placeholder="e.g. 350"
                      value={expenseAmount}
                      onChange={(e) => setExpenseAmount(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Category</label>
                    <select
                      value={expenseCategory}
                      onChange={(e) => setExpenseCategory(e.target.value as any)}
                      className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                    >
                      <option value="transport">Transit & Transport</option>
                      <option value="hotel">Lodging & Hotels</option>
                      <option value="food">Food & Diners</option>
                      <option value="entertainment">Sightseeing / Tickets</option>
                      <option value="shopping">Shopping</option>
                      <option value="other">Other / Backup</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-sans text-xs font-bold rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-sm flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Log Expense</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* C. WEATHER & SMART PACKING */}
        {subTab === "weather" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weather forecasts */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-indigo-500 via-sky-500 to-sky-400 text-white rounded-3xl p-6 shadow-md text-center space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-sky-100 font-mono">Dynamic Destination Climate</span>
                  <h3 className="font-sans font-black text-2xl capitalize">{preferences.destination}</h3>
                </div>

                <div className="flex items-center justify-center space-x-2">
                  <CloudSun className="w-16 h-16 text-white drop-shadow-md" />
                  <span className="font-sans font-black text-4xl">{generated.weather.temp}°C</span>
                </div>

                <p className="font-sans font-bold text-sm leading-none">{generated.weather.current}</p>

                <div className="grid grid-cols-2 gap-2 text-xs pt-4 border-t border-white/20">
                  <div className="text-left space-y-0.5">
                    <p className="text-sky-100 font-sans">Rain Forecast</p>
                    <p className="font-sans font-bold text-sm">{generated.weather.rainProbability}% Probability</p>
                  </div>
                  <div className="text-left space-y-0.5">
                    <p className="text-sky-100 font-sans">Daylight</p>
                    <p className="font-sans font-bold text-sm">🌅 {generated.weather.sunrise}</p>
                  </div>
                </div>
              </div>

              {/* Clothing suggestions */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4">
                <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-sky-500">
                  Clothing Recommendations
                </h3>
                <ul className="space-y-2">
                  {generated.weather.clothingSuggestions?.map((c, i) => (
                    <li key={i} className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-2 font-sans">
                      <span className="text-sky-500 font-black mt-0.5">&bull;</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Packing checklist */}
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <h3 className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200 uppercase tracking-widest text-indigo-500 flex items-center justify-between">
                <span>Smart packing checklist ({generated.packingList?.filter(p => p.checked).length}/{generated.packingList?.length || 0})</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {generated.packingList?.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleTogglePacking(idx)}
                    className={`p-3 rounded-xl border flex items-center space-x-3 cursor-pointer transition-all ${
                      item.checked
                        ? "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 opacity-60"
                        : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:border-sky-300"
                    }`}
                  >
                    <button className={`p-1 rounded ${item.checked ? "text-emerald-500" : "text-slate-300 dark:text-slate-700"}`}>
                      <CheckSquare className="w-5 h-5 fill-current" />
                    </button>
                    <div>
                      <p className={`text-xs font-sans font-bold ${item.checked ? "line-through text-slate-400" : "text-slate-950 dark:text-white"}`}>
                        {item.item}
                      </p>
                      <span className="text-[9px] font-mono font-medium text-slate-400 dark:text-slate-500 uppercase">
                        {item.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* D. FOOD GUIDE */}
        {subTab === "food" && (
          <div className="space-y-6">
            {/* Signature famous dishes */}
            <div className="bg-gradient-to-tr from-sky-50 to-indigo-50 dark:from-sky-950/20 dark:to-slate-900 rounded-3xl border border-slate-150 dark:border-slate-800/80 p-6 space-y-3">
              <h3 className="font-sans font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-1.5">
                <Utensils className="w-5 h-5 text-sky-500" />
                <span>Famous Local Dishes to Try</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans font-light">
                Every place has a signature recipe. Be sure to order these authentic items!
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {generated.foodGuide.famousDishes?.map((dish, i) => (
                  <span key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 font-sans font-bold px-3 py-1.5 rounded-xl shadow-sm">
                    🍲 {dish}
                  </span>
                ))}
              </div>
            </div>

            {/* Dining Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { label: "Street Side Food", list: generated.foodGuide.streetFood, icon: "🍡" },
                { label: "Budget-Friendly Diners", list: generated.foodGuide.budgetRestaurants, icon: "🍱" },
                { label: "Aesthetic Cafes", list: generated.foodGuide.cafes, icon: "☕" },
                { label: "Pure-Veg Preferences", list: generated.foodGuide.vegetarianOptions, icon: "🥗" },
                { label: "Fine Dining Overlooks", list: generated.foodGuide.fineDining, icon: "🍷" }
              ].map((opt, idx) => (
                <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-3">
                  <h4 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                    <span className="text-lg">{opt.icon}</span>
                    <span>{opt.label}</span>
                  </h4>
                  <ul className="space-y-2 border-t border-slate-100 dark:border-slate-800 pt-3">
                    {opt.list?.map((item, i) => (
                      <li key={i} className="text-xs font-sans text-slate-600 dark:text-slate-300 flex items-start space-x-1.5">
                        <span className="text-sky-500 font-extrabold">&bull;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                    {(!opt.list || opt.list.length === 0) && (
                      <li className="text-xs font-sans text-slate-400 italic">No recommendations loaded.</li>
                    )}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* E. INTERACTIVE COORDINATE MAP */}
        {subTab === "map" && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
              <div className="space-y-1">
                <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <Map className="w-5 h-5 text-indigo-500" />
                  <span>Interactive Route Coordinates Map</span>
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 font-sans">
                  The pins are plotted relatively based on generated latitude and longitude coordinates.
                </p>
              </div>

              {/* Vector Map Canvas */}
              <div className="relative bg-slate-100 dark:bg-slate-950 w-full h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                
                {/* SVG Route Connection Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {relativeMapPoints.length > 1 && (
                    <polyline
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2.5"
                      strokeDasharray="5,5"
                      points={relativeMapPoints.map(p => `${p.x}%,${p.y}%`).join(" ")}
                    />
                  )}
                </svg>

                {/* Plot Pins */}
                {relativeMapPoints.map((p, idx) => (
                  <div
                    key={idx}
                    className="absolute group"
                    style={{ left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%, -50%)" }}
                  >
                    {/* Visual Ripple and Pin */}
                    <div className="relative cursor-pointer">
                      <span className="absolute inline-flex h-6 w-6 rounded-full bg-sky-400 opacity-20 animate-ping" />
                      <div className={`relative w-4.5 h-4.5 rounded-full border border-white flex items-center justify-center text-[10px] text-white ${
                        p.category === 'hotel' ? 'bg-indigo-500' :
                        p.category === 'restaurant' ? 'bg-emerald-500' :
                        p.category === 'station' ? 'bg-amber-500' : 'bg-rose-500'
                      }`}>
                        {p.category === 'hotel' ? 'H' :
                         p.category === 'restaurant' ? 'F' :
                         p.category === 'station' ? 'T' : 'A'}
                      </div>
                    </div>

                    {/* Pin Label Tooltip */}
                    <div className="absolute left-1/2 -bottom-2 translate-y-full -translate-x-1/2 bg-slate-900/95 text-white text-[9px] font-mono px-2 py-1 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity z-30 shrink-0 w-32 pointer-events-none">
                      <p className="font-bold">{p.name}</p>
                      <p className="text-[7px] text-slate-400">{p.description}</p>
                      <p className="text-[6px] text-sky-400">({p.lat.toFixed(3)}, {p.lng.toFixed(3)})</p>
                    </div>
                  </div>
                ))}

                {relativeMapPoints.length === 0 && (
                  <span className="text-xs text-slate-400 font-sans">No route coordinates generated for this trip.</span>
                )}
              </div>

              {/* Map Legend */}
              <div className="flex flex-wrap gap-4 text-xs font-sans text-slate-500 justify-center">
                <div className="flex items-center space-x-1.5">
                  <span className="w-3.5 h-3.5 bg-rose-500 rounded-full flex items-center justify-center text-[8px] text-white">A</span>
                  <span>Attractions</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3.5 h-3.5 bg-indigo-500 rounded-full flex items-center justify-center text-[8px] text-white">H</span>
                  <span>Hotels</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3.5 h-3.5 bg-emerald-500 rounded-full flex items-center justify-center text-[8px] text-white">F</span>
                  <span>Restaurants / Cafes</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center text-[8px] text-white">T</span>
                  <span>Transit Stations</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* F. TRIP JOURNAL & WISHLIST */}
        {subTab === "journal" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Wishlist Columns */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-sans font-bold text-sm text-slate-900 dark:text-white flex items-center space-x-1.5">
                  <Heart className="w-5 h-5 text-rose-500 fill-current" />
                  <span>My Attractions Wishlist</span>
                </h3>

                {/* Add Wishlist form */}
                <form onSubmit={handleAddWishlist} className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <input
                    type="text"
                    placeholder="Attraction name..."
                    value={newWishlistName}
                    onChange={(e) => setNewWishlistName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-sans focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Short personal notes..."
                    value={newWishlistNotes}
                    onChange={(e) => setNewWishlistNotes(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-1.5 text-xs font-sans focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full py-1.5 bg-sky-500 hover:bg-sky-600 text-white font-sans text-[10px] font-bold rounded-lg transition-colors flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add to Wishlist</span>
                  </button>
                </form>

                {/* List wishlist */}
                <div className="space-y-3">
                  {trip.wishlist?.map((dest) => (
                    <div key={dest.id} className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2">
                          <input
                            type="checkbox"
                            checked={dest.visited}
                            onChange={() => handleToggleVisited(dest.id)}
                            className="rounded border-slate-300 text-sky-500 focus:ring-sky-500 w-4 h-4"
                          />
                          <h4 className={`text-xs font-sans font-bold ${dest.visited ? "line-through text-slate-400" : "text-slate-900 dark:text-white"}`}>
                            {dest.name}
                          </h4>
                        </div>
                        <button onClick={() => handleDeleteWishlist(dest.id)} className="text-slate-400 hover:text-rose-500">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      
                      {dest.notes && <p className="text-[10px] font-sans text-slate-500 dark:text-slate-400 pl-6 italic">{dest.notes}</p>}

                      <div className="flex space-x-1 pl-6">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            onClick={() => handleRatingWishlist(dest.id, star)}
                            className="focus:outline-none"
                          >
                            <Star className={`w-3.5 h-3.5 ${star <= dest.rating ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-slate-800"}`} />
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  {(!trip.wishlist || trip.wishlist.length === 0) && (
                    <p className="text-xs text-slate-400 text-center py-4 font-sans">Wishlist is currently empty. Bookmark places above!</p>
                  )}
                </div>
              </div>
            </div>

            {/* Memories Journal log */}
            <div className="lg:col-span-2 space-y-6">
              {/* Add Entry Card */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4">
                <h3 className="font-sans font-bold text-xs uppercase tracking-widest text-sky-500">
                  Write New Travel Memory Log
                </h3>

                <form onSubmit={handleAddJournal} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Entry Title</label>
                      <input
                        type="text"
                        placeholder="e.g. Hiking Tiger Hills at dawn"
                        value={journalTitle}
                        onChange={(e) => setJournalTitle(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Photo URL (Optional)</label>
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/... or paste image URL"
                        value={journalPhotoUrl}
                        onChange={(e) => setJournalPhotoUrl(e.target.value)}
                        className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 font-sans uppercase">Write Memories</label>
                    <textarea
                      placeholder="Write your beautiful experiences, actual expenses, and thoughts..."
                      rows={3}
                      value={journalContent}
                      onChange={(e) => setJournalContent(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="flex items-center space-x-4">
                    <span className="text-[10px] font-bold text-slate-400 font-sans uppercase">Rate experience:</span>
                    <div className="flex space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setJournalRating(star)}
                          className="focus:outline-none hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= journalRating ? "text-amber-400 fill-amber-400" : "text-slate-200 dark:text-slate-800"}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="py-2.5 px-6 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-sans text-xs font-bold rounded-lg hover:opacity-90 active:scale-95 transition-all shadow-sm flex items-center justify-center space-x-1.5"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Record Memory Log</span>
                  </button>
                </form>
              </div>

              {/* Journal list */}
              <div className="space-y-4">
                {trip.journal?.map((entry) => (
                  <div key={entry.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
                    <div className="flex justify-between items-start border-b border-slate-100 dark:border-slate-800 pb-2">
                      <div>
                        <h4 className="font-sans font-black text-sm text-slate-900 dark:text-white">
                          {entry.title}
                        </h4>
                        <p className="text-[10px] font-mono text-slate-400">{entry.date}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-sans text-amber-500">{"⭐".repeat(entry.rating)}</span>
                        <button
                          onClick={() => handleDeleteJournal(entry.id)}
                          className="p-1 text-slate-300 hover:text-rose-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {entry.photos && entry.photos.length > 0 && (
                        <div className="sm:col-span-1 h-32 rounded-xl overflow-hidden bg-slate-100">
                          <img
                            src={entry.photos[0]}
                            alt={entry.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      <div className="sm:col-span-2 text-xs font-sans text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
                        {entry.content}
                      </div>
                    </div>
                  </div>
                ))}

                {(!trip.journal || trip.journal.length === 0) && (
                  <div className="bg-slate-50 dark:bg-slate-950/20 border border-slate-200 dark:border-slate-800 py-10 rounded-3xl text-center">
                    <BookOpen className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto mb-2" />
                    <p className="text-xs text-slate-400 font-sans italic">Write your first travel journal above to record actual expenses and beautiful photos!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
