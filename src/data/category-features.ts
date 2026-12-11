import type { LocaleCode } from "@/lib/locale";
import { categoryLabels, type CategoryId } from "@/data/products";

type FeatureId = "women" | "men" | "bowel";

type FeatureCopy = Record<LocaleCode, string>;

export type CategoryFeature = {
  headline: FeatureCopy;
  subtitle: FeatureCopy;
  /** Packshot or clean anatomy illustration already shipped with the app. */
  image: string;
  /**
   * Extra drawings shown beside `image`. The bladder hub uses the existing
   * women's and men's anatomy cards together.
   */
  images?: string[];
  /** Accent measured from an existing brand asset. */
  accent: string;
  figure?: "female" | "male";
  /** Unlabelled anatomy drawing. Names stay in the anatomy dialog, where they fit. */
  diagram?: boolean;
};

/**
 * Home-screen feature cards. Short categoryLabels stay on product tags
 * and the in-category heading. Subtitles use each locale's own IC / TAI term.
 */
export const categoryFeatures: Record<FeatureId, CategoryFeature> = {
  women: {
    headline: {
      en: "LoFric for women",
      sv: "LoFric för kvinnor",
      fi: "LoFric naisille",
      da: "LoFric til kvinder",
      no: "LoFric for kvinner",
    },
    subtitle: {
      en: "Intermittent catheterisation (IC)",
      sv: "Ren intermittent kateterisering (RIK)",
      fi: "Toistokatetrointi",
      da: "Ren intermitterende kateterisering (RIK)",
      no: "Ren intermitterende kateterisering (RIK)",
    },
    image: "/media/female-anatomy-card.png",
    diagram: true,
    // Women's brochure QR, public/images/qr/brochure/en/cic-women.png
    accent: "#6e1eaa",
    figure: "female",
  },
  men: {
    headline: {
      en: "LoFric for men",
      sv: "LoFric för män",
      fi: "LoFric miehille",
      da: "LoFric til mænd",
      no: "LoFric for menn",
    },
    subtitle: {
      en: "Intermittent catheterisation (IC)",
      sv: "Ren intermittent kateterisering (RIK)",
      fi: "Toistokatetrointi",
      da: "Ren intermitterende kateterisering (RIK)",
      no: "Ren intermitterende kateterisering (RIK)",
    },
    image: "/media/male-anatomy-card.png",
    diagram: true,
    // Men's brochure QR, public/images/qr/brochure/en/cic-men.png
    accent: "#2b55b4",
    figure: "male",
  },
  bowel: {
    headline: {
      en: "Navina bowel management",
      sv: "Navina tarmskötsel",
      fi: "Navina suolen hallinta",
      da: "Navina tarmpleje",
      no: "Navina tarmomsorg",
    },
    subtitle: {
      en: "Transanal irrigation (TAI)",
      sv: "Transanal irrigering (TAI)",
      fi: "Suolihuuhtelu",
      da: "Transanal irrigation (TAI)",
      no: "Transanal irrigasjon (TAI)",
    },
    image: "/media/bowel-anatomy-card.png",
    diagram: true,
    // Dominant blue on the Navina Smart packshot, public/media/navina-smart.png
    accent: "#007bb5",
  },
};

export const categoryFeatureOrder: FeatureId[] = ["women", "men", "bowel"];

/**
 * Everyday intended-use words for search. Compounds such as blåsskötsel do
 * not start with the plain word blåsa, and rakonhoito does not start with
 * rakko, so those stems are listed on their own.
 */
export const bladderSearchTerms: FeatureCopy = {
  en: "bladder",
  sv: "blåsa blåsskötsel",
  fi: "rakko rakonhoito",
  da: "blære blærepleje",
  no: "blære blærebehandling",
};

export const bowelSearchTerms: FeatureCopy = {
  en: "bowel",
  sv: "tarm tarmskötsel",
  fi: "suoli suolen",
  da: "tarm tarmpleje",
  no: "tarm tarmomsorg",
};

/**
 * Home hub for both LoFric IC sections. Artwork is the two existing anatomy
 * drawings, side by side.
 */
export const bladderFeature: CategoryFeature = {
  headline: {
    en: "LoFric bladder management",
    sv: "LoFric blåsskötsel",
    fi: "LoFric virtsarakon hallinta",
    da: "LoFric blærepleje",
    no: "LoFric blærebehandling",
  },
  subtitle: {
    en: "LoFric for women and LoFric for men",
    sv: "LoFric för kvinnor och LoFric för män",
    fi: "LoFric naisille ja LoFric miehille",
    da: "LoFric til kvinder og LoFric til mænd",
    no: "LoFric for kvinner og LoFric for menn",
  },
  image: categoryFeatures.women.image,
  images: [categoryFeatures.women.image, categoryFeatures.men.image],
  diagram: true,
  accent: "#3e4c96",
};

/** Descriptive headline used on the home cards and on “Back to …”. */
export function categoryHeadline(category: CategoryId, locale: LocaleCode): string {
  if (category === "contact") return categoryLabels.contact[locale];
  return categoryFeatures[category].headline[locale];
}
