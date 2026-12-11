import { describe, expect, it } from "vitest";
import { isProductAvailable, products } from "@/data/products";
import type { LocaleCode } from "@/lib/locale";
import {
  guideCardsForHomeSearch,
  homeProductPurpose,
  showsHomeGuideCards,
} from "@/lib/home-search";
import { productMatchesQuery } from "@/lib/product-search";

const FINNISH_GUIDE_IDS = [
  "cic-women",
  "cic-men",
  "elle",
  "elle-pro",
  "origo-pro",
  "origo-sleeve",
  "tai",
];

function matchingProductIds(query: string, locale: LocaleCode): string[] {
  return products
    .filter((product) => isProductAvailable(product, locale))
    .filter((product) =>
      productMatchesQuery(query, product.name, homeProductPurpose(product.category, locale)),
    )
    .map((product) => product.id);
}

describe("Finnish guide search", () => {
  it.each(["opas", "oppaat", "Opas", "OPPAAT", "  opas  "])(
    "searching for %j lists the Finnish guides",
    (query) => {
      expect(showsHomeGuideCards(query, true)).toBe(true);
      const guides = guideCardsForHomeSearch(query, "fi", true);
      expect(guides.map((guide) => guide.id)).toEqual(FINNISH_GUIDE_IDS);

      const cicWomen = guides.find((guide) => guide.id === "cic-women");
      const elle = guides.find((guide) => guide.id === "elle");
      const tai = guides.find((guide) => guide.id === "tai");
      expect(cicWomen?.label).toBe("Toistokatetrointi – naiset");
      expect(cicWomen?.detail).toBe("TOISTOKATETROINTIOPAS");
      expect(elle?.label).toBe("LoFric Elle");
      expect(elle?.detail).toBe("Käyttöoppaasi toistokatetrointiin");
      expect(tai?.label).toBe("TAI-opas");
      expect(tai?.detail).toBe("Elämä Navina suolihuuhtelun kanssa");
    },
  );

  it("returns the same Finnish guides for opas and oppaat", () => {
    const singular = guideCardsForHomeSearch("opas", "fi", true);
    const plural = guideCardsForHomeSearch("oppaat", "fi", true);
    expect(singular.map((guide) => guide.id)).toEqual(plural.map((guide) => guide.id));
    expect(singular.map((guide) => guide.label)).toEqual(plural.map((guide) => guide.label));
    expect(singular.map((guide) => guide.detail)).toEqual(plural.map((guide) => guide.detail));
  });
});

describe("idle home page", () => {
  it("shows no guide cards when the search is empty", () => {
    expect(showsHomeGuideCards("", true)).toBe(false);
    expect(showsHomeGuideCards("   ", true)).toBe(false);
    expect(showsHomeGuideCards("\n", true)).toBe(false);
    expect(guideCardsForHomeSearch("", "fi", true)).toEqual([]);
    expect(guideCardsForHomeSearch("   ", "fi", true)).toEqual([]);
    expect(guideCardsForHomeSearch("opas", "fi", false)).toEqual([]);
    expect(guideCardsForHomeSearch("oppaat", "en", false)).toEqual([]);
  });
});

describe("existing search behavior", () => {
  it("still opens English and Swedish guides for guide, guides, and guider", () => {
    const english = guideCardsForHomeSearch("guides", "en", true);
    expect(english.map((guide) => guide.id)).toEqual(FINNISH_GUIDE_IDS);
    expect(english.find((guide) => guide.id === "cic-women")?.label).toBe(
      "Starting Intermittent Catheterization for Women",
    );
    expect(english.find((guide) => guide.id === "elle")?.detail).toBe(
      "Your Step-by-Step Guide to Intermittent Catheterization (IC)",
    );
    expect(guideCardsForHomeSearch("guide", "en", true).map((guide) => guide.id)).toEqual(
      english.map((guide) => guide.id),
    );

    const swedish = guideCardsForHomeSearch("guider", "sv", true);
    expect(swedish.find((guide) => guide.id === "elle")?.detail).toBe(
      "Din guide steg för steg till Ren Intermittent Kateterisering (RIK)",
    );
    expect(guideCardsForHomeSearch("guide", "sv", true).map((guide) => guide.id)).toEqual(
      swedish.map((guide) => guide.id),
    );

    const danish = guideCardsForHomeSearch("guider", "da", true);
    expect(danish.find((guide) => guide.id === "tai")?.detail).toBe(
      "At leve med Navina Tarmirrigation",
    );
  });

  it("keeps product queries on product search", () => {
    expect(showsHomeGuideCards("lofric", true)).toBe(false);
    expect(showsHomeGuideCards("navina", true)).toBe(false);
    expect(showsHomeGuideCards("rakko", true)).toBe(false);
    expect(showsHomeGuideCards("opas lofric", true)).toBe(false);
    expect(guideCardsForHomeSearch("lofric", "fi", true)).toEqual([]);
    expect(guideCardsForHomeSearch("orig", "fi", true)).toEqual([]);
  });

  it("still matches the same products from the home search fields", () => {
    expect(matchingProductIds("orig", "fi")).toEqual([
      "lofric-origo-pro",
      "lofric-origo-sleeve",
      "lofric-origo",
    ]);
    expect(matchingProductIds("nav", "fi")).toEqual([
      "navina-mini",
      "navina-classic",
      "navina-smart",
      "navina-insert",
    ]);
    expect(matchingProductIds("nav", "no")).toEqual([
      "navina-mini",
      "navina-classic",
      "navina-insert",
    ]);
    expect(matchingProductIds("hydro", "en")).toEqual([
      "lofric-hydro-kit-female",
      "lofric-hydro-kit",
    ]);
    expect(matchingProductIds("pro", "en")).toEqual(["lofric-elle-pro", "lofric-origo-pro"]);
    expect(matchingProductIds("elle", "en")).toEqual(["lofric-elle-pro", "lofric-elle"]);
    expect(matchingProductIds("sleeve", "sv")).toEqual(["lofric-origo-sleeve"]);
    expect(matchingProductIds("insert", "fi")).toEqual(["navina-insert"]);
    expect(matchingProductIds("fric", "fi")).toEqual([]);
    expect(matchingProductIds("rakko", "fi")).toEqual([
      "lofric-elle-pro",
      "lofric-elle",
      "lofric-sense",
      "lofric-primo-female",
      "lofric-hydro-kit-female",
      "lofric-classic-female",
      "lofric-origo-pro",
      "lofric-origo-sleeve",
      "lofric-origo",
      "lofric-primo",
      "lofric-hydro-kit",
      "lofric-classic",
    ]);
    expect(matchingProductIds("suoli", "fi")).toEqual([
      "navina-mini",
      "navina-classic",
      "navina-smart",
      "navina-insert",
    ]);
  });

  it("keeps Finnish bladder and bowel words on the visible purpose text", () => {
    expect(homeProductPurpose("women", "fi")).toContain("Toistokatetrointi – naiset");
    expect(homeProductPurpose("women", "fi")).toContain("rakko");
    expect(homeProductPurpose("women", "fi")).toContain("rakonhoito");
    expect(homeProductPurpose("men", "fi")).toContain("LoFric virtsarakon hallinta");
    expect(homeProductPurpose("men", "fi")).toContain("rakko");
    expect(homeProductPurpose("men", "fi")).toContain("rakonhoito");
    expect(homeProductPurpose("bowel", "fi")).toContain("Suolen hallinta");
    expect(homeProductPurpose("bowel", "fi")).toContain("suoli");
    expect(homeProductPurpose("bowel", "en")).toContain("Bowel management");
    expect(homeProductPurpose("women", "en")).toContain("bladder");
  });
});
