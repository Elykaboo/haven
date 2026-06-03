"use client";

import { useState, useEffect } from "react";
import { useTripContext } from "@/context/TripContext";
import type { ItineraryPlan } from "@/types/trip";

export function useRecommendations() {
  const { tripPlan, itinerary, setItinerary } = useTripContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tripPlan || itinerary) return;

    setLoading(true);
    setError(null);

    fetch("/api/recommend", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tripPlan),
    })
      .then((r) => {
        if (!r.ok) throw new Error("Failed to get recommendations");
        return r.json() as Promise<ItineraryPlan>;
      })
      .then((data) => setItinerary(data))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [tripPlan, itinerary, setItinerary]);

  return { loading, error };
}
