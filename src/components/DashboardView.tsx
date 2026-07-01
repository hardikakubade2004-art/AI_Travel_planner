/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Briefcase, Landmark, IndianRupee, Star, Compass, 
  TrendingUp, Calendar, Trash2, ChevronRight, Eye, PlusCircle
} from "lucide-react";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend
} from "recharts";
import { Trip } from "../types";

interface DashboardViewProps {
  trips: Trip[];
  onSelectTrip: (trip: Trip) => void;
  onDeleteTrip: (tripId: string) => void;
  onStartNewTrip: () => void;
}

export default function DashboardView({ trips, onSelectTrip, onDeleteTrip, onStartNewTrip }: DashboardViewProps) {
  const currentDateStr = "2026-07-01"; // Consistent with model metadata local time
  const today = new Date(currentDateStr);

  // Partition trips
  const upcomingTrips = trips.filter(t => new Date(t.preferences.startDate) >= today);
  const pastTrips = trips.filter(t => new Date(t.preferences.endDate) < today);

  // 1. Calculate Metrics
  const totalSpend = trips.reduce((acc, t) => {
    const loggedExpenses = t.actualExpenses && t.actualExpenses.length > 0
      ? t.actualExpenses.reduce((sum, e) => sum + e.amount, 0)
      : t.generated?.budgetPlanner?.totalEstimatedCost || t.preferences.budget;
    return acc + loggedExpenses;
  }, 0);

  const totalPlacesVisited = trips.length;

  const getFavoriteDest = () => {
    if (trips.length === 0) return "N/A";
    const destCounts: Record<string, { count: number; rating: number }> = {};
    trips.forEach(t => {
      const d = t.preferences.destination;
      if (!destCounts[d]) {
        destCounts[d] = { count: 1, rating: t.ratings || 5 };
      } else {
        destCounts[d].count += 1;
        destCounts[d].rating += t.ratings || 5;
      }
    });
    let bestDest = "N/A";
    let maxScore = -1;
    Object.keys(destCounts).forEach(k => {
      const avgRating = destCounts[k].rating / destCounts[k].count;
      const score = destCounts[k].count * avgRating;
      if (score > maxScore) {
        maxScore = score;
        bestDest = k;
      }
    });
    return bestDest;
  };

  const favoriteDestination = getFavoriteDest();

  // 2. Prepare charts data
  // Aggregate expenses by category across all trips
  const categoryTotals = {
    transport: 0,
    hotel: 0,
    food: 0,
    entertainment: 0,
    shopping: 0,
    other: 0
  };

  trips.forEach(t => {
    if (t.actualExpenses && t.actualExpenses.length > 0) {
      t.actualExpenses.forEach(e => {
        const cat = e.category || 'other';
        if (categoryTotals[cat] !== undefined) {
          categoryTotals[cat] += e.amount;
        } else {
          categoryTotals.other += e.amount;
        }
      });
    } else if (t.generated?.budgetPlanner) {
      const b = t.generated.budgetPlanner;
      categoryTotals.transport += b.transportCost || 0;
      categoryTotals.hotel += b.hotelCost || 0;
      categoryTotals.food += b.foodCost || 0;
      categoryTotals.entertainment += b.entryTicketCost || 0;
      categoryTotals.shopping += b.shoppingBudget || 0;
      categoryTotals.other += b.emergencyFund || 0;
    }
  });

  const pieChartData = [
    { name: "Transit", value: categoryTotals.transport, color: "#38bdf8" }, // sky-400
    { name: "Lodging", value: categoryTotals.hotel, color: "#6366f1" },    // indigo-500
    { name: "Dining", value: categoryTotals.food, color: "#10b981" },     // emerald-500
    { name: "Entry & Tickets", value: categoryTotals.entertainment, color: "#f59e0b" }, // amber-500
    { name: "Shopping", value: categoryTotals.shopping, color: "#ec4899" }, // pink-500
    { name: "Backup Buffer", value: categoryTotals.other, color: "#64748b" }  // slate-500
  ].filter(item => item.value > 0);

  const barChartData = trips.slice(0, 5).map(t => {
    const totalExp = t.actualExpenses && t.actualExpenses.length > 0
      ? t.actualExpenses.reduce((sum, e) => sum + e.amount, 0)
      : t.generated?.budgetPlanner?.totalEstimatedCost || t.preferences.budget;
    return {
      name: t.preferences.destination,
      Budget: t.preferences.budget,
      Actual: totalExp
    };
  });

  return (
    <div className="space-y-10 pb-16 transition-colors duration-300">
      {/* 1. Header with Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200/80 dark:border-white/10 pb-4">
        <div>
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest font-mono">Overview Panel</span>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-slate-900 dark:text-white mt-1">
            My Travel Dashboard
          </h1>
        </div>
        <button
          onClick={onStartNewTrip}
          className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:opacity-95 text-white font-sans font-bold text-xs rounded-xl shadow-md active:scale-[0.98] transition-all flex items-center space-x-2 shadow-indigo-500/10"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Plan Another Trip</span>
        </button>
      </div>

      {trips.length === 0 ? (
        <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl border border-dashed border-slate-300 dark:border-white/10 p-12 text-center max-w-lg mx-auto">
          <Compass className="w-16 h-16 text-indigo-500/30 mx-auto mb-4 animate-spin" style={{ animationDuration: '10s' }} />
          <h2 className="font-display font-bold text-lg text-slate-900 dark:text-white mb-2">No Saved Trips Yet</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-sans leading-relaxed">
            Get started by planning your first AI-generated trip to any destination! Track your itinerary, costs, and weather forecasts dynamically.
          </p>
          <button
            onClick={onStartNewTrip}
            className="px-5 py-2.5 bg-indigo-500 hover:bg-indigo-600 text-white text-xs font-bold rounded-xl transition-all font-sans shadow-md shadow-indigo-500/20"
          >
            Design My First Trip
          </button>
        </div>
      ) : (
        <>
          {/* 2. Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Spend */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl text-emerald-500">
                <IndianRupee className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Total Investment</span>
                <h3 className="font-display font-black text-xl text-slate-900 dark:text-white leading-tight mt-0.5">
                  ₹{totalSpend.toLocaleString()}
                </h3>
              </div>
            </div>

            {/* Places Visited */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl text-indigo-500">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Destinations Planned</span>
                <h3 className="font-display font-black text-xl text-slate-900 dark:text-white leading-tight mt-0.5">
                  {totalPlacesVisited} Places
                </h3>
              </div>
            </div>

            {/* Favorite Destination */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl text-amber-500">
                <Star className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Primary Spot</span>
                <h3 className="font-display font-black text-lg text-slate-900 dark:text-white leading-tight mt-0.5 capitalize">
                  {favoriteDestination}
                </h3>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md p-5 rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm flex items-center space-x-4">
              <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-xl text-rose-500 animate-pulse">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 tracking-wider">Planned vs Spend</span>
                <h3 className="font-display font-black text-sm text-slate-900 dark:text-white mt-0.5">
                  {upcomingTrips.length} Upcoming &bull; {pastTrips.length} Past
                </h3>
              </div>
            </div>
          </div>

          {/* 3. Recharts Statistical Graphics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Category Expenses - Pie Chart */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase tracking-widest text-indigo-500 dark:text-indigo-400 flex items-center space-x-1.5">
                <span>Expense Category Distribution</span>
              </h3>
              <div className="h-64 flex flex-col sm:flex-row items-center justify-around">
                {pieChartData.length === 0 ? (
                  <p className="text-xs font-sans text-slate-400">No chart data generated yet.</p>
                ) : (
                  <>
                    <div className="w-48 h-48 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={3}
                            dataKey="value"
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value: any) => [`₹${value.toLocaleString()}`, "Amount"]} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>

                    <div className="space-y-1.5 shrink-0 text-left mt-4 sm:mt-0">
                      {pieChartData.map((d, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <span className="w-3 h-3 rounded" style={{ backgroundColor: d.color }} />
                          <span className="text-[11px] font-sans text-slate-600 dark:text-slate-300">
                            {d.name}: <strong>₹{d.value.toLocaleString()}</strong>
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Budget Vs Actual Spending - Bar Chart */}
            <div className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md rounded-2xl border border-slate-200/60 dark:border-white/10 shadow-sm p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase tracking-widest text-indigo-500 dark:text-indigo-400">
                Budget Limit Vs Actual Cost (By Trip)
              </h3>
              <div className="h-64 w-full">
                {barChartData.length === 0 ? (
                  <p className="text-xs font-sans text-slate-400">Not enough trip data.</p>
                ) : (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} fontStyle="italic" />
                      <YAxis stroke="#94a3b8" fontSize={10} />
                      <Tooltip formatter={(value: any) => `₹${value.toLocaleString()}`} />
                      <Legend verticalAlign="top" height={36} iconSize={12} wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="Budget" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="Actual" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                )}
              </div>
            </div>
          </div>

          {/* 4. Upcoming Trips Collection */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-indigo-500 dark:text-indigo-400 font-sans flex items-center space-x-1.5">
              <Calendar className="w-4 h-4 text-indigo-500" />
              <span>Upcoming Trips & Adventures ({upcomingTrips.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {upcomingTrips.map(trip => (
                <div
                  key={trip.id}
                  className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all group"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-indigo-200/25 dark:border-indigo-500/10">
                        {trip.preferences.tripType} &bull; {trip.preferences.preferredTransport}
                      </span>
                      <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mt-1.5">
                        {trip.preferences.startingLocation} to {trip.preferences.destination}
                      </h4>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 font-sans mt-0.5 flex items-center">
                        <Calendar className="w-3.5 h-3.5 mr-1 text-indigo-500" />
                        {trip.preferences.startDate} to {trip.preferences.endDate}
                      </p>
                    </div>
                    <button
                      onClick={() => onDeleteTrip(trip.id)}
                      className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors shrink-0"
                      title="Delete Trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-400 dark:text-slate-500">
                      Budget: <strong>₹{trip.preferences.budget.toLocaleString()}</strong>
                    </span>
                    <button
                      onClick={() => onSelectTrip(trip)}
                      className="text-indigo-500 hover:text-indigo-600 font-sans font-bold flex items-center space-x-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>View Itinerary</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {upcomingTrips.length === 0 && (
                <div className="col-span-full py-8 text-center bg-slate-50 dark:bg-[#0a0f1d]/10 rounded-2xl border border-dashed border-slate-200 dark:border-white/5">
                  <p className="text-xs font-sans text-slate-500">No upcoming travel plans scheduled. Get planning today!</p>
                </div>
              )}
            </div>
          </div>

          {/* 5. Past Adventures Logs */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 font-sans flex items-center space-x-1.5">
              <Landmark className="w-4 h-4 text-slate-400" />
              <span>Past Adventures ({pastTrips.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pastTrips.map(trip => {
                const totalSpent = trip.actualExpenses && trip.actualExpenses.length > 0
                  ? trip.actualExpenses.reduce((sum, e) => sum + e.amount, 0)
                  : trip.preferences.budget;
                return (
                  <div
                    key={trip.id}
                    className="bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between opacity-80 hover:opacity-100 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition-all"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 font-mono text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider border border-slate-200/50 dark:border-white/5">
                          Past Journey &bull; Rated: {trip.ratings ? "⭐".repeat(trip.ratings) : "Unrated"}
                        </span>
                        <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1.5">
                          {trip.preferences.startingLocation} to {trip.preferences.destination}
                        </h4>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 font-sans mt-0.5">
                          Ended: {trip.preferences.endDate}
                        </p>
                      </div>
                      <button
                        onClick={() => onDeleteTrip(trip.id)}
                        className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors shrink-0"
                        title="Delete Log"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs">
                      <span className="font-sans text-slate-500 dark:text-slate-400">
                        Total Spent: <strong>₹{totalSpent.toLocaleString()}</strong>
                      </span>
                      <button
                        onClick={() => onSelectTrip(trip)}
                        className="text-indigo-500 hover:text-indigo-600 font-sans font-bold flex items-center space-x-1"
                      >
                        <span>Open Journal</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {pastTrips.length === 0 && (
                <div className="col-span-full py-6 text-center bg-slate-50 dark:bg-[#0a0f1d]/10 rounded-2xl border border-dashed border-slate-200 dark:border-white/5">
                  <p className="text-xs font-sans text-slate-400 italic">No past journeys in your history catalog yet.</p>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
