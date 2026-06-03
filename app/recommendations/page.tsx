"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useTripContext } from "@/context/TripContext";
import { useRecommendations } from "@/hooks/useRecommendations";
import CategoryTabs from "@/components/recommendations/CategoryTabs";
import RecommendationCard from "@/components/recommendations/RecommendationCard";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";
import { formatDateRange, formatBudget } from "@/lib/utils";
import type { Recommendation } from "@/types/trip";

type Category = "stay" | "activity" | "dining" | "transport";

function flattenByCategory(itinerary: NonNullable<ReturnType<typeof useTripContext>["itinerary"]>) {
  const activities: Recommendation[] = [];
  const dining: Recommendation[] = [];

  for (const day of itinerary.days) {
    if (day.morning) activities.push(day.morning);
    if (day.afternoon) activities.push(day.afternoon);
    if (day.evening) activities.push(day.evening);
    dining.push(...day.dining);
  }

  return {
    stay: itinerary.accommodation,
    activity: activities,
    dining,
    transport: [] as Recommendation[],
  };
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 animate-pulse">
      <div className="h-4 w-2/3 rounded bg-stone-200" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-full rounded bg-stone-100" />
        <div className="h-3 w-5/6 rounded bg-stone-100" />
      </div>
      <div className="mt-4 h-16 rounded-xl bg-teal-50/50" />
    </div>
  );
}

export default function RecommendationsPage() {
  const router = useRouter();
  const { tripPlan, itinerary, savedIds, toggleSaved } = useTripContext();
  const { loading, error } = useRecommendations();
  const [activeTab, setActiveTab] = useState<Category>("stay");

  useEffect(() => {
    if (!tripPlan) router.replace("/");
  }, [tripPlan, router]);

  if (!tripPlan) return null;

  const categorized = itinerary ? flattenByCategory(itinerary) : null;
  const counts = categorized
    ? {
        stay: categorized.stay.length,
        activity: categorized.activity.length,
        dining: categorized.dining.length,
        transport: categorized.transport.length,
      }
    : undefined;

  const activeItems = categorized?.[activeTab] ?? [];

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-sm font-semibold text-teal-700 hover:text-teal-800">
            ← Haven
          </Link>
          <div className="text-right">
            <p className="text-sm font-semibold text-stone-900">{tripPlan.destination}</p>
            <p className="text-xs text-stone-500">
              {formatDateRange(tripPlan.startDate, tripPlan.endDate)} ·{" "}
              {tripPlan.groupSize === 1 ? "Solo" : `${tripPlan.groupSize} people`} ·{" "}
              {formatBudget(tripPlan.budget)}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-stone-900">Your Haven</h1>
          <p className="mt-1 text-sm text-stone-500">
            {loading
              ? "Haven is curating your perfect trip…"
              : itinerary
              ? "Save the picks you love, then build your itinerary."
              : error
              ? "Something went wrong generating your recommendations."
              : ""}
          </p>
        </div>

        <div className="mb-6">
          <CategoryTabs active={activeTab} onChange={setActiveTab} counts={counts} />
        </div>

        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(3)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="text-sm font-medium text-red-700">{error}</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => router.push("/")}
            >
              Start over
            </Button>
          </div>
        )}

        {!loading && !error && activeItems.length === 0 && itinerary && (
          <div className="py-16 text-center">
            <p className="text-stone-400">No recommendations in this category yet.</p>
          </div>
        )}

        {!loading && activeItems.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {activeItems.map((rec) => (
              <RecommendationCard
                key={rec.id}
                recommendation={rec}
                saved={savedIds.includes(rec.id)}
                onToggleSave={toggleSaved}
              />
            ))}
          </div>
        )}

        {itinerary && (
          <div className="mt-10 flex justify-center">
            <Button size="lg" onClick={() => router.push("/dashboard")}>
              Build my Haven →
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
