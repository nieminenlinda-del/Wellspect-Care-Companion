import { describe, expect, it } from "vitest";
import { isGuideQuery, isStepQuery, isVideoQuery, productMatchesQuery } from "@/lib/product-search";

describe("isGuideQuery", () => {
  it("matches Finnish singular opas and plural oppaat", () => {
    expect(isGuideQuery("opas")).toBe(true);
    expect(isGuideQuery("oppaat")).toBe(true);
  });

  it("matches Finnish guide words regardless of case, spacing, and trailing punctuation", () => {
    expect(isGuideQuery("Opas")).toBe(true);
    expect(isGuideQuery("OPPAAT")).toBe(true);
    expect(isGuideQuery("  opas  ")).toBe(true);
    expect(isGuideQuery("oppaat.")).toBe(true);
    expect(isGuideQuery("opas oppaat")).toBe(true);
  });

  it("keeps the existing guide words", () => {
    expect(isGuideQuery("guide")).toBe(true);
    expect(isGuideQuery("guides")).toBe(true);
    expect(isGuideQuery("guider")).toBe(true);
    expect(isGuideQuery("guide guides")).toBe(true);
    expect(isGuideQuery("Guider")).toBe(true);
  });

  it("does not treat partial or unrelated words as a guide search", () => {
    expect(isGuideQuery("")).toBe(false);
    expect(isGuideQuery("   ")).toBe(false);
    expect(isGuideQuery("oppa")).toBe(false);
    expect(isGuideQuery("opastus")).toBe(false);
    expect(isGuideQuery("käyttöopas")).toBe(false);
    expect(isGuideQuery("opas lofric")).toBe(false);
    expect(isGuideQuery("guide origo")).toBe(false);
    expect(isGuideQuery("navina")).toBe(false);
  });
});

describe("isStepQuery", () => {
  it.each([
    "step",
    "step-b",
    "step-by",
    "step by step",
    "step-by-step",
    "STEP-BY-STEP",
    "  step-by-step.  ",
    "step-by-step guide",
    "Step-by-step guide",
  ])("matches English %j", (query) => {
    expect(isStepQuery(query)).toBe(true);
    expect(isVideoQuery(query)).toBe(false);
    expect(isGuideQuery(query)).toBe(false);
  });

  it.each([
    "steg",
    "steg-f",
    "steg-för",
    "steg för steg",
    "steg-för-steg",
    "steg-for-steg",
    "Steg-för-steg-guide",
  ])("matches Swedish %j", (query) => {
    expect(isStepQuery(query)).toBe(true);
    expect(isVideoQuery(query)).toBe(false);
  });

  it.each(["vaihe", "vaihe v", "vaihe vaiheelta", "Vaiheittain", "vaiheittaiset"])(
    "matches Finnish %j",
    (query) => {
      expect(isStepQuery(query)).toBe(true);
      expect(isVideoQuery(query)).toBe(false);
    },
  );

  it.each([
    "pika",
    "pikaopas",
    "pikaoppaat",
    "pikaohje",
    "pikaohjeet",
    "PIKAOPAS",
    "  pikaopas.  ",
    "pika opas",
  ])("matches Finnish quick-guide %j as a step guide, not a brochure", (query) => {
    expect(isStepQuery(query)).toBe(true);
    expect(isGuideQuery(query)).toBe(false);
    expect(isVideoQuery(query)).toBe(false);
  });

  it("keeps plain opas and oppaat on the downloadable brochures", () => {
    expect(isGuideQuery("opas")).toBe(true);
    expect(isStepQuery("opas")).toBe(false);
    expect(isGuideQuery("oppaat")).toBe(true);
    expect(isStepQuery("oppaat")).toBe(false);
    expect(isGuideQuery("käyttöopas")).toBe(false);
    expect(isStepQuery("käyttöopas")).toBe(false);
    expect(isStepQuery("pik")).toBe(false);
    expect(isStepQuery("pika lofric")).toBe(false);
  });

  it.each([
    "trin",
    "trin-f",
    "trin-for-trin",
    "trin for trin",
    "Trin-for-trin-guide",
    "trinvis",
    "trinvise",
  ])("matches Danish %j", (query) => {
    expect(isStepQuery(query)).toBe(true);
    expect(isVideoQuery(query)).toBe(false);
  });

  it.each([
    "trinn",
    "trinn-f",
    "trinn for trinn",
    "trinn-for-trinn",
    "trinnvis",
    "trinnvise",
    "Trinnvis guide",
  ])("matches Norwegian %j", (query) => {
    expect(isStepQuery(query)).toBe(true);
    expect(isVideoQuery(query)).toBe(false);
  });

  it("does not treat partial words, filler words, or mixed product queries as step guides", () => {
    expect(isStepQuery("")).toBe(false);
    expect(isStepQuery("   ")).toBe(false);
    expect(isStepQuery("ste")).toBe(false);
    expect(isStepQuery("by")).toBe(false);
    expect(isStepQuery("b")).toBe(false);
    expect(isStepQuery("for")).toBe(false);
    expect(isStepQuery("vaihei")).toBe(false);
    expect(isStepQuery("stepping")).toBe(false);
    expect(isStepQuery("step lofric")).toBe(false);
    expect(isStepQuery("guide")).toBe(false);
    expect(isStepQuery("opas")).toBe(false);
    expect(isStepQuery("video")).toBe(false);
  });
});

describe("isVideoQuery", () => {
  it.each(["video", "videos", "Video", "VIDEOS", "  videos.  "])("matches English %j", (query) => {
    expect(isVideoQuery(query)).toBe(true);
    expect(isStepQuery(query)).toBe(false);
    expect(isGuideQuery(query)).toBe(false);
  });

  it.each([
    "video",
    "videor",
    "film",
    "filmer",
    "filmen",
    "videoguide",
    "Steg-för-steg-videoguide",
  ])("matches Swedish %j", (query) => {
    expect(isVideoQuery(query)).toBe(true);
    expect(isStepQuery(query)).toBe(false);
  });

  it.each(["video", "videot", "opastusvideo", "Vaiheittaiset videot"])(
    "matches Finnish %j",
    (query) => {
      expect(isVideoQuery(query)).toBe(true);
      expect(isStepQuery(query)).toBe(false);
    },
  );

  it.each(["video", "videoer", "videoen", "film", "videoguide", "Trin-for-trin videoguide"])(
    "matches Danish %j",
    (query) => {
      expect(isVideoQuery(query)).toBe(true);
      expect(isStepQuery(query)).toBe(false);
    },
  );

  it.each(["video", "videoer", "videoen", "film", "filmer", "Trinnvis videoguide"])(
    "matches Norwegian %j",
    (query) => {
      expect(isVideoQuery(query)).toBe(true);
      expect(isStepQuery(query)).toBe(false);
    },
  );

  it("does not treat partial words or mixed product queries as videos", () => {
    expect(isVideoQuery("")).toBe(false);
    expect(isVideoQuery("vide")).toBe(false);
    expect(isVideoQuery("fil")).toBe(false);
    expect(isVideoQuery("films")).toBe(false);
    expect(isVideoQuery("video navina")).toBe(false);
    expect(isVideoQuery("opastus")).toBe(false);
    expect(isVideoQuery("step")).toBe(false);
    expect(isVideoQuery("guide")).toBe(false);
  });

  it("keeps an English step-by-step video label on videos", () => {
    expect(isVideoQuery("Step-by-step video guide")).toBe(true);
    expect(isStepQuery("Step-by-step video guide")).toBe(false);
    expect(isVideoQuery("step-by-step video")).toBe(true);
  });
});

describe("productMatchesQuery", () => {
  it("matches an empty query", () => {
    expect(productMatchesQuery("", "LoFric Origo", "IC – men")).toBe(true);
    expect(productMatchesQuery("   ", "Navina Classic", "Bowel management")).toBe(true);
  });

  it("matches a whole word or the start of a longer word", () => {
    expect(productMatchesQuery("orig", "LoFric Origo", "IC – men")).toBe(true);
    expect(productMatchesQuery("origo", "LoFric Origo Pro", "IC – men")).toBe(true);
    expect(productMatchesQuery("nav", "Navina Smart", "Bowel management")).toBe(true);
    expect(productMatchesQuery("hydro", "LoFric Hydro-Kit", "IC – women")).toBe(true);
    expect(productMatchesQuery("rakko", "LoFric Elle", "Toistokatetrointi\nrakko rakonhoito")).toBe(
      true,
    );
  });

  it("does not match a query buried inside an unrelated word", () => {
    expect(productMatchesQuery("fric", "LoFric Origo", "IC – men")).toBe(false);
    expect(productMatchesQuery("lo", "LoFric Origo", "IC – men")).toBe(false);
    expect(productMatchesQuery("rina", "Navina Classic", "Bowel management")).toBe(false);
  });

  it("matches Elle, Pro, Insert, and Sleeve only as whole words in the product name", () => {
    expect(productMatchesQuery("elle", "LoFric Elle", "IC – women")).toBe(true);
    expect(productMatchesQuery("elle", "LoFric Elle Pro", "IC – women")).toBe(true);
    expect(productMatchesQuery("elle", "LoFric Sense", "Try Elle in the purpose")).toBe(false);
    expect(productMatchesQuery("pro", "LoFric Origo Pro", "IC – men")).toBe(true);
    expect(productMatchesQuery("pro", "LoFric Primo", "IC – men")).toBe(false);
    expect(productMatchesQuery("pro", "LoFric Origo", "Pro appears only in the purpose")).toBe(
      false,
    );
    expect(productMatchesQuery("sleeve", "LoFric Origo Sleeve", "IC – men")).toBe(true);
    expect(productMatchesQuery("sleeve", "LoFric Origo", "sleeve accessory")).toBe(false);
    expect(productMatchesQuery("insert", "Navina Insert", "Bowel management")).toBe(true);
    expect(productMatchesQuery("insert", "Navina Classic", "Insert is only in the purpose")).toBe(
      false,
    );
  });
});
