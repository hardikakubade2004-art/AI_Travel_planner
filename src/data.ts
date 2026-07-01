/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Destination {
  id: string;
  name: string;
  tagline: string;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  approxBudget: string;
  bestSeason: string;
  description: string;
}

export interface TravelDeal {
  id: string;
  title: string;
  discount: string;
  code: string;
  image: string;
  expiryDate: string;
  provider: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  feedback: string;
  rating: number;
  location: string;
}

export interface InspirationCard {
  id: string;
  title: string;
  category: string;
  image: string;
  readTime: string;
  summary: string;
}

export const POPULAR_DESTINATIONS: Destination[] = [
  {
    id: "lonavala",
    name: "Lonavala",
    tagline: "The Jewel of the Sahyadri",
    image: "https://images.unsplash.com/photo-1590050752117-238cb061295a?auto=format&fit=crop&w=800&q=80",
    category: "Hill Station",
    rating: 4.6,
    reviewsCount: 1240,
    approxBudget: "₹3,000 - ₹8,000",
    bestSeason: "Monsoon (June - Sept)",
    description: "Famous for its misty hills, deep green valleys, majestic waterfalls, and delicious local chikki sweets."
  },
  {
    id: "goa",
    name: "Goa",
    tagline: "Land of Sun, Sand and Seafood",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    category: "Beach paradise",
    rating: 4.8,
    reviewsCount: 4500,
    approxBudget: "₹10,000 - ₹25,000",
    bestSeason: "Winter (Nov - Feb)",
    description: "A wonderful blend of Portuguese architecture, vibrant beach shacks, water adventure sports, and scenic spice plantations."
  },
  {
    id: "jaipur",
    name: "Jaipur",
    tagline: "The Pink City of Royalty",
    image: "https://images.unsplash.com/photo-1477584322813-ac04e7b3992e?auto=format&fit=crop&w=800&q=80",
    category: "Heritage",
    rating: 4.7,
    reviewsCount: 3100,
    approxBudget: "₹8,000 - ₹18,000",
    bestSeason: "October - March",
    description: "Home to spectacular forts, beautiful pink sandstone palaces, block printing artisan shops, and traditional Rajasthani food."
  },
  {
    id: "munnar",
    name: "Munnar",
    tagline: "Elysium of Tea Gardens",
    image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80",
    category: "Nature",
    rating: 4.9,
    reviewsCount: 1980,
    approxBudget: "₹9,000 - ₹16,000",
    bestSeason: "Sept - May",
    description: "Breathtaking endless carpet of tea estates, mist-laden roads, cascading waterfalls, and national parks housing rare Nilgiri Tahr."
  },
  {
    id: "alibaug",
    name: "Alibaug",
    tagline: "The Coastal Getaway",
    image: "https://images.unsplash.com/photo-1561571994-3c61c554181a?auto=format&fit=crop&w=800&q=80",
    category: "Coastline",
    rating: 4.4,
    reviewsCount: 890,
    approxBudget: "₹4,000 - ₹10,000",
    bestSeason: "Nov - April",
    description: "Famous for historical sea forts, pristine black sand beaches, fresh coconut water, and mouth-watering coastal Konkani seafood."
  },
  {
    id: "manali",
    name: "Manali",
    tagline: "Valley of the Gods",
    image: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=800&q=80",
    category: "Adventure",
    rating: 4.8,
    reviewsCount: 2800,
    approxBudget: "₹12,000 - ₹28,000",
    bestSeason: "Dec - Feb (Snow), March - June",
    description: "Gateway for adventure lovers with skiing, river rafting, paragliding in Solang Valley, and cafes in old rustic pine settlements."
  }
];

export const TRAVEL_DEALS: TravelDeal[] = [
  {
    id: "deal1",
    title: "Flat 20% Off on Express Trains",
    discount: "20% OFF",
    code: "AITRAIN20",
    image: "https://images.unsplash.com/photo-1532103054090-334e6e60ab29?auto=format&fit=crop&w=400&q=80",
    expiryDate: "Expires Jul 31, 2026",
    provider: "IRCTC partner"
  },
  {
    id: "deal2",
    title: "Exclusive Heritage Stays discount",
    discount: "UP TO ₹3000 OFF",
    code: "AIHERITAGE",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80",
    expiryDate: "Expires Aug 15, 2026",
    provider: "MakeMyStay"
  },
  {
    id: "deal3",
    title: "Monsoon Special Beach Retreats",
    discount: "BUY 2 DAYS GET 1 FREE",
    code: "MONSOONRETREAT",
    image: "https://images.unsplash.com/photo-1473116763269-255ea7604bb6?auto=format&fit=crop&w=400&q=80",
    expiryDate: "Expires Sept 10, 2026",
    provider: "GoaPlanners"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan Sharma",
    role: "Solo Backpacker",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    feedback: "I planned a 3-day budget trip to Lonavala using this AI tool. The itinerary was perfectly synchronized, the hourly timing was flawless, and the hidden cafes it recommended were absolute gold!",
    rating: 5,
    location: "Mumbai"
  },
  {
    id: "t2",
    name: "Priya & Amit",
    role: "Couple Travelers",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    feedback: "We requested a balanced pace luxury trip for Goa. The budget calculator estimated costs with high precision, the packing checklist suggested monsoon outfits, and we enjoyed every single fine dining meal recommendation.",
    rating: 5,
    location: "Pune"
  },
  {
    id: "t3",
    name: "The Malhotra Family",
    role: "Family Vacationers",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    feedback: "Traveling with 4 kids and grandparents is tough, but the 'Family pace' mode generated a highly relaxing plan with kid-friendly cafes, proper toilet stops, and nearby scenic stations. Highly recommend!",
    rating: 5,
    location: "Delhi"
  }
];

export const INSPIRATIONS: InspirationCard[] = [
  {
    id: "ins1",
    title: "Uncovering the Best Hidden Waterfalls of Sahyadris",
    category: "Adventure Guide",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
    readTime: "5 min read",
    summary: "A thrilling trek guide detailing 5 stunning secluded waterfalls near Lonavala and Khandala that are completely free from tourist hustle."
  },
  {
    id: "ins2",
    title: "Ultimate Guide to local street food hopping in Jaipur",
    category: "Food Guide",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&w=600&q=80",
    readTime: "4 min read",
    summary: "Discover where to find the absolute tastiest and most hygienic onion kachoris, rich hot saffron lassi, and traditional clay-pot baked sweets."
  },
  {
    id: "ins3",
    title: "Smart Travel Packing Hacks: Travel light, explore more",
    category: "Pro Tips",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80",
    readTime: "3 min read",
    summary: "How to fit a week's clothing, power banks, primary toiletries, and double documentation files into a single, compact airplane cabin backpack."
  }
];
