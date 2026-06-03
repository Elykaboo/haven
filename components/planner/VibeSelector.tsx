"use client";

import type { TravelVibe } from "@/types/trip";

const VIBES: { value: TravelVibe; label: string }[] = [
  { value: "adventure", label: "Adventure" },
  { value: "relaxation", label: "Relaxation" },
  { value: "culture", label: "Culture" },
  { value: "food", label: "Food" },
  { value: "nightlife", label: "Nightlife" },
  { value: "family", label: "Family" },
  { value: "romance", label: "Romance" },
];

interface VibeSelectorProps {
  value: TravelVibe[];
  onChange: (vibes: TravelVibe[]) => void;
  error?: string;
}

export default function VibeSelector({ value, onChange, error }: VibeSelectorProps) {
  function toggle(vibe: TravelVibe) {
    onChange(
      value.includes(vibe) ? value.filter((v) => v !== vibe) : [...value, vibe]
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-stone-700">
        Travel vibe{" "}
        <span className="font-normal text-stone-400">— pick all that apply</span>
      </label>
      <div className="flex flex-wrap gap-2">
        {VIBES.map(({ value: v, label }) => (
          <button
            key={v}
            type="button"
            onClick={() => toggle(v)}
            className={[
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              value.includes(v)
                ? "border-teal-600 bg-teal-50 text-teal-800"
                : "border-stone-300 bg-white text-stone-700 hover:border-stone-400 hover:bg-stone-50",
            ].join(" ")}
          >
            {label}
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
