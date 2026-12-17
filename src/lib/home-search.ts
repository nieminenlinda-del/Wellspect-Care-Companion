import {
  bladderFeature,
  bladderSearchTerms,
  bowelSearchTerms,
  categoryFeatures,
} from "@/data/category-features";
import { arabicVideos, arabicVideosStrings } from "@/data/arabic-videos";
import { getSearchGuides, type ResolvedBrochure } from "@/data/brochure-qr";
import { getBodyEducationVideos } from "@/data/body-education-videos";
import { getIcHomeVideos, type IcHomeVideo } from "@/data/ic-home-videos";
import {
  availableInstructionGuides,
  categoryLabels,
  hasImageGuide,
  isProductAvailable,
  localizedText,
  products,
  stepImage,
  type CategoryId,
  type Product,
} from "@/data/products";
import { uiStrings } from "@/data/ui-strings";
import type { LocaleCode } from "@/lib/locale";
import { isGuideQuery, isStepQuery, isVideoQuery } from "@/lib/product-search";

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

/**
 * True when the home page should list the illustrated step-by-step guides.
 * A blank query is the idle home and shows none. Downloadable brochures stay
 * on the guide words (guide, opas, guider).
 */
export function showsHomeStepCards(query: string, onHome: boolean): boolean {
  return onHome && query.trim() !== "" && isStepQuery(query);
}

export type HomeStepGuide = {
  id: string;
  product: Product;
  label: string;
  detail: string;
  image: string;
};

/**
 * Illustrated step-by-step guides for a home-page search.
 * One card per product that has the in-app step guide in this language.
 * The idle home and any screen other than that search return no cards.
 */
export function stepGuidesForHomeSearch(
  query: string,
  locale: LocaleCode,
  onHome: boolean,
): HomeStepGuide[] {
  if (!showsHomeStepCards(query, onHome)) return [];
  return products.flatMap((product) => {
    if (!isProductAvailable(product, locale) || !hasImageGuide(product)) return [];
    const guides = availableInstructionGuides(product, locale, {
      catheter: uiStrings[locale].guideCatheter,
      cone: uiStrings[locale].guideCone,
    });
    if (guides.length === 0) return [];
    const image =
      guides.flatMap((guide) => guide.steps.map((step) => stepImage(step))).find(Boolean) ??
      product.image;
    if (!image) return [];
    return [
      {
        id: product.id,
        product,
        label: product.name,
        detail: categoryLabels[product.category][locale],
        image,
      },
    ];
  });
}

/**
 * True when the home page should list every video.
 * A blank query is the idle home and shows none.
 */
export function showsHomeVideoCards(query: string, onHome: boolean): boolean {
  return onHome && query.trim() !== "" && isVideoQuery(query);
}

/**
 * Every film this language can play: IC introductions, body education,
 * Arabic narration, and each available product's instruction film.
 * A locale dub replaces that product's shared film. The idle home and any
 * screen other than that search return no cards.
 */
export function videoCardsForHomeSearch(
  query: string,
  locale: LocaleCode,
  onHome: boolean,
): IcHomeVideo[] {
  if (!showsHomeVideoCards(query, onHome)) return [];
  const education = (["women", "men"] as const).flatMap((category) =>
    getBodyEducationVideos(locale, category),
  );
  const arabic = arabicVideos.flatMap((video) => {
    if (!video.src) return [];
    const card: IcHomeVideo = {
      id: `arabic-${video.audience}`,
      title: arabicVideosStrings[locale].titles[video.audience],
      src: video.src,
      poster: video.poster ?? "",
      duration: "",
    };
    return [card];
  });
  const productFilms = products.flatMap((product) => productSearchVideos(product, locale));
  return [...getIcHomeVideos(locale), ...education, ...arabic, ...productFilms];
}

function productSearchVideos(product: Product, locale: LocaleCode): IcHomeVideo[] {
  if (!isProductAvailable(product, locale)) return [];
  const category = categoryLabels[product.category][locale];
  const dubbed = product.videoByLocale?.[locale];
  if (dubbed) {
    return [
      {
        id: `${product.id}-video`,
        title: product.videoTitle ?? `${product.name} · ${category}`,
        src: dubbed,
        poster: product.image ?? "",
        duration: "",
        captions: localeCaptions(product, locale, true),
      },
    ];
  }
  if (product.videos?.length) {
    return product.videos.flatMap((variant, index) => {
      if (!variant.url) return [];
      const label = localizedText(variant.label, locale).trim();
      return [
        {
          id: `${product.id}-video-${index}`,
          title: label ? `${product.name} · ${label}` : `${product.name} · ${category}`,
          src: variant.url,
          poster: product.image ?? "",
          duration: "",
          captions: localeCaptions(product, locale, false),
        },
      ];
    });
  }
  if (!product.videoUrl) return [];
  return [
    {
      id: `${product.id}-video`,
      title: product.videoTitle ?? `${product.name} · ${category}`,
      src: product.videoUrl,
      poster: product.image ?? "",
      duration: "",
      captions: localeCaptions(product, locale, false),
    },
  ];
}

/** A dubbed film does not inherit caption tracks from another language. */
function localeCaptions(
  product: Product,
  locale: LocaleCode,
  dubbed: boolean,
): IcHomeVideo["captions"] {
  const captions = product.captions;
  if (!captions) return undefined;
  if (!dubbed) return captions;
  const own = captions[locale];
  return own ? { [locale]: own } : undefined;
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
