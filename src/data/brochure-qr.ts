import type { LocaleCode } from "@/lib/locale";
import { uiStrings } from "@/data/ui-strings";
import { guidePagesFor } from "@/data/guide-pages";

/**
 * Locale-specific brochure QR codes (wellspect.qrd.by short URLs).
 *
 * The PNG is the source of truth — the short URL is already encoded in the image.
 *
 * To add a market or a missing brochure later:
 * 1. Drop the PNG in `public/images/qr/brochure/<locale>/`
 * 2. Add the matching key under that locale below
 *
 * Omit a key when the asset does not exist yet. Callers hide the card, so a
 * missing QR does not show a broken image.
 */
export type BrochureId =
  "cic-women" | "cic-men" | "elle" | "elle-pro" | "origo-pro" | "origo-sleeve" | "tai";

export type BrochureQrCode = {
  /** Public path, e.g. `/images/qr/brochure/sv/cic-women.png`. */
  image: string;
  /** Destination encoded in the QR image (not shown as a text link). */
  url: string;
};

export type ResolvedBrochure = BrochureQrCode & {
  id: BrochureId;
  /** Primary label, already localized. Shown as text, or as the cover alt when a cover exists. */
  label: string;
  /** Secondary line, e.g. "Brochure / PDF guide". Omitted when it repeats `label`. */
  detail?: string;
  /** Optional guide-cover thumbnail. When set, the card shows this instead of the text title. */
  cover?: string;
};

const brochureCatalog: Partial<Record<LocaleCode, Partial<Record<BrochureId, BrochureQrCode>>>> = {
  sv: {
    "cic-women": {
      image: "/images/qr/brochure/sv/cic-women.png",
      url: "https://wellspect.qrd.by/k81l75",
    },
    "cic-men": {
      image: "/images/qr/brochure/sv/cic-men.png",
      url: "https://wellspect.qrd.by/dtj8kg",
    },
    elle: {
      image: "/images/qr/brochure/sv/elle.png",
      url: "https://wellspect.qrd.by/jpws37",
    },
    "elle-pro": {
      image: "/images/qr/brochure/sv/elle-pro.png",
      url: "https://wellspect.qrd.by/ow9i0f",
    },
    "origo-pro": {
      image: "/images/qr/brochure/sv/origo-pro.png",
      url: "https://wellspect.qrd.by/4vqi0h",
    },
    "origo-sleeve": {
      image: "/images/qr/brochure/sv/origo-sleeve.png",
      url: "https://wellspect.qrd.by/ixls5u",
    },
    tai: {
      image: "/images/qr/brochure/tai/sv.png",
      url: "https://wellspect.qrd.by/vx6m7p",
    },
  },
  fi: {
    "cic-women": {
      image: "/images/qr/brochure/fi/cic-women.png",
      url: "https://wellspect.qrd.by/2ei7av",
    },
    "cic-men": {
      image: "/images/qr/brochure/fi/cic-men.png",
      url: "https://wellspect.qrd.by/w2bszi",
    },
    elle: {
      image: "/images/qr/brochure/fi/elle.png",
      url: "https://wellspect.qrd.by/hiok18",
    },
    "elle-pro": {
      image: "/images/qr/brochure/fi/elle-pro.png",
      url: "https://wellspect.qrd.by/zvwmpy",
    },
    tai: {
      image: "/images/qr/brochure/tai/fi.png",
      url: "https://wellspect.qrd.by/agxnuc",
    },
    "origo-pro": {
      image: "/images/qr/brochure/fi/origo-pro.png",
      url: "https://wellspect.qrd.by/zgkv0o",
    },
    "origo-sleeve": {
      image: "/images/qr/brochure/fi/origo-sleeve.png",
      url: "https://wellspect.qrd.by/j3p4bt",
    },
  },
  da: {
    "cic-women": {
      image: "/images/qr/brochure/da/cic-women.png",
      url: "https://wellspect.qrd.by/bkcmfj",
    },
    "cic-men": {
      image: "/images/qr/brochure/da/cic-men.png",
      url: "https://wellspect.qrd.by/nzk0eu",
    },
    elle: {
      image: "/images/qr/brochure/da/elle.png",
      url: "https://wellspect.qrd.by/5bipxq",
    },
    "elle-pro": {
      image: "/images/qr/brochure/da/elle-pro.png",
      url: "https://wellspect.qrd.by/6yhapg",
    },
    "origo-pro": {
      image: "/images/qr/brochure/da/origo-pro.png",
      url: "https://wellspect.qrd.by/4i0q2p",
    },
    "origo-sleeve": {
      image: "/images/qr/brochure/da/origo-sleeve.png",
      url: "https://wellspect.qrd.by/q4jcnz",
    },
    tai: {
      image: "/images/qr/brochure/tai/da.png",
      url: "https://wellspect.qrd.by/lorzn3",
    },
  },
  no: {
    "cic-women": {
      image: "/images/qr/brochure/no/cic-women.png",
      url: "https://wellspect.qrd.by/bjyd41",
    },
    "cic-men": {
      image: "/images/qr/brochure/no/cic-men.png",
      url: "https://wellspect.qrd.by/3sdzbn",
    },
    elle: {
      image: "/images/qr/brochure/no/elle.png",
      url: "https://wellspect.qrd.by/akhpfq",
    },
    "elle-pro": {
      image: "/images/qr/brochure/no/elle-pro.png",
      url: "https://wellspect.qrd.by/kebw8j",
    },
    "origo-pro": {
      image: "/images/qr/brochure/no/origo-pro.png",
      url: "https://wellspect.qrd.by/tmc74f",
    },
    "origo-sleeve": {
      image: "/images/qr/brochure/no/origo-sleeve.png",
      url: "https://wellspect.qrd.by/ksefqj",
    },
    tai: {
      image: "/images/qr/brochure/tai/no.png",
      url: "https://wellspect.qrd.by/k0vdgh",
    },
  },
  en: {
    "cic-women": {
      image: "/images/qr/brochure/en/cic-women.png",
      url: "https://wellspect.qrd.by/3vdra0",
    },
    "cic-men": {
      image: "/images/qr/brochure/en/cic-men.png",
      url: "https://wellspect.qrd.by/j4op9l",
    },
    elle: {
      image: "/images/qr/brochure/en/elle.png",
      url: "https://wellspect.qrd.by/in7ywl",
    },
    "elle-pro": {
      image: "/images/qr/brochure/en/elle-pro.png",
      url: "https://wellspect.qrd.by/7voh2u",
    },
    "origo-pro": {
      image: "/images/qr/brochure/en/origo-pro.png",
      url: "https://wellspect.qrd.by/a9wm1f",
    },
    "origo-sleeve": {
      image: "/images/qr/brochure/en/origo-sleeve.png",
      url: "https://wellspect.qrd.by/dq0vj6",
    },
    tai: {
      image: "/images/qr/brochure/tai/en.png",
      url: "https://wellspect.qrd.by/gpn04e",
    },
  },
};

/**
 * Product-specific step-guide brochures. Origo (non-Pro) is intentionally
 * absent so it never inherits the Origo Pro brochure.
 */
const productBrochureIds: Partial<Record<string, BrochureId>> = {
  "lofric-elle": "elle",
  "lofric-elle-pro": "elle-pro",
  "lofric-origo-pro": "origo-pro",
  "lofric-origo-sleeve": "origo-sleeve",
};

/**
 * Optional guide-cover thumbnails. A cover is shown only when that brochure
 * also has a QR in `brochureCatalog`, so a cover alone never creates a card.
 */
const brochureCovers: Partial<Record<LocaleCode, Partial<Record<BrochureId, string>>>> = {
  sv: {
    "cic-women": "/images/qr/brochure/covers/sv/cic-women.png",
    "cic-men": "/images/qr/brochure/covers/sv/cic-men.png",
    elle: "/images/qr/brochure/covers/sv/elle.png",
    "elle-pro": "/images/qr/brochure/covers/sv/elle-pro.png",
    "origo-pro": "/images/qr/brochure/covers/sv/origo-pro.png",
    "origo-sleeve": "/images/qr/brochure/covers/sv/origo-sleeve.png",
    tai: "/images/qr/brochure/covers/sv/tai.png",
  },
  fi: {
    "cic-women": "/images/qr/brochure/covers/fi/cic-women.png",
    "cic-men": "/images/qr/brochure/covers/fi/cic-men.png",
    elle: "/images/qr/brochure/covers/fi/elle.png",
    "elle-pro": "/images/qr/brochure/covers/fi/elle-pro.png",
    "origo-pro": "/images/qr/brochure/covers/fi/origo-pro.png",
    "origo-sleeve": "/images/qr/brochure/covers/fi/origo-sleeve.png",
    tai: "/images/qr/brochure/covers/fi/tai.png",
  },
  da: {
    "cic-women": "/images/qr/brochure/covers/da/cic-women.png",
    "cic-men": "/images/qr/brochure/covers/da/cic-men.png",
    elle: "/images/qr/brochure/covers/da/elle.png",
    "elle-pro": "/images/qr/brochure/covers/da/elle-pro.png",
    "origo-pro": "/images/qr/brochure/covers/da/origo-pro.png",
    "origo-sleeve": "/images/qr/brochure/covers/da/origo-sleeve.png",
    tai: "/images/qr/brochure/covers/da/tai.png",
  },
  no: {
    "cic-women": "/images/qr/brochure/covers/no/cic-women.png",
    "cic-men": "/images/qr/brochure/covers/no/cic-men.png",
    elle: "/images/qr/brochure/covers/no/elle.png",
    "elle-pro": "/images/qr/brochure/covers/no/elle-pro.png",
    "origo-pro": "/images/qr/brochure/covers/no/origo-pro.png",
    "origo-sleeve": "/images/qr/brochure/covers/no/origo-sleeve.png",
    tai: "/images/qr/brochure/covers/no/tai.png",
  },
  en: {
    "cic-women": "/images/qr/brochure/covers/en/cic-women.png",
    "cic-men": "/images/qr/brochure/covers/en/cic-men.png",
    elle: "/images/qr/brochure/covers/en/elle.png",
    "elle-pro": "/images/qr/brochure/covers/en/elle-pro.png",
    "origo-pro": "/images/qr/brochure/covers/en/origo-pro.png",
    "origo-sleeve": "/images/qr/brochure/covers/en/origo-sleeve.png",
    tai: "/images/qr/brochure/covers/en/tai.png",
  },
};

/**
 * Front-page title of each guide, in that guide's language.
 * This is the large cover headline only. The smaller product line under a
 * step-guide title ("Using the LoFric…") and the smaller audience line on a
 * CIC cover stay off the card.
 * A missing entry keeps the generic "Brochure / PDF guide" fallback.
 */
const brochureTitles: Partial<Record<LocaleCode, Partial<Record<BrochureId, string>>>> = {
  en: {
    elle: "Your Step-by-Step Guide to Intermittent Catheterisation (IC)",
    "elle-pro": "Your Step-by-Step Guide to Intermittent Catheterisation (IC)",
    "origo-pro": "Your Step-by-Step Guide to Intermittent Catheterisation (IC)",
    "origo-sleeve": "Your Step-by-Step Guide to Intermittent Catheterisation (IC)",
    "cic-women": "Starting Intermittent Catheterisation for Women",
    "cic-men": "BLADDER MANAGEMENT AND INTERMITTENT CATHETERISATION",
    tai: "Life with Navina Irrigation when you suffer from Bowel Dysfunction",
  },
  sv: {
    elle: "Din guide steg för steg till Ren Intermittent Kateterisering (RIK)",
    "elle-pro": "Din guide steg för steg till Ren Intermittent Kateterisering (RIK)",
    "origo-pro": "Din guide steg för steg till Ren Intermittent Kateterisering (RIK)",
    "origo-sleeve": "Att komma igång",
    "cic-women": "REN INTERMITTENT KATETERISERING",
    "cic-men": "REN INTERMITTENT KATETERISERING",
    tai: "Att leva med Navina Tarmirrigering",
  },
  da: {
    elle: "Din trin-for-trin guide til Ren Intermitterende Katerterisering (RIK)",
    "elle-pro": "Din trin-for-trin guide til Ren Intermitterende Kateterisering (RIK)",
    "origo-pro": "Din trinvise vejledning Guide til Ren Intermitterende Kateterisering (RIK)",
    "origo-sleeve": "Din trinvise vejledning Guide til Ren Intermitterende Kateterisering (RIK)",
    "cic-women": "REN INTERMITTERENDE KATETERISERING",
    "cic-men": "REN INTERMITTERENDE KATETERISERING",
    tai: "At leve med Navina Tarmirrigation",
  },
  fi: {
    elle: "Käyttöoppaasi toistokatetrointiin",
    "elle-pro": "Käyttöoppaasi toistokatetrointiin",
    "origo-pro": "Käyttöoppaasi toistokatetrointiin",
    "origo-sleeve": "Aloittaminen",
    "cic-women": "TOISTOKATETROINTIOPAS",
    "cic-men": "TOISTOKATETROINTIOPAS",
    tai: "Elämä Navina suolihuuhtelun kanssa",
  },
  no: {
    elle: "Din step-by-step guide til Ren Intermitterende Kateterisering (RIK)",
    "elle-pro": "Din step-by-step guide til Ren Intermitterende Kateterisering (RIK)",
    "origo-pro": "Din step-by-step-guide til Intermitterende Kateterisering (RIK)",
    "origo-sleeve": "Din step-by-step-guide til Ren Intermitterende Kateterisering (RIK)",
    "cic-women": "REN INTERMITTERENDE KATETERISERING",
    "cic-men": "REN INTERMITTERENDE KATETERISERING",
    tai: "Å leve med Navina Tarmirrigasjon",
  },
};

function guideTitle(id: BrochureId, locale: LocaleCode, fallback: string): string {
  return brochureTitles[locale]?.[id] ?? fallback;
}

/** Category-grid order: CIC women, CIC men, then the Navina TAI guide. */
const homeBrochureIds: BrochureId[] = ["cic-women", "cic-men", "tai"];

/** Every downloadable guide, in a stable order. A locale omits the ones it does not have. */
const allBrochureIds: BrochureId[] = [
  "cic-women",
  "cic-men",
  "elle",
  "elle-pro",
  "origo-pro",
  "origo-sleeve",
  "tai",
];

const stepGuideNames: Partial<Record<BrochureId, string>> = {
  elle: "LoFric Elle",
  "elle-pro": "LoFric Elle Pro",
  "origo-pro": "LoFric Origo Pro",
  "origo-sleeve": "LoFric Origo Sleeve",
};

export function getBrochureQr(id: BrochureId, locale: LocaleCode): BrochureQrCode | undefined {
  return brochureCatalog[locale]?.[id];
}

function resolve(
  id: BrochureId,
  locale: LocaleCode,
  label: string,
  detail?: string,
): ResolvedBrochure | undefined {
  const qr = getBrochureQr(id, locale);
  if (!qr) return undefined;
  return {
    id,
    image: qr.image,
    url: qr.url,
    label,
    detail: detail && detail !== label ? detail : undefined,
    cover: brochureCovers[locale]?.[id],
  };
}

/**
 * Every downloadable guide that this language can open in the in-app viewer.
 * A locale without the QR, or without rendered pages, is skipped.
 */
export function getSearchGuides(locale: LocaleCode): ResolvedBrochure[] {
  const t = uiStrings[locale];
  return allBrochureIds.flatMap((id) => {
    if (guidePagesFor(locale, id).length === 0) return [];
    const productName = stepGuideNames[id];
    const label = productName
      ? productName
      : id === "cic-women"
        ? t.brochureCicWomen
        : id === "cic-men"
          ? t.brochureCicMen
          : t.brochureTai;
    const detail = guideTitle(id, locale, productName ? t.brochurePdfGuide : t.brochureLifeWithNavina);
    const card = resolve(id, locale, label, detail);
    return card ? [card] : [];
  });
}

/** Brochure QR cards for the home category grid. Missing assets are skipped. */
export function getHomeBrochures(locale: LocaleCode): ResolvedBrochure[] {
  const t = uiStrings[locale];
  const copyFor = (id: BrochureId): { label: string; detail: string } => {
    if (id === "cic-women") {
      return { label: t.brochureCicWomen, detail: guideTitle(id, locale, t.brochurePdfGuide) };
    }
    if (id === "cic-men") {
      return { label: t.brochureCicMen, detail: guideTitle(id, locale, t.brochurePdfGuide) };
    }
    return { label: t.brochureTai, detail: guideTitle(id, locale, t.brochureLifeWithNavina) };
  };
  return homeBrochureIds.flatMap((id) => {
    const copy = copyFor(id);
    const card = resolve(id, locale, copy.label, copy.detail);
    return card ? [card] : [];
  });
}

/**
 * Brochures for a product How to use tab.
 * Product step-guide QR first (beside the in-app guide), then the CIC audience
 * QR or the Life with Navina guide on bowel products.
 */
export function getHowToBrochures(
  productId: string,
  category: string,
  locale: LocaleCode,
  productName?: string,
): ResolvedBrochure[] {
  const t = uiStrings[locale];
  const cards: ResolvedBrochure[] = [];

  const productBrochure = productBrochureIds[productId];
  if (productBrochure) {
    const card = resolve(
      productBrochure,
      locale,
      productName ?? t.brochurePdfGuide,
      guideTitle(productBrochure, locale, productName ? t.brochurePdfGuide : ""),
    );
    if (card) cards.push(card);
  }

  const cicId = category === "women" ? "cic-women" : category === "men" ? "cic-men" : undefined;
  if (cicId) {
    const card = resolve(
      cicId,
      locale,
      cicId === "cic-women" ? t.brochureCicWomen : t.brochureCicMen,
      guideTitle(cicId, locale, t.brochurePdfGuide),
    );
    if (card) cards.push(card);
  }

  if (category === "bowel") {
    const card = resolve(
      "tai",
      locale,
      t.brochureTai,
      guideTitle("tai", locale, t.brochureLifeWithNavina),
    );
    if (card) cards.push(card);
  }

  return cards;
}
