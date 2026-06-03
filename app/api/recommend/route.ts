import { NextRequest, NextResponse } from "next/server";
import { getRecommendations } from "@/lib/ai";
import type { TripPlan } from "@/types/trip";

export async function POST(req: NextRequest) {
  const trip = (await req.json()) as TripPlan;

  if (!trip.destination || !trip.startDate || !trip.endDate) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const itinerary = await getRecommendations(trip);
    return NextResponse.json(itinerary);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to generate recommendations";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
