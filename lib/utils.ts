import type { BudgetRange } from "@/types/trip";

export function getTripDuration(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}

export function formatDateRange(startDate: string, endDate: string): string {
  const fmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return `${fmt.format(new Date(startDate))} – ${fmt.format(new Date(endDate))}`;
}

export function formatDayLabel(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatBudget(budget: BudgetRange): string {
  const map: Record<BudgetRange, string> = {
    budget: "Budget-Friendly",
    "mid-range": "Mid-Range",
    luxury: "Luxury",
  };
  return map[budget];
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9);
}

export function extractJSON(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
}
