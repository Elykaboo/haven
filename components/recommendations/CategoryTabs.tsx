"use client";

type Category = "stay" | "activity" | "dining" | "transport";

const TABS: { value: Category; label: string }[] = [
  { value: "stay", label: "Stay" },
  { value: "activity", label: "Activities" },
  { value: "dining", label: "Dining" },
  { value: "transport", label: "Transport" },
];

interface CategoryTabsProps {
  active: Category;
  onChange: (category: Category) => void;
  counts?: Partial<Record<Category, number>>;
}

export default function CategoryTabs({ active, onChange, counts }: CategoryTabsProps) {
  return (
    <div className="flex gap-1 rounded-2xl bg-stone-100 p-1">
      {TABS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => onChange(value)}
          className={[
            "flex-1 rounded-xl py-2 text-sm font-medium transition-colors",
            active === value
              ? "bg-white text-stone-900 shadow-sm"
              : "text-stone-500 hover:text-stone-700",
          ].join(" ")}
        >
          {label}
          {counts?.[value] !== undefined && (
            <span
              className={`ml-1.5 text-xs ${active === value ? "text-teal-600" : "text-stone-400"}`}
            >
              {counts[value]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
