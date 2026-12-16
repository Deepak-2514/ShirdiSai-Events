import "server-only";
import { FALLBACK_REVIEWS, type Review } from "@/components/site/data";

// Layout-only slides so the slider can be previewed with several reviews. They are
// never shown on the production site, only while running `npm run dev`.
const SAMPLES: Review[] = [
  { quote: "Sample slide for layout only. Replace with a real Google review once more come in.", who: "Sample reviewer 2", rating: 5 },
  { quote: "Sample slide for layout only. Real reviews appear here on their own after you connect the Google key.", who: "Sample reviewer 3", rating: 5 },
  { quote: "Sample slide for layout only. This one disappears on the live website.", who: "Sample reviewer 4", rating: 5 },
];
const fallback = (): Review[] => (process.env.NODE_ENV === "production" ? FALLBACK_REVIEWS : [...FALLBACK_REVIEWS, ...SAMPLES]);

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
  if (!key || !id) return { reviews: fallback(), live: false };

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
    return { reviews: fallback(), live: false };
  }
}
