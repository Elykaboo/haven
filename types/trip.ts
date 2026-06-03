export type TravelVibe =
  | "adventure"
  | "relaxation"
  | "culture"
  | "food"
  | "nightlife"
  | "family"
  | "romance";

export type BudgetRange = "budget" | "mid-range" | "luxury";

export interface TripPlan {
  destination: string;
  startDate: string;
  endDate: string;
  groupSize: number;
  budget: BudgetRange;
  vibes: TravelVibe[];
  notes?: string;
}

export interface Recommendation {
  id: string;
  category: "stay" | "activity" | "dining" | "transport";
  name: string;
  description: string;
  whyItFits: string;
  priceRange: string;
  rating?: number;
  tags: string[];
  saved: boolean;
}

export interface DayPlan {
  date: string;
  morning?: Recommendation;
  afternoon?: Recommendation;
  evening?: Recommendation;
  dining: Recommendation[];
  notes?: string;
}

export interface ItineraryPlan {
  trip: TripPlan;
  accommodation: Recommendation[];
  days: DayPlan[];
  generatedAt: string;
}
