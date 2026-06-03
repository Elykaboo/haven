"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTripContext } from "@/context/TripContext";
import ItinerarySummary from "@/components/dashboard/ItinerarySummary";
import DayCard from "@/components/dashboard/DayCard";

export default function DashboardPage() {
  const router = useRouter();
  const { tripPlan, itinerary, savedIds } = useTripContext();

  useEffect(() => {
    if (!tripPlan) router.replace("/");
    else if (!itinerary) router.replace("/recommendations");
  }, [tripPlan, itinerary, router]);

  if (!tripPlan || !itinerary) return null;

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <Link
            href="/recommendations"
            className="text-sm font-semibold text-teal-700 hover:text-teal-800"
          >
            ← Your Haven
          </Link>
          <p className="text-sm font-medium text-stone-500">Trip Dashboard</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        <div className="mb-6">
          <ItinerarySummary trip={tripPlan} />
        </div>

        {itinerary.accommodation.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
              Accommodation
            </h2>
            <div className="flex flex-col gap-3">
              {itinerary.accommodation
                .filter((a) => savedIds.includes(a.id))
                .map((acc) => (
                  <div
                    key={acc.id}
                    className="flex items-start gap-4 rounded-2xl border border-teal-200 bg-teal-50 p-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-stone-900">{acc.name}</p>
                      <p className="mt-0.5 text-xs text-stone-500 leading-relaxed line-clamp-2">
                        {acc.description}
                      </p>
                      <p className="mt-1 text-xs font-medium text-stone-600">{acc.priceRange}</p>
                    </div>
                    <span className="flex-shrink-0 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-700">
                      Saved
                    </span>
                  </div>
                ))}
              {itinerary.accommodation.filter((a) => savedIds.includes(a.id)).length === 0 && (
                <p className="rounded-2xl border border-dashed border-stone-300 py-6 text-center text-sm text-stone-400">
                  No stay saved yet —{" "}
                  <Link href="/recommendations" className="text-teal-600 underline">
                    go back and save one
                  </Link>
                </p>
              )}
            </div>
          </div>
        )}

        <div>
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-stone-400">
            Day by Day
          </h2>
          <div className="flex flex-col gap-4">
            {itinerary.days.map((day, i) => (
              <DayCard key={day.date} day={day} dayNumber={i + 1} savedIds={savedIds} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
