/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, User, HelpCircle, Compass } from "lucide-react";
import { Trip } from "../types";

interface ChatMessage {
  role: "user" | "bot";
  text: string;
}

interface ChatBotProps {
  currentTrip: Trip | null;
}

const QUICK_PROMPTS = [
  "How can I adjust today's itinerary for rain?",
  "Recommend budget street food joints.",
  "Suggest 3 offbeat hidden gems near my spot.",
  "What is the best departure time to bypass crowds?",
  "Provide safety guidelines for solo travelers."
];

export default function ChatBot({ currentTrip }: ChatBotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: currentTrip 
        ? `Hello! I'm your dedicated RoamAI Guide. I see you're currently viewing a trip from ${currentTrip.preferences.startingLocation} to ${currentTrip.preferences.destination}.\n\nHow can I help you customize your day-by-day plan, recommend special eateries, or advise on travel pacing?`
        : "Hello! I'm your dedicated RoamAI Guide. I can help you design custom itineraries, suggest cheap local spots, or advise on travel gear.\n\nType in any question or click a suggestion chip below to start!"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const threadEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    // Add user message
    const userMsg: ChatMessage = { role: "user", text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setUserInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          currentTrip: currentTrip,
          chatHistory: messages.slice(-10) // Send up to last 10 messages for memory context
        })
      });

      if (!response.ok) {
        throw new Error("Chat server error");
      }

      const data = await response.json();
      setMessages(prev => [...prev, { role: "bot", text: data.text }]);
    } catch (error: any) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { 
        role: "bot", 
        text: "I experienced a brief offline flicker. But as a pro tip: check out local morning bazaars for cheap souvenirs and fresh ginger chai!" 
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  return (
    <div className="max-w-4xl mx-auto h-[600px] flex flex-col bg-white/85 dark:bg-[#0a0f1d]/60 backdrop-blur-md border border-slate-200/60 dark:border-white/10 rounded-3xl shadow-xl overflow-hidden transition-all duration-300">
      
      {/* Bot Chat Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-lg shadow-indigo-500/10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/10 rounded-xl text-white">
            <Sparkles className="w-5 h-5 text-amber-300 fill-amber-300" />
          </div>
          <div>
            <h2 className="font-display font-bold text-sm leading-tight">RoamAI Personal Guide</h2>
            <p className="text-[10px] text-indigo-100 font-sans mt-0.5">
              {currentTrip ? `Synced with your active ${currentTrip.preferences.destination} trip` : "Ready to plan or answer questions"}
            </p>
          </div>
        </div>
      </div>

      {/* Message Thread */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50 dark:bg-slate-950/20">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
          >
            {/* Avatar */}
            <div className={`p-2 rounded-xl shrink-0 ${
              m.role === "user" 
                ? "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500" 
                : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500"
            }`}>
              {m.role === "user" ? <User className="w-4 h-4" /> : <Compass className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div className={`max-w-lg p-3.5 rounded-2xl text-xs font-sans leading-relaxed whitespace-pre-wrap shadow-sm ${
              m.role === "user"
                ? "bg-indigo-500 text-white rounded-tr-none"
                : "bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-200/50 dark:border-white/5"
            }`}>
              {m.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-center space-x-2 text-slate-400 dark:text-slate-500 text-xs font-sans pl-12">
            <Sparkles className="w-4 h-4 animate-spin text-indigo-500" />
            <span>AI Guide is drafting a response...</span>
          </div>
        )}
        <div ref={threadEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="p-4 bg-slate-50/20 dark:bg-[#0a0f1d]/20 border-t border-slate-100 dark:border-white/5 flex overflow-x-auto gap-2 scrollbar-none shrink-0 print:hidden">
        {QUICK_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            disabled={loading}
            className="px-3.5 py-1.5 bg-white hover:bg-slate-50 dark:bg-[#0a0f1d]/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-sans font-semibold rounded-full border border-slate-200/60 dark:border-white/10 transition-colors whitespace-nowrap active:scale-95 shrink-0"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-4 bg-white/95 dark:bg-[#0a0f1d]/80 border-t border-slate-200 dark:border-white/10 flex gap-2 shrink-0 print:hidden">
        <input
          type="text"
          placeholder="Ask anything about budget, weather, transit, or custom adjustments..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          disabled={loading}
          className="flex-1 bg-slate-50 dark:bg-[#0a0f1d] text-slate-900 dark:text-white border border-slate-200/60 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs font-sans focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:bg-white"
        />
        <button
          type="submit"
          disabled={!userInput.trim() || loading}
          className="p-2.5 bg-indigo-500 text-white rounded-xl hover:bg-indigo-600 active:scale-95 transition-all shadow-md shrink-0 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
