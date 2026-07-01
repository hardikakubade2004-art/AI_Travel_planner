/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, HelpCircle, Compass, AlertCircle } from "lucide-react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import PlanTripForm from "./components/PlanTripForm";
import ItineraryView from "./components/ItineraryView";
import DashboardView from "./components/DashboardView";
import ChatBot from "./components/ChatBot";
import { TravelPreferences, Trip, GeneratedItinerary } from "./types";

export default function App() {
  // 1. Theme Configuration
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("roamai_dark_mode");
    if (saved !== null) return saved === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("roamai_dark_mode", String(darkMode));
  }, [darkMode]);

  // 2. State Managers
  const [activeTab, setActiveTab] = useState<"home" | "plan" | "trip" | "dashboard" | "chat">("home");
  const [trips, setTrips] = useState<Trip[]>(() => {
    const saved = localStorage.getItem("roamai_trips");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeTrip, setActiveTrip] = useState<Trip | null>(() => {
    const saved = localStorage.getItem("roamai_active_trip");
    return saved ? JSON.parse(saved) : null;
  });

  const [currentPreferences, setCurrentPreferences] = useState<TravelPreferences>({
    startingLocation: "Kharghar",
    destination: "",
    travellers: 2,
    budget: 5000,
    startDate: "2026-07-05",
    endDate: "2026-07-07",
    tripType: "Couple",
    preferredTransport: "Train",
    interests: ["Nature", "Food", "Photography"],
    foodPreference: "Vegetarian",
    accommodationType: "Standard",
    travelPace: "Balanced"
  });

  const [loading, setLoading] = useState(false);
  const [apiNote, setApiNote] = useState<string | null>(null);

  // Sync trips list to local storage
  useEffect(() => {
    localStorage.setItem("roamai_trips", JSON.stringify(trips));
  }, [trips]);

  // Sync active trip to local storage
  useEffect(() => {
    localStorage.setItem("roamai_active_trip", activeTrip ? JSON.stringify(activeTrip) : "");
  }, [activeTrip]);

  // 3. Select popular destination from home search bar
  const handleSelectDestination = (destName: string) => {
    setCurrentPreferences(prev => ({
      ...prev,
      destination: destName
    }));
    setActiveTab("plan");
  };

  // 4. Generate trip via Gemini Express Backend API
  const handleGenerateTrip = async (prefs: TravelPreferences) => {
    setLoading(true);
    setApiNote(null);
    setActiveTab("plan"); // Keep tab during loader

    try {
      const response = await fetch("/api/generate-trip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(prefs)
      });

      if (!response.ok) {
        throw new Error("Unable to plan trip. Server is responding with an error.");
      }

      const generatedData: GeneratedItinerary & { _note?: string } = await response.json();
      
      if (generatedData._note) {
        setApiNote(generatedData._note);
      }

      const newTrip: Trip = {
        id: Math.random().toString(36).substr(2, 9),
        preferences: prefs,
        generated: generatedData,
        journal: [],
        wishlist: generatedData.mapPoints.map((point: any) => ({
          id: Math.random().toString(36).substr(2, 9),
          name: point.name,
          rating: 5,
          notes: point.description,
          visited: false
        })),
        actualExpenses: [],
        ratings: 5,
        notes: "Draft trip created by RoamAI",
        createdAt: new Date().toISOString()
      };

      setTrips(prev => [newTrip, ...prev]);
      setActiveTrip(newTrip);
      setActiveTab("trip");
    } catch (error: any) {
      console.error("AI Generation Failed:", error);
      alert("AI Generation failed. Check server console logs.");
    } finally {
      setLoading(false);
    }
  };

  // 5. Update/Modify details inside an active trip (expenses, wishlist, journal)
  const handleUpdateTrip = (updated: Trip) => {
    setActiveTrip(updated);
    setTrips(prev => prev.map(t => t.id === updated.id ? updated : t));
  };

  // 6. Delete saved trip from catalog
  const handleDeleteTrip = (tripId: string) => {
    setTrips(prev => prev.filter(t => t.id !== tripId));
    if (activeTrip?.id === tripId) {
      setActiveTrip(null);
      setActiveTab("home");
    }
  };

  const handleStartNewTrip = () => {
    setCurrentPreferences({
      startingLocation: "Kharghar",
      destination: "",
      travellers: 2,
      budget: 5000,
      startDate: "2026-07-05",
      endDate: "2026-07-07",
      tripType: "Couple",
      preferredTransport: "Train",
      interests: ["Nature", "Food", "Photography"],
      foodPreference: "Vegetarian",
      accommodationType: "Standard",
      travelPace: "Balanced"
    });
    setActiveTab("plan");
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="relative min-h-screen bg-slate-50 text-slate-800 dark:bg-[#030712] dark:text-slate-100 transition-colors duration-300 flex flex-col justify-between overflow-hidden">
        
        {/* Glow ambient background vectors */}
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-indigo-500/5 dark:bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none z-0" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/5 dark:bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none z-0" />

        {/* Navigation Bar */}
        <NavBar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          darkMode={darkMode} 
          setDarkMode={setDarkMode}
          hasActiveTrip={activeTrip !== null}
        />

        {/* Global Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-50 flex flex-col items-center justify-center text-center p-6 text-white animate-fade-in">
            <div className="relative mb-6">
              <Compass className="w-16 h-16 text-sky-400 animate-spin" style={{ animationDuration: '4s' }} />
              <Sparkles className="w-6 h-6 text-amber-300 fill-amber-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <h2 className="font-sans font-black text-xl sm:text-2xl tracking-tight">
              Gemini is Crafting Your Custom Adventure...
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-sm mt-2 font-sans font-light leading-relaxed">
              We are dynamically compiling day-by-day itineraries, finding transit options, fetching weather details, and sizing up local food recommendations.
            </p>
          </div>
        )}

        {/* Main Workspace Frame */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          {/* Fallback AI API Note Alert */}
          {apiNote && activeTab === "trip" && (
            <div className="mb-6 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 p-4 rounded-2xl flex items-start space-x-2 text-xs font-sans print:hidden">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{apiNote}</span>
            </div>
          )}

          {/* Sub-page selector */}
          <div className="animate-fade-in">
            {activeTab === "home" && (
              <HeroSection 
                onSelectDestination={handleSelectDestination} 
                onPlanTripClick={() => setActiveTab("plan")} 
              />
            )}

            {activeTab === "plan" && (
              <PlanTripForm 
                initialPreferences={currentPreferences}
                onGenerate={handleGenerateTrip}
                isLoading={loading}
              />
            )}

            {activeTab === "trip" && activeTrip && (
              <ItineraryView 
                trip={activeTrip}
                onUpdateTrip={handleUpdateTrip}
                onBackToDashboard={() => setActiveTab("dashboard")}
              />
            )}

            {activeTab === "dashboard" && (
              <DashboardView 
                trips={trips}
                onSelectTrip={(t) => {
                  setActiveTrip(t);
                  setActiveTab("trip");
                }}
                onDeleteTrip={handleDeleteTrip}
                onStartNewTrip={handleStartNewTrip}
              />
            )}

            {activeTab === "chat" && (
              <ChatBot currentTrip={activeTrip} />
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
