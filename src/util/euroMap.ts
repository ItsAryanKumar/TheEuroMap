// The Euro Map — shared helpers for honest, consistent listing pages.
// - weightedScore: Bayesian average (prior 4.0, weight 50 reviews), so a
//   5.0 from 1 review does NOT outrank a 4.9 from 13,100 reviews.
// - stars: filled stars = floor(rating); 4.7 shows 4 filled + 1 empty, never 5 filled.
// - reviewText: "1 Google review" / "N Google reviews" (never "1 reviews").
// - categoryLabel / cityName: proper display names, never raw slugs.
export function slugify(s: string): string {
  return (s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function weightedScore(rating: number | null | undefined, reviewCount: number | null | undefined): number {
  if (!rating) return 0;
  const n = reviewCount || 0;
  return (rating * n + 4.0 * 50) / (n + 50);
}

export function sortByTop<T extends { data?: any }>(listings: T[]): T[] {
  return [...listings].sort(
    (a: any, b: any) =>
      weightedScore(b.data?.rating, b.data?.review_count) - weightedScore(a.data?.rating, a.data?.review_count)
  );
}

export function stars(rating: number | null | undefined): string {
  if (!rating) return "";
  const full = Math.floor(rating);
  return "★".repeat(full) + "☆".repeat(5 - full);
}

export function reviewText(reviewCount: number | null | undefined): string {
  if (!reviewCount) return "";
  return reviewCount === 1 ? "1 Google review" : `${reviewCount} Google reviews`;
}

const CATEGORY_LABELS: Record<string, string> = {
  restaurants: "Restaurants",
  cafes: "Cafes",
  hotels: "Hotels",
  gyms: "Gyms",
  pubs: "Pubs",
  salons: "Salons",
  shopping: "Shopping",
  services: "Services",
};

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] || category.charAt(0).toUpperCase() + category.slice(1);
}

export function openStatusLabel(status: string | null | undefined): string {
  if (status === "OPEN") return "Open";
  if (status === "CLOSED") return "Closed";
  return "";
}
