import "server-only";
import { FALLBACK_REVIEWS, type Review } from "@/components/site/data";

export type ReviewFeed = { reviews: Review[]; rating?: number; total?: number; live: boolean };

/**
 * Google reviews, fetched on the server with the Places API (New) and cached
 * for 1 hour, so new reviews show up on their own. Needs two env vars:
 *   GOOGLE_PLACES_API_KEY  and  GOOGLE_PLACE_ID
 * Without them (or if Google errors) the fallback list in data.ts is used.
 * Note: Google returns at most 5 reviews per place.
 */
export async function getReviews(): Promise<ReviewFeed> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return { reviews: FALLBACK_REVIEWS, live: false };

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
      next: { revalidate: 60 * 60 },
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const d = await res.json();
    const reviews: Review[] = (d.reviews ?? [])
      .filter((r: any) => r.text?.text) // eslint-disable-line @typescript-eslint/no-explicit-any
      .map((r: any) => ({ // eslint-disable-line @typescript-eslint/no-explicit-any
        quote: r.text.text as string,
        who: (r.authorAttribution?.displayName as string) ?? "Google user",
        rating: (r.rating as number) ?? 5,
        when: r.relativePublishTimeDescription as string | undefined,
      }));
    if (!reviews.length) throw new Error("no reviews");
    return { reviews, rating: d.rating, total: d.userRatingCount, live: true };
  } catch {
    return { reviews: FALLBACK_REVIEWS, live: false };
  }
}
