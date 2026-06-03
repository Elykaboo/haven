"use client";

import { useTripContext } from "@/context/TripContext";

export function useTripPlan() {
  const { tripPlan, setTripPlan } = useTripContext();
  return { tripPlan, setTripPlan };
}
