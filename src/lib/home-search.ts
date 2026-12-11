import {
  bladderFeature,
  bladderSearchTerms,
  bowelSearchTerms,
  categoryFeatures,
} from "@/data/category-features";
import { getSearchGuides, type ResolvedBrochure } from "@/data/brochure-qr";
import { categoryLabels, type CategoryId } from "@/data/products";
import type { LocaleCode } from "@/lib/locale";
import { isGuideQuery } from "@/lib/product-search";

/**
 * True when the home page should list downloadable guide cards.
 * A blank query is the idle home and shows none.
 */
export function showsHomeGuideCards(query: string, onHome: boolean): boolean {
  return onHome && query.trim() !== "" && isGuideQuery(query);
}

/**
 * Guide cards for a home-page search.
 * The idle home and any screen other than that search return no cards.
 */
export function guideCardsForHomeSearch(
  query: string,
  locale: LocaleCode,
  onHome: boolean,
): ResolvedBrochure[] {
  if (!showsHomeGuideCards(query, onHome)) return [];
  return getSearchGuides(locale);
}

/** Intended-use text the home search can see: category badge plus section terms. */
export function homeProductPurpose(category: CategoryId, locale: LocaleCode): string {
  const badge = categoryLabels[category][locale];
  const section =
    category === "bowel"
      ? `${categoryFeatures.bowel.headline[locale]}\n${bowelSearchTerms[locale]}`
      : category === "women" || category === "men"
        ? `${bladderFeature.headline[locale]}\n${bladderSearchTerms[locale]}`
        : "";
  return `${badge}\n${section}`;
}
