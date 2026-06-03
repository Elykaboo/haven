import type { DayPlan, Recommendation } from "@/types/trip";
import { formatDayLabel } from "@/lib/utils";

interface DayCardProps {
  day: DayPlan;
  dayNumber: number;
  savedIds: string[];
}

function SlotRow({
  label,
  recommendation,
  saved,
}: {
  label: string;
  recommendation: Recommendation;
  saved: boolean;
}) {
  return (
    <div
      className={[
        "flex gap-4 rounded-xl p-3 transition-opacity",
        saved ? "bg-teal-50" : "bg-stone-50 opacity-60",
      ].join(" ")}
    >
      <div className="w-20 flex-shrink-0">
        <span className="text-xs font-semibold uppercase tracking-wide text-stone-400">
          {label}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-stone-900">{recommendation.name}</p>
        <p className="mt-0.5 text-xs text-stone-500 leading-relaxed line-clamp-2">
          {recommendation.whyItFits}
        </p>
        <p className="mt-1 text-xs font-medium text-stone-600">{recommendation.priceRange}</p>
      </div>
      {saved && (
        <span className="flex-shrink-0 self-start rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-700">
          Saved
        </span>
      )}
    </div>
  );
}

export default function DayCard({ day, dayNumber, savedIds }: DayCardProps) {
  const slots = [
    { label: "Morning", rec: day.morning },
    { label: "Afternoon", rec: day.afternoon },
    { label: "Evening", rec: day.evening },
  ].filter((s): s is { label: string; rec: Recommendation } => s.rec !== undefined);

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
          Day {dayNumber}
        </p>
        <h2 className="text-base font-semibold text-stone-900">
          {formatDayLabel(day.date)}
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        {slots.map(({ label, rec }) => (
          <SlotRow
            key={rec.id}
            label={label}
            recommendation={rec}
            saved={savedIds.includes(rec.id)}
          />
        ))}

        {day.dining.length > 0 && (
          <div className="mt-1">
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-stone-400">
              Dining
            </p>
            <div className="flex flex-col gap-1.5">
              {day.dining.map((rec) => (
                <div
                  key={rec.id}
                  className={[
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-opacity",
                    savedIds.includes(rec.id) ? "bg-teal-50" : "bg-stone-50 opacity-60",
                  ].join(" ")}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-stone-900">{rec.name}</p>
                    <p className="text-xs text-stone-500">{rec.priceRange}</p>
                  </div>
                  {savedIds.includes(rec.id) && (
                    <span className="flex-shrink-0 rounded-full bg-teal-100 px-2 py-0.5 text-xs font-medium text-teal-700">
                      Saved
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {day.notes && (
          <p className="mt-2 text-xs text-stone-500 italic">{day.notes}</p>
        )}
      </div>
    </div>
  );
}
