import type { TripPlan } from "@/types/trip";
import { formatDateRange, getTripDuration, formatBudget } from "@/lib/utils";

interface ItinerarySummaryProps {
  trip: TripPlan;
}

export default function ItinerarySummary({ trip }: ItinerarySummaryProps) {
  const nights = getTripDuration(trip.startDate, trip.endDate);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6">
      <h1 className="text-2xl font-bold text-stone-900">{trip.destination}</h1>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-500">
        <span>{formatDateRange(trip.startDate, trip.endDate)}</span>
        <span>·</span>
        <span>
          {nights} {nights === 1 ? "night" : "nights"}
        </span>
        <span>·</span>
        <span>
          {trip.groupSize} {trip.groupSize === 1 ? "person" : "people"}
        </span>
        <span>·</span>
        <span>{formatBudget(trip.budget)}</span>
      </div>
      {trip.vibes.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {trip.vibes.map((vibe) => (
            <span
              key={vibe}
              className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium capitalize text-teal-700"
            >
              {vibe}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
