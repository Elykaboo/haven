"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import VibeSelector from "./VibeSelector";
import BudgetSlider from "./BudgetSlider";
import { useTripContext } from "@/context/TripContext";
import { getTripDuration } from "@/lib/utils";
import type { TripPlan, TravelVibe, BudgetRange } from "@/types/trip";

export default function TripForm() {
  const router = useRouter();
  const { setTripPlan, setItinerary } = useTripContext();

  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [groupSize, setGroupSize] = useState(2);
  const [budget, setBudget] = useState<BudgetRange>("mid-range");
  const [vibes, setVibes] = useState<TravelVibe[]>([]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const duration =
    startDate && endDate && new Date(endDate) > new Date(startDate)
      ? getTripDuration(startDate, endDate)
      : null;

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!destination.trim()) next.destination = "Where are you going?";
    if (!startDate) next.startDate = "Pick a start date";
    if (!endDate) next.endDate = "Pick an end date";
    if (startDate && endDate && new Date(endDate) <= new Date(startDate)) {
      next.endDate = "End date must be after start date";
    }
    if (vibes.length === 0) next.vibes = "Pick at least one vibe";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const plan: TripPlan = {
      destination: destination.trim(),
      startDate,
      endDate,
      groupSize,
      budget,
      vibes,
      notes: notes.trim() || undefined,
    };

    setItinerary(null);
    setTripPlan(plan);
    router.push("/recommendations");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Input
        label="Where are you going?"
        placeholder="Paris, Bali, Tokyo…"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        error={errors.destination}
        autoFocus
      />

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Input
            label="From"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            error={errors.startDate}
            min={new Date().toISOString().split("T")[0]}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Input
            label="To"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            error={errors.endDate}
            min={startDate || new Date().toISOString().split("T")[0]}
          />
        </div>
      </div>

      {duration !== null && (
        <p className="-mt-3 text-sm text-teal-700 font-medium">
          {duration} {duration === 1 ? "night" : "nights"}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="group-size" className="text-sm font-medium text-stone-700">
          Group size
        </label>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setGroupSize((n) => Math.max(1, n - 1))}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 text-lg font-medium transition-colors"
          >
            −
          </button>
          <span className="w-8 text-center text-base font-semibold text-stone-900">
            {groupSize}
          </span>
          <button
            type="button"
            onClick={() => setGroupSize((n) => Math.min(20, n + 1))}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 text-lg font-medium transition-colors"
          >
            +
          </button>
          <span className="text-sm text-stone-500">
            {groupSize === 1 ? "Solo traveler" : `${groupSize} people`}
          </span>
        </div>
      </div>

      <BudgetSlider value={budget} onChange={setBudget} />

      <VibeSelector value={vibes} onChange={setVibes} error={errors.vibes} />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="notes" className="text-sm font-medium text-stone-700">
          Special requests{" "}
          <span className="font-normal text-stone-400">— optional</span>
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Dietary needs, accessibility, specific interests…"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full resize-none rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
        />
      </div>

      <Button type="submit" size="lg" className="w-full mt-2">
        Plan my Haven
      </Button>
    </form>
  );
}
