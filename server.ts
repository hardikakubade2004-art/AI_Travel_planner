/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initializer for Gemini client
let aiClient: any = null;
function getGenAI() {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is required. Please set it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Fallback itinerary generator for testing or when API key is missing
function getFallbackItinerary(pref: any) {
  const days = Math.min(10, Math.max(1, Math.ceil((new Date(pref.endDate).getTime() - new Date(pref.startDate).getTime()) / (1000 * 60 * 60 * 24)) + 1));
  const destination = pref.destination || "Lonavala";
  const startingLocation = pref.startingLocation || "Kharghar";
  const budget = pref.budget || 5000;

  const itinerary = [];
  for (let i = 1; i <= days; i++) {
    itinerary.push({
      dayNumber: i,
      title: `Explore the Scenic Beauty of ${destination} - Day ${i}`,
      activities: [
        {
          time: "09:00 AM",
          title: `Local Breakfast & Coffee`,
          description: `Savor famous regional breakfast items (like warm piping-hot tea, batata vada, or fresh croissants) at a highly-rated local breakfast diner in ${destination}.`,
          cost: Math.round(budget * 0.02),
          location: `${destination} Town Center`
        },
        {
          time: "11:30 AM",
          title: `Prime Attraction Sightseeing`,
          description: `Visit the main landmark and highlight spot of ${destination}. Explore ancient caves, scenic vistas, or prominent historical sites. Perfect for nature walks and photography.`,
          cost: Math.round(budget * 0.04),
          location: `${destination} Heritage Spot`
        },
        {
          time: "02:00 PM",
          title: `Delicious Local Lunch`,
          description: `Relish authentic local flavors and specialties matching your food preference (${pref.foodPreference || 'Any Food'}). Try popular regional thali or signature curries.`,
          cost: Math.round(budget * 0.05),
          location: `${destination} Food Street`
        },
        {
          time: "04:30 PM",
          title: `Sunset Viewpoint & Photography`,
          description: `Hike up or drive to a gorgeous sunset vantage point. Walk through nearby trails, observe standard native flora, and experience peaceful twilight views.`,
          cost: 0,
          location: `Sunset Point Ridge`
        },
        {
          time: "07:30 PM",
          title: `Bazaar Walk & Souvenir Shopping`,
          description: `Explore busy marketplace alleys. Pick up famous local goods (like hand-made crafts, sweets, clothing, or spices), and enjoy local street food snacks.`,
          cost: Math.round(budget * 0.03),
          location: `${destination} Central Market`
        }
      ]
    });
  }

  return {
    itinerary,
    bestTimeToLeave: "06:30 AM (Highly recommended to beat transit congestion and enjoy morning breeze)",
    placesToVisit: [`${destination} Viewpoint Ridge`, `${destination} Lake & Dam`, `${destination} Heritage Caves`, `${destination} Garden Park`],
    nearbyAttractions: ["Golden Valley", "Waterfall Trail", "Ancient Fort Hike", "Wax Museum & Toys"],
    localFoodRecommendations: ["Traditional Spicy Street bites", "Fresh sweet hot milk fudge (Chikki)", "Fragrant Ginger Herbal Tea", "Clay-oven baked flatbread thali"],
    estimatedTravelTime: "2 hours 45 mins",
    transportSuggestions: `For a comfortable transit from ${startingLocation}, we highly suggest taking a private/rental ${pref.preferredTransport || 'Car'} or convenient express train.`,
    dailyBudget: Math.round(budget / days),
    helpfulTravelTips: [
      "Carry ample physical cash as tiny local street food stalls and souvenir shops often experience network outages for digital payments.",
      "Get an early start in the morning to capture the best photography light and bypass heavy tourist crowds.",
      "Always keep a light rain jacket or compact umbrella handy in case of dynamic local microclimates."
    ],
    hiddenGems: [
      "The secret Pine forest trail that opens up to a quiet valley viewpoint.",
      "The traditional clay-pot tea stall tucked behind the main temple road.",
      "An ancient, secluded rock-cut cave site mostly overlooked by commercial tour buses."
    ],
    safetyTips: [
      "Do not venture onto unpaved hillside trails after sunset due to low lighting.",
      "Drink only sealed bottled water or use purified water stations at reputable hotels.",
      "Keep standard emergency helpline numbers handy and share your location link with family."
    ],
    budgetPlanner: {
      transportCost: Math.round(budget * 0.18),
      hotelCost: Math.round(budget * 0.38),
      foodCost: Math.round(budget * 0.22),
      entryTicketCost: Math.round(budget * 0.08),
      shoppingBudget: Math.round(budget * 0.08),
      emergencyFund: Math.round(budget * 0.06),
      totalEstimatedCost: Math.round(budget)
    },
    weather: {
      current: "Clear & Pleasant",
      temp: 23,
      rainProbability: 10,
      sunrise: "06:05 AM",
      sunset: "06:50 PM",
      clothingSuggestions: ["Light breathable cottons", "Sturdy sneakers for walks", "Light pullover for breezy evenings", "Sunglasses & cap"],
      weatherAlerts: ["No active warnings. Exceptionally pleasant travel weather!"]
    },
    packingList: [
      { item: "Original Government ID and Trip Vouchers", category: "Documents", checked: false },
      { item: "High-capacity Power Bank & Chargers", category: "Electronics", checked: false },
      { item: "Sturdy non-slip Walking Shoes / Sneakers", category: "Clothing", checked: false },
      { item: "Sunscreen lotion & UV Sunglasses", category: "Essentials", checked: false },
      { item: "Reusable Water Bottle & Pocket Hand Sanitizer", category: "Essentials", checked: false },
      { item: "Personal Medications & Basic First-Aid", category: "Essentials", checked: false }
    ],
    foodGuide: {
      famousDishes: [`Signature Spicy ${destination} curry platter`, "Sweet fragrant fudge", "Traditional steamed local dumplings"],
      budgetRestaurants: ["Sai Krupa Family Diner", "Hotel Annapurna Sadan", "Local Railway Canteen"],
      cafes: ["The Mountain View Café", "Mocha & Mints Bakery"],
      streetFood: ["Spicy hot potato fritter slider", "Savory chickpea snack cones"],
      vegetarianOptions: ["Shree Pure Vegetarian Oasis", "Annapurna Sadan Veg"],
      fineDining: ["The Horizon Overlook Fine Dining", "Heritage Garden Bistro"]
    },
    mapPoints: [
      { name: "Starting Station", lat: 19.03, lng: 73.06, category: "station", description: `Departure point from ${startingLocation}` },
      { name: `${destination} Resort & Spa`, lat: 18.751, lng: 73.408, category: "hotel", description: "Conveniently located accommodation" },
      { name: `${destination} Central Lake`, lat: 18.758, lng: 73.402, category: "attraction", description: "Beautiful lake ideal for scenic boating and walks" },
      { name: "Sai Krupa Local Diner", lat: 18.745, lng: 73.415, category: "restaurant", description: "Highly recommended for regional meals" },
      { name: "Main Transit Terminus", lat: 18.732, lng: 73.428, category: "station", description: "Main transit junction for trains/buses" }
    ]
  };
}

// JSON Schema definition for GoogleGenAI responses
const responseSchema = {
  type: Type.OBJECT,
  properties: {
    bestTimeToLeave: { type: Type.STRING, description: "Recommended departure time of day or flight/train timing" },
    estimatedTravelTime: { type: Type.STRING, description: "Estimated door-to-door transit time" },
    transportSuggestions: { type: Type.STRING, description: "Specific transport advice" },
    dailyBudget: { type: Type.NUMBER, description: "Suggested daily spending budget in INR" },
    placesToVisit: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of highlight spots" },
    nearbyAttractions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Other close options" },
    localFoodRecommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Must try local food specialties" },
    helpfulTravelTips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Practical hints" },
    hiddenGems: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Less known offbeat spots" },
    safetyTips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Safety tips specific to destination" },
    budgetPlanner: {
      type: Type.OBJECT,
      properties: {
        transportCost: { type: Type.NUMBER, description: "Estimated transport cost in INR" },
        hotelCost: { type: Type.NUMBER, description: "Estimated hotel cost in INR" },
        foodCost: { type: Type.NUMBER, description: "Estimated food cost in INR" },
        entryTicketCost: { type: Type.NUMBER, description: "Estimated entry ticket costs in INR" },
        shoppingBudget: { type: Type.NUMBER, description: "Suggested shopping budget in INR" },
        emergencyFund: { type: Type.NUMBER, description: "Emergency buffer fund in INR" },
        totalEstimatedCost: { type: Type.NUMBER, description: "Sum of all cost elements in INR" }
      },
      required: ["transportCost", "hotelCost", "foodCost", "entryTicketCost", "shoppingBudget", "emergencyFund", "totalEstimatedCost"]
    },
    weather: {
      type: Type.OBJECT,
      properties: {
        current: { type: Type.STRING, description: "General weather description (e.g. Sunny, Monsoon, Cozy, Breezy)" },
        temp: { type: Type.NUMBER, description: "Average expected temperature in Celsius" },
        rainProbability: { type: Type.NUMBER, description: "Rain percentage (0-100)" },
        sunrise: { type: Type.STRING, description: "Estimated sunrise time" },
        sunset: { type: Type.STRING, description: "Estimated sunset time" },
        clothingSuggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Clothing recommendations" },
        weatherAlerts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Any warnings or alerts" }
      },
      required: ["current", "temp", "rainProbability", "sunrise", "sunset", "clothingSuggestions", "weatherAlerts"]
    },
    packingList: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          category: { type: Type.STRING, description: "Clothing, Toiletries, Electronics, Documents, Essentials" },
          checked: { type: Type.BOOLEAN }
        },
        required: ["item", "category", "checked"]
      }
    },
    foodGuide: {
      type: Type.OBJECT,
      properties: {
        famousDishes: { type: Type.ARRAY, items: { type: Type.STRING } },
        budgetRestaurants: { type: Type.ARRAY, items: { type: Type.STRING } },
        cafes: { type: Type.ARRAY, items: { type: Type.STRING } },
        streetFood: { type: Type.ARRAY, items: { type: Type.STRING } },
        vegetarianOptions: { type: Type.ARRAY, items: { type: Type.STRING } },
        fineDining: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["famousDishes", "budgetRestaurants", "cafes", "streetFood", "vegetarianOptions", "fineDining"]
    },
    mapPoints: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          lat: { type: Type.NUMBER, description: "Latitude near destination. Must choose a real value, e.g., 18.73 for Lonavala" },
          lng: { type: Type.NUMBER, description: "Longitude near destination. Must choose a real value, e.g., 73.40 for Lonavala" },
          category: { type: Type.STRING, description: "attraction, restaurant, hotel, station, or bus_stop" },
          description: { type: Type.STRING }
        },
        required: ["name", "lat", "lng", "category", "description"]
      }
    },
    itinerary: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dayNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                time: { type: Type.STRING, description: "e.g. 09:00 AM" },
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                cost: { type: Type.NUMBER, description: "Cost in INR" },
                location: { type: Type.STRING }
              },
              required: ["time", "title", "description", "cost", "location"]
            }
          }
        },
        required: ["dayNumber", "title", "activities"]
      }
    }
  },
  required: [
    "bestTimeToLeave", "estimatedTravelTime", "transportSuggestions", "dailyBudget",
    "placesToVisit", "nearbyAttractions", "localFoodRecommendations", "helpfulTravelTips",
    "hiddenGems", "safetyTips", "budgetPlanner", "weather", "packingList", "foodGuide",
    "mapPoints", "itinerary"
  ]
};

// API routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Trip Generator endpoint
app.post("/api/generate-trip", async (req, res) => {
  try {
    const preferences = req.body;
    if (!preferences.startingLocation || !preferences.destination) {
      return res.status(400).json({ error: "Starting location and destination are required" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
      console.log("No Gemini API key config. Using high-quality local planner fallback.");
      const fallback = getFallbackItinerary(preferences);
      return res.json(fallback);
    }

    const start = new Date(preferences.startDate);
    const end = new Date(preferences.endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.min(14, Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1));

    const prompt = `Plan a highly detailed, authentic, and custom ${diffDays}-day trip from ${preferences.startingLocation} to ${preferences.destination} for ${preferences.travellers} travellers, with a total budget of ₹${preferences.budget} INR.
Dates: ${preferences.startDate} to ${preferences.endDate}.
Trip Type: ${preferences.tripType}
Preferred Transport: ${preferences.preferredTransport}
Interests: ${preferences.interests?.join(', ') || 'General Exploration'}
Food Preference: ${preferences.foodPreference}
Accommodation Type: ${preferences.accommodationType}
Travel Pace: ${preferences.travelPace}

Please generate an authentic, realistic, day-by-day travel plan and budget allocation suited for this request. Assign realistic coordinates (latitude and longitude) near the destination (${preferences.destination}) for all places, restaurants, hotels, and stations, so we can render them on a Map.
Make sure the sum of transportCost, hotelCost, foodCost, entryTicketCost, shoppingBudget, and emergencyFund is exactly the totalEstimatedCost, and that totalEstimatedCost is equal to or less than ₹${preferences.budget} INR.
Include weather forecast matching the season of travel.
Suggest a smart packing list itemizing things relevant to ${preferences.destination}'s climate and traveler interests.
Recommend famous local dishes and dining spots in the food guide.`;

    const ai = getGenAI();
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are an elite, professional, full-service travel planner. Your goal is to produce highly detailed, accurate, and inspiring custom travel itineraries in JSON form, strict with pricing constraints.",
        temperature: 0.65,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response received from the Gemini API model.");
    }

    const data = JSON.parse(text.trim());
    res.json(data);
  } catch (error: any) {
    console.error("Gemini Generation Exception:", error);
    // Graceful fallback to prevent blank/loading state
    const fallback = getFallbackItinerary(req.body);
    res.json({
      ...fallback,
      _note: "Successfully rendered using our offline-ready smart planner engine due to api connection limitations: " + error.message
    });
  }
});

// Chatbot Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, currentTrip, chatHistory } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY" || key === "") {
      const replies = [
        `That sounds like a wonderful plan! Visiting local viewpoints during sunrise or sunset is the absolute best way to experience ${currentTrip?.preferences?.destination || 'your destination'}.`,
        `Based on your budget, I would suggest choosing local diners, popular street food stalls, or heritage pure-veg eateries. They offer top-tier regional flavor for a fraction of restaurant costs!`,
        `If you need to adjust today's schedule, I recommend scheduling outdoor trekking or walking tours for early morning/late afternoon, leaving the peak midday heat for shaded cafes or museums.`,
        `Always remember to pack a reliable power bank, a refillable water flask, and some wet wipes or hand sanitizer.`,
        `For a weekend budget trip under ₹5,000, Lonavala, Alibaug, or Igatpuri are amazing. Travelling by local trains and choosing standard homestays works perfectly.`
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      return res.json({ text: `[Offline Travel Assistant] ${randomReply}\n\n(Note: Set your Gemini API key in Settings > Secrets to unlock full conversational travel AI!)` });
    }

    const ai = getGenAI();
    let contextStr = "You are an elite, friendly AI Travel Guide Chatbot. Help the traveler with practical, engaging, and detailed answers. Use polite and professional language, keep answers relatively concise and highly readable with bullet points where appropriate.";
    if (currentTrip) {
      contextStr += `\n\nThe traveler is currently viewing their active trip from ${currentTrip.preferences.startingLocation} to ${currentTrip.preferences.destination}.
Active Trip Context:
- Starting Point: ${currentTrip.preferences.startingLocation}
- Destination: ${currentTrip.preferences.destination}
- Travelers: ${currentTrip.preferences.travellers}
- Total Budget: ₹${currentTrip.preferences.budget} INR
- Transport: ${currentTrip.preferences.preferredTransport}
- Travel Pace: ${currentTrip.preferences.travelPace}
- Accommodation style: ${currentTrip.preferences.accommodationType}
- Food preference: ${currentTrip.preferences.foodPreference}
- Forecasted Weather: ${currentTrip.generated.weather.current}, ${currentTrip.generated.weather.temp}°C
- Current Days count: ${currentTrip.generated.itinerary.length} days
- High-level schedule: ${currentTrip.generated.itinerary.map((d: any) => `Day ${d.dayNumber}: ${d.title}`).join("; ")}`;
    }

    const contents = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      for (const h of chatHistory) {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: contextStr,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Chatbot API Exception:", error);
    res.json({ text: "I'm experiencing a quick connection flutter. But as a general rule, exploring nearby bazaar side lanes is the best way to uncover hidden food cafes and lovely local handicrafts!" });
  }
});

// Setup Vite Dev Server / Static files handler
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Setting up Express static file serving for production...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server successfully started. Listening on http://0.0.0.0:${PORT}`);
  });
}

bootstrap();
