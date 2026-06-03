import type { TripPlan, ItineraryPlan, Recommendation, DayPlan } from "@/types/trip";
import { buildRecommendationPrompt } from "@/lib/prompts";
import { generateId, extractJSON } from "@/lib/utils";

export async function getRecommendations(trip: TripPlan): Promise<ItineraryPlan> {
  const provider = process.env.AI_PROVIDER ?? "gemini";
  if (provider === "claude") return getRecommendationsFromClaude(trip);
  return getRecommendationsFromGemini(trip);
}

async function getRecommendationsFromGemini(trip: TripPlan): Promise<ItineraryPlan> {
  const { GoogleGenerativeAI } = await import("@google/generative-ai");
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const result = await model.generateContent(buildRecommendationPrompt(trip));
  const text = result.response.text();
  return parseAIResponse(trip, text);
}

async function getRecommendationsFromClaude(trip: TripPlan): Promise<ItineraryPlan> {
  const Anthropic = (await import("@anthropic-ai/sdk")).default;
  const client = new Anthropic();

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    system: [
      {
        type: "text",
        text: "You are Haven — an expert AI travel planner. Respond ONLY with valid JSON. No markdown, no explanation.",
        cache_control: { type: "ephemeral" },
      },
    ] as Parameters<typeof client.messages.create>[0]["system"],
    messages: [{ role: "user", content: buildRecommendationPrompt(trip) }],
  });

  const block = message.content[0];
  const text = block.type === "text" ? block.text : "";
  return parseAIResponse(trip, text);
}

function mapRecommendation(
  raw: Record<string, unknown>,
  category: Recommendation["category"]
): Recommendation {
  return {
    id: generateId(),
    category,
    name: String(raw.name ?? ""),
    description: String(raw.description ?? ""),
    whyItFits: String(raw.whyItFits ?? ""),
    priceRange: String(raw.priceRange ?? ""),
    rating: typeof raw.rating === "number" ? raw.rating : undefined,
    tags: Array.isArray(raw.tags) ? (raw.tags as string[]) : [],
    saved: false,
  };
}

function parseAIResponse(trip: TripPlan, text: string): ItineraryPlan {
  const raw = JSON.parse(extractJSON(text)) as {
    accommodation?: Record<string, unknown>[];
    days?: Array<{
      date?: string;
      morning?: Record<string, unknown>;
      afternoon?: Record<string, unknown>;
      evening?: Record<string, unknown>;
      dining?: Record<string, unknown>[];
      notes?: string;
    }>;
  };

  const accommodation = (raw.accommodation ?? []).map((r) =>
    mapRecommendation(r, "stay")
  );

  const days: DayPlan[] = (raw.days ?? []).map((day, i) => {
    const date =
      day.date ??
      new Date(new Date(trip.startDate).getTime() + i * 86_400_000)
        .toISOString()
        .split("T")[0];

    return {
      date,
      morning: day.morning ? mapRecommendation(day.morning, "activity") : undefined,
      afternoon: day.afternoon ? mapRecommendation(day.afternoon, "activity") : undefined,
      evening: day.evening ? mapRecommendation(day.evening, "activity") : undefined,
      dining: (day.dining ?? []).map((r) => mapRecommendation(r, "dining")),
      notes: day.notes,
    };
  });

  return { trip, accommodation, days, generatedAt: new Date().toISOString() };
}
