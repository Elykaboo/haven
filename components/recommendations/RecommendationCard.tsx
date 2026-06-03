"use client";

import type { Recommendation } from "@/types/trip";

interface RecommendationCardProps {
  recommendation: Recommendation;
  saved: boolean;
  onToggleSave: (id: string) => void;
}

export default function RecommendationCard({
  recommendation,
  saved,
  onToggleSave,
}: RecommendationCardProps) {
  const { id, name, description, whyItFits, priceRange, rating, tags } = recommendation;

  return (
    <div className="flex flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-base font-semibold text-stone-900 leading-snug">{name}</h3>
        <button
          type="button"
          onClick={() => onToggleSave(id)}
          aria-label={saved ? "Unsave" : "Save"}
          className={[
            "mt-0.5 flex-shrink-0 rounded-lg border px-3 py-1 text-xs font-medium transition-colors",
            saved
              ? "border-teal-600 bg-teal-50 text-teal-800"
              : "border-stone-300 bg-white text-stone-600 hover:border-stone-400",
          ].join(" ")}
        >
          {saved ? "Saved" : "Save"}
        </button>
      </div>

      {rating !== undefined && (
        <p className="mt-1 text-xs text-amber-600 font-medium">
          {"★".repeat(Math.round(rating))} {rating.toFixed(1)}
        </p>
      )}

      <p className="mt-2 text-sm text-stone-600 leading-relaxed">{description}</p>

      <div className="mt-3 rounded-xl bg-teal-50 px-3.5 py-2.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-teal-700 mb-1">
          Why it fits your trip
        </p>
        <p className="text-sm text-teal-900 leading-relaxed">{whyItFits}</p>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-sm font-medium text-stone-800">{priceRange}</p>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1 justify-end">
            {tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs text-stone-600"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
