"use client";

import { createContext, useContext, useState } from "react";
import type { TripPlan, ItineraryPlan } from "@/types/trip";

interface TripContextValue {
  tripPlan: TripPlan | null;
  setTripPlan: (plan: TripPlan) => void;
  itinerary: ItineraryPlan | null;
  setItinerary: (plan: ItineraryPlan | null) => void;
  savedIds: string[];
  toggleSaved: (id: string) => void;
}

const TripContext = createContext<TripContextValue | null>(null);

export function TripProvider({ children }: { children: React.ReactNode }) {
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null);
  const [itinerary, setItinerary] = useState<ItineraryPlan | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>([]);

  function toggleSaved(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <TripContext.Provider
      value={{ tripPlan, setTripPlan, itinerary, setItinerary, savedIds, toggleSaved }}
    >
      {children}
    </TripContext.Provider>
  );
}

export function useTripContext() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTripContext must be used within TripProvider");
  return ctx;
}
