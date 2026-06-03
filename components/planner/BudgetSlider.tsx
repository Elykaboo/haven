"use client";

import type { BudgetRange } from "@/types/trip";

const BUDGETS: { value: BudgetRange; label: string; desc: string }[] = [
  { value: "budget", label: "Budget", desc: "Affordable stays & eats" },
  { value: "mid-range", label: "Mid-Range", desc: "Comfort without splurging" },
  { value: "luxury", label: "Luxury", desc: "Premium all the way" },
];

interface BudgetSliderProps {
  value: BudgetRange;
  onChange: (budget: BudgetRange) => void;
  error?: string;
}

export default function BudgetSlider({ value, onChange, error }: BudgetSliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-stone-700">Budget</label>
      <div className="grid grid-cols-3 gap-2">
        {BUDGETS.map(({ value: v, label, desc }) => (
          <button
            key={v}
            type="button"
            onClick={() => onChange(v)}
            className={[
              "flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors",
              value === v
                ? "border-teal-600 bg-teal-50"
                : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50",
            ].join(" ")}
          >
            <span
              className={`text-sm font-semibold ${value === v ? "text-teal-800" : "text-stone-800"}`}
            >
              {label}
            </span>
            <span className="mt-0.5 text-xs text-stone-500">{desc}</span>
          </button>
        ))}
      </div>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}
