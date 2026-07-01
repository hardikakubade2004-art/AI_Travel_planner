/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TravelPreferences {
  startingLocation: string;
  destination: string;
  travellers: number;
  budget: number; // in INR
  startDate: string;
  endDate: string;
  tripType: 'Solo' | 'Couple' | 'Friends' | 'Family';
  preferredTransport: 'Train' | 'Bus' | 'Flight' | 'Car';
  interests: string[]; // Nature, Adventure, Food, Shopping, History, Beaches, Cafes, Photography
  foodPreference: string; // Vegetarian, Non-Vegetarian, Vegan, Halal, Kosher, Anything
  accommodationType: 'Budget' | 'Standard' | 'Luxury';
  travelPace: 'Relaxed' | 'Balanced' | 'Fast';
}

export interface Activity {
  time: string;
  title: string;
  description: string;
  cost: number;
  location: string;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  activities: Activity[];
}

export interface BudgetCost {
  transportCost: number;
  hotelCost: number;
  foodCost: number;
  entryTicketCost: number;
  shoppingBudget: number;
  emergencyFund: number;
  totalEstimatedCost: number;
}

export interface WeatherInfo {
  current: string;
  temp: number;
  rainProbability: number;
  sunrise: string;
  sunset: string;
  clothingSuggestions: string[];
  weatherAlerts: string[];
}

export interface PackingItem {
  item: string;
  category: string;
  checked: boolean;
}

export interface FoodGuide {
  famousDishes: string[];
  budgetRestaurants: string[];
  cafes: string[];
  streetFood: string[];
  vegetarianOptions: string[];
  fineDining: string[];
}

export interface MapPoint {
  name: string;
  lat: number;
  lng: number;
  category: 'attraction' | 'restaurant' | 'hotel' | 'station' | 'bus_stop';
  description: string;
}

export interface GeneratedItinerary {
  itinerary: ItineraryDay[];
  bestTimeToLeave: string;
  placesToVisit: string[];
  nearbyAttractions: string[];
  localFoodRecommendations: string[];
  estimatedTravelTime: string;
  transportSuggestions: string;
  dailyBudget: number;
  helpfulTravelTips: string[];
  hiddenGems: string[];
  safetyTips: string[];
  budgetPlanner: BudgetCost;
  weather: WeatherInfo;
  packingList: PackingItem[];
  foodGuide: FoodGuide;
  mapPoints: MapPoint[];
}

export interface JournalEntry {
  id: string;
  title: string;
  date: string;
  content: string;
  photos: string[]; // Base64 or placeholder URLs
  rating: number;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: 'transport' | 'hotel' | 'food' | 'entertainment' | 'shopping' | 'other';
  date: string;
}

export interface WishlistDestination {
  id: string;
  name: string;
  rating: number;
  notes: string;
  visited: boolean;
}

export interface Trip {
  id: string;
  preferences: TravelPreferences;
  generated: GeneratedItinerary;
  journal: JournalEntry[];
  wishlist: WishlistDestination[];
  actualExpenses: Expense[];
  ratings: number;
  notes: string;
  createdAt: string;
}
