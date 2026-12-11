import { describe, expect, it } from "vitest";
import { isGuideQuery, productMatchesQuery } from "@/lib/product-search";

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
