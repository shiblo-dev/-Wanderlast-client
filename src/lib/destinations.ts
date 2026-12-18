// Shared backend access for destinations.
// Verified live: GET /destination (singular) returns a plain array.
// The backend has no single-item endpoint, so details are found in the list.
const API_URL = "http://localhost:5000/destination";

export type Destination = {
  id: string;
  destinationName: string;
  country: string;
  category: string;
  price: number;
  duration: string;
  departureDate: string;
  imageUrl: string;
  description: string;
  rating?: number;
  reviews?: number;
  highlights?: string[];
};

type RawDestination = Record<string, unknown>;

function stringField(raw: RawDestination, ...keys: string[]): string {
  for (const key of keys) {
    const value = raw[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }
  return "";
}

function numberField(raw: RawDestination, key: string): number | undefined {
  const value = Number(raw[key]);
  return raw[key] !== undefined && Number.isFinite(value) ? value : undefined;
}

function toDestination(raw: RawDestination, index: number): Destination | null {
  const destinationName = stringField(raw, "destinationName", "title", "name");
  if (!destinationName) return null;

  const highlights = Array.isArray(raw.highlights)
    ? raw.highlights.filter(
        (item): item is string =>
          typeof item === "string" && item.trim() !== "",
      )
    : undefined;

  return {
    id: stringField(raw, "_id", "id") || `destination-${index}`,
    destinationName,
    country: stringField(raw, "country", "location"),
    category: stringField(raw, "category") || "Uncategorized",
    price: Number(raw.price) || 0,
    duration: stringField(raw, "duration"),
    departureDate: stringField(raw, "departureDate"),
    imageUrl: stringField(raw, "imageUrl", "image"),
    description: stringField(raw, "description"),
    ...(numberField(raw, "rating") !== undefined
      ? { rating: numberField(raw, "rating") }
      : {}),
    ...(numberField(raw, "reviews") !== undefined
      ? { reviews: numberField(raw, "reviews") }
      : {}),
    ...(highlights && highlights.length > 0 ? { highlights } : {}),
  };
}

export async function getDestinations(): Promise<{
  destinations: Destination[];
  error: string | null;
}> {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) {
      return {
        destinations: [],
        error: `Backend responded with status ${res.status}.`,
      };
    }

    const json: unknown = await res.json();
    const rawList = Array.isArray(json)
      ? json
      : ((json as RawDestination)?.data ??
        (json as RawDestination)?.destinations);

    if (!Array.isArray(rawList)) {
      return {
        destinations: [],
        error: "Unexpected response format from the backend.",
      };
    }

    const destinations = rawList
      .map((item, index) =>
        toDestination((item ?? {}) as RawDestination, index),
      )
      .filter((d): d is Destination => d !== null);

    return { destinations, error: null };
  } catch {
    return {
      destinations: [],
      error: "Could not connect to the backend server.",
    };
  }
}

export async function getDestinationById(id: string): Promise<{
  destination: Destination | null;
  error: string | null;
}> {
  const { destinations, error } = await getDestinations();
  if (error) return { destination: null, error };
  return {
    destination: destinations.find((d) => d.id === id) ?? null,
    error: null,
  };
}
