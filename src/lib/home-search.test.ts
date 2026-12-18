import { describe, expect, it } from "vitest";
import { isProductAvailable, products } from "@/data/products";
import type { LocaleCode } from "@/lib/locale";
import {
  guideCardsForHomeSearch,
  homeProductPurpose,
  showsHomeGuideCards,
  showsHomeStepCards,
  showsHomeVideoCards,
  stepGuidesForHomeSearch,
  videoCardsForHomeSearch,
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
    expect(danish.find((guide) => guide.id === "origo-sleeve")).toMatchObject({
      label: "LoFric Origo Sleeve",
      detail: "Din trinvise vejledning Guide til Ren Intermitterende Kateterisering (RIK)",
      url: "https://wellspect.qrd.by/q4jcnz",
      image: "/images/qr/brochure/da/origo-sleeve.png",
      cover: "/images/qr/brochure/covers/da/origo-sleeve.png",
    });

    const norwegian = guideCardsForHomeSearch("guider", "no", true);
    expect(norwegian.find((guide) => guide.id === "origo-sleeve")).toMatchObject({
      label: "LoFric Origo Sleeve",
      detail: "Din step-by-step-guide til Ren Intermitterende Kateterisering (RIK)",
      url: "https://wellspect.qrd.by/ksefqj",
      image: "/images/qr/brochure/no/origo-sleeve.png",
      cover: "/images/qr/brochure/covers/no/origo-sleeve.png",
    });
    expect(guideCardsForHomeSearch("", "da", true)).toEqual([]);
    expect(guideCardsForHomeSearch("", "no", true)).toEqual([]);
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

const STEP_GUIDE_IDS = [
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
  "navina-mini",
  "navina-classic",
  "navina-smart",
  "navina-insert",
];

const SHARED_VIDEO_IDS = [
  "ic-women",
  "ic-men",
  "body-female-urinary",
  "body-female-bladder",
  "body-male-urinary",
  "body-male-bladder",
  "arabic-women",
  "arabic-men",
];

const PRODUCT_VIDEO_IDS = [
  "lofric-elle-pro-video",
  "lofric-elle-video",
  "lofric-sense-video",
  "lofric-primo-female-video",
  "lofric-hydro-kit-female-video",
  "lofric-classic-female-video",
  "lofric-origo-pro-video",
  "lofric-origo-sleeve-video",
  "lofric-origo-video",
  "lofric-primo-video",
  "lofric-hydro-kit-video",
  "lofric-classic-video",
  "navina-mini-video-0",
  "navina-mini-video-1",
  "navina-classic-video",
  "navina-smart-video",
  "navina-insert-video",
];

const ENGLISH_VIDEO_IDS = [...SHARED_VIDEO_IDS, ...PRODUCT_VIDEO_IDS];

const NORWEGIAN_VIDEO_IDS = [
  ...SHARED_VIDEO_IDS,
  ...PRODUCT_VIDEO_IDS.flatMap((id) => {
    if (id === "navina-smart-video" || id === "navina-mini-video-1") return [];
    if (id === "navina-mini-video-0") return ["navina-mini-video"];
    return [id];
  }),
];

describe("step-by-step guide search", () => {
  it.each([
    ["en", "step"],
    ["en", "step-b"],
    ["en", "step-by"],
    ["en", "step by step"],
    ["en", "step-by-step"],
    ["en", "STEP-BY-STEP"],
    ["en", "Step-by-step guide"],
    ["sv", "steg"],
    ["sv", "steg-för-steg"],
    ["sv", "steg för steg"],
    ["sv", "steg-for-steg"],
    ["sv", "Steg-för-steg-guide"],
    ["fi", "vaihe"],
    ["fi", "vaiheittain"],
    ["fi", "vaihe vaiheelta"],
    ["fi", "vaiheittaiset"],
    ["fi", "pika"],
    ["fi", "pikaopas"],
    ["fi", "pikaoppaat"],
    ["fi", "pikaohje"],
    ["fi", "pikaohjeet"],
    ["fi", "PIKAOPAS"],
    ["da", "trin"],
    ["da", "trin-for-trin"],
    ["da", "trin for trin"],
    ["da", "trinvise"],
    ["da", "trinvis"],
    ["da", "Trin-for-trin-guide"],
    ["no", "trinn"],
    ["no", "trinnvis"],
    ["no", "trinnvise"],
    ["no", "trinn for trinn"],
    ["no", "steg"],
    ["no", "step-by-step"],
    ["no", "Trinnvis guide"],
  ] as const)("searching %s for %j lists every step-by-step guide", (locale, query) => {
    expect(showsHomeStepCards(query, true)).toBe(true);
    expect(showsHomeGuideCards(query, true)).toBe(false);
    expect(showsHomeVideoCards(query, true)).toBe(false);
    const guides = stepGuidesForHomeSearch(query, locale, true);
    const expected =
      locale === "no" ? STEP_GUIDE_IDS.filter((id) => id !== "navina-smart") : STEP_GUIDE_IDS;
    expect(guides.map((guide) => guide.id)).toEqual(expected);
    expect(guides.every((guide) => guide.image.length > 0)).toBe(true);
    expect(matchingProductIds(query, locale)).toEqual([]);
  });

  it("uses the locale's product name and category on the card", () => {
    const english = stepGuidesForHomeSearch("step", "en", true);
    expect(english.find((guide) => guide.id === "lofric-elle")?.label).toBe("LoFric Elle");
    expect(english.find((guide) => guide.id === "lofric-elle")?.detail).toBe("IC – women");

    const finnish = stepGuidesForHomeSearch("vaihe", "fi", true);
    expect(finnish.find((guide) => guide.id === "lofric-elle")?.detail).toBe(
      "Toistokatetrointi – naiset",
    );
    expect(finnish.find((guide) => guide.id === "navina-classic")?.detail).toBe("Suolen hallinta");

    const quick = stepGuidesForHomeSearch("pikaopas", "fi", true);
    expect(quick.map((guide) => guide.id)).toEqual(finnish.map((guide) => guide.id));
    expect(quick.find((guide) => guide.id === "lofric-elle")?.detail).toBe(
      "Toistokatetrointi – naiset",
    );
    expect(showsHomeGuideCards("pikaopas", true)).toBe(false);
    expect(guideCardsForHomeSearch("pikaopas", "fi", true)).toEqual([]);
    expect(showsHomeGuideCards("opas", true)).toBe(true);
    expect(showsHomeStepCards("opas", true)).toBe(false);
    expect(showsHomeGuideCards("oppaat", true)).toBe(true);
    expect(showsHomeStepCards("oppaat", true)).toBe(false);
    expect(guideCardsForHomeSearch("opas", "fi", true).map((guide) => guide.id)).toEqual(
      FINNISH_GUIDE_IDS,
    );
    expect(stepGuidesForHomeSearch("opas", "fi", true)).toEqual([]);
    expect(stepGuidesForHomeSearch("oppaat", "fi", true)).toEqual([]);
    for (const market of ["en", "sv", "fi", "da", "no"] as const) {
      expect(matchingProductIds("pika", market)).toEqual([]);
      expect(matchingProductIds("pikaopas", market)).toEqual([]);
      expect(matchingProductIds("pikaoppaat", market)).toEqual([]);
      expect(matchingProductIds("pikaohje", market)).toEqual([]);
      expect(matchingProductIds("pikaohjeet", market)).toEqual([]);
    }

    const swedish = stepGuidesForHomeSearch("steg-för-steg", "sv", true);
    expect(swedish.find((guide) => guide.id === "lofric-elle")?.detail).toBe("RIK – kvinnor");
    expect(swedish.map((guide) => guide.id)).toEqual(
      stepGuidesForHomeSearch("step", "sv", true).map((guide) => guide.id),
    );
  });

  it("stays off the idle home and off other screens", () => {
    expect(showsHomeStepCards("", true)).toBe(false);
    expect(showsHomeStepCards("   ", true)).toBe(false);
    expect(stepGuidesForHomeSearch("", "en", true)).toEqual([]);
    expect(stepGuidesForHomeSearch("step", "en", false)).toEqual([]);
    expect(stepGuidesForHomeSearch("vaihe", "fi", false)).toEqual([]);
    expect(stepGuidesForHomeSearch("steg", "sv", false)).toEqual([]);
    expect(stepGuidesForHomeSearch("step lofric", "en", true)).toEqual([]);
  });
});

describe("video search", () => {
  it.each([
    ["en", "video"],
    ["en", "videos"],
    ["en", "Videos"],
    ["sv", "video"],
    ["sv", "videor"],
    ["sv", "film"],
    ["sv", "filmer"],
    ["sv", "filmen"],
    ["sv", "videoguide"],
    ["fi", "video"],
    ["fi", "videot"],
    ["fi", "opastusvideo"],
    ["da", "video"],
    ["da", "videoer"],
    ["da", "videoen"],
    ["da", "film"],
    ["no", "video"],
    ["no", "videoer"],
    ["no", "videoen"],
    ["no", "film"],
    ["no", "filmer"],
  ] as const)("searching %s for %j lists every video", (locale, query) => {
    expect(showsHomeVideoCards(query, true)).toBe(true);
    expect(showsHomeStepCards(query, true)).toBe(false);
    expect(showsHomeGuideCards(query, true)).toBe(false);
    const videos = videoCardsForHomeSearch(query, locale, true);
    const expected = locale === "no" ? NORWEGIAN_VIDEO_IDS : ENGLISH_VIDEO_IDS;
    expect(videos.map((video) => video.id)).toEqual(expected);
    expect(
      videos.every(
        (video) => video.src.length > 0 && video.title.length > 0 && video.poster.length > 0,
      ),
    ).toBe(true);
    expect(matchingProductIds(query, locale)).toEqual([]);
  });

  it("uses each language's own video titles", () => {
    const english = videoCardsForHomeSearch("videos", "en", true);
    expect(english.find((video) => video.id === "ic-women")?.title).toBe(
      "Introduction to IC for women video",
    );
    expect(english.find((video) => video.id === "arabic-women")?.title).toBe(
      "IC for women video in Arabic",
    );
    expect(english.find((video) => video.id === "lofric-elle-video")?.title).toBe(
      "LoFric Elle · IC – women",
    );
    expect(english.find((video) => video.id === "navina-mini-video-0")?.title).toBe(
      "Navina Mini · With extension tube",
    );
    expect(english.map((video) => video.id)).toEqual(
      videoCardsForHomeSearch("video", "en", true).map((video) => video.id),
    );

    const finnish = videoCardsForHomeSearch("videot", "fi", true);
    expect(finnish.find((video) => video.id === "ic-women")?.title).toBe(
      "Johdanto toistokatetrointiin naisille – video",
    );
    expect(finnish.find((video) => video.id === "arabic-women")?.title).toBe(
      "Toistokatetrointivideo naisille arabiaksi",
    );
    expect(finnish.find((video) => video.id === "lofric-elle-video")?.title).toBe(
      "LoFric Elle · Toistokatetrointi – naiset",
    );

    const swedish = videoCardsForHomeSearch("filmer", "sv", true);
    expect(swedish.find((video) => video.id === "ic-women")?.title).toBe(
      "Introduktion till RIK för kvinnor – film",
    );
    expect(swedish.find((video) => video.id === "arabic-women")?.title).toBe(
      "RIK-film för kvinnor på arabiska",
    );
    expect(swedish.find((video) => video.id === "body-female-urinary")?.title).toBe(
      "Hur kvinnans urinvägar fungerar – film",
    );

    const danish = videoCardsForHomeSearch("videoen", "da", true);
    expect(danish.find((video) => video.id === "ic-women")?.title).toBe(
      "Introduktion til RIK for kvinder – video",
    );

    const norwegian = videoCardsForHomeSearch("filmer", "no", true);
    expect(norwegian.find((video) => video.id === "ic-women")?.title).toBe(
      "Introduksjon til RIK for kvinner – video",
    );
    expect(norwegian.find((video) => video.id === "navina-mini-video")?.title).toBe(
      "Navina Mini · Tarmomsorg",
    );
    expect(norwegian.some((video) => video.id === "navina-smart-video")).toBe(false);
  });

  it("stays off the idle home and off other screens", () => {
    expect(showsHomeVideoCards("", true)).toBe(false);
    expect(showsHomeVideoCards("   ", true)).toBe(false);
    expect(videoCardsForHomeSearch("", "en", true)).toEqual([]);
    expect(videoCardsForHomeSearch("video", "en", false)).toEqual([]);
    expect(videoCardsForHomeSearch("videot", "fi", false)).toEqual([]);
    expect(videoCardsForHomeSearch("filmer", "sv", false)).toEqual([]);
    expect(videoCardsForHomeSearch("video navina", "en", true)).toEqual([]);
    expect(guideCardsForHomeSearch("video", "en", true)).toEqual([]);
    expect(stepGuidesForHomeSearch("videos", "fi", true)).toEqual([]);
  });
});
