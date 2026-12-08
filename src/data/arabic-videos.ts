import type { LocaleCode } from "@/lib/locale";
import femaleVideo from "@/assets/arabic-cic-female.mp4.asset.json";
import maleVideo from "@/assets/arabic-cic-male.mp4.asset.json";

export type ArabicVideo = {
  /** Set to a video file URL (mp4) or leave empty to show the placeholder. */
  src: string;
  /** Optional poster image URL. */
  poster?: string;
  audience: "women" | "men";
  titleEn: string;
  titleAr: string;
};

/** Two video slots with Arabic-narrated CIC instruction films. */
export const arabicVideos: ArabicVideo[] = [
  {
    src: femaleVideo.url,
    poster: "/media/arabic-cic-thumb-women.jpg",
    audience: "women",
    titleEn: "CIC for women — Bladder management",
    titleAr: "القسطرة البولية الذاتية للنساء — العناية بالمثانة",
  },
  {
    src: maleVideo.url,
    poster: "/media/arabic-cic-thumb-men.jpg",
    audience: "men",
    titleEn: "CIC for men — Bladder management",
    titleAr: "القسطرة البولية الذاتية للرجال — العناية بالمثانة",
  },
];

export type ArabicVideosStrings = {
  /** Card and dialog title for the women's or men's Arabic film. */
  titles: { women: string; men: string };
  cardSubtitle: string;
  intro: string;
  comingSoon: string;
};

export const arabicVideosStrings: Record<LocaleCode, ArabicVideosStrings> = {
  en: {
    titles: { women: "IC for women video in Arabic", men: "IC for men video in Arabic" },
    cardSubtitle: "فيديو إرشادي بالعربية",
    intro:
      "Step-by-step films with Arabic narration. They complement, but do not replace, the instructions for use and the guidance of your healthcare professional.",
    comingSoon: "Video coming soon",
  },
  sv: {
    titles: { women: "RIK-film för kvinnor på arabiska", men: "RIK-film för män på arabiska" },
    cardSubtitle: "فيديو إرشادي بالعربية",
    intro:
      "Steg-för-steg-filmer med arabiskt tal. De kompletterar, men ersätter inte, bruksanvisningen och råden från din vårdgivare.",
    comingSoon: "Film kommer snart",
  },
  fi: {
    titles: {
      women: "Toistokatetrointivideo naisille arabiaksi",
      men: "Toistokatetrointivideo miehille arabiaksi",
    },
    cardSubtitle: "فيديو إرشادي بالعربية",
    intro:
      "Vaiheittaiset videot arabiankielisellä selostuksella. Ne täydentävät, mutta eivät korvaa käyttöohjetta tai hoitohenkilökunnan neuvoja.",
    comingSoon: "Video tulossa pian",
  },
  da: {
    titles: { women: "RIK-video for kvinder på arabisk", men: "RIK-video for mænd på arabisk" },
    cardSubtitle: "فيديو إرشادي بالعربية",
    intro:
      "Trin-for-trin film med arabisk tale. De supplerer, men erstatter ikke, brugsanvisningen og din behandlers vejledning.",
    comingSoon: "Video kommer snart",
  },
  no: {
    titles: { women: "RIK-video for kvinner på arabisk", men: "RIK-video for menn på arabisk" },
    cardSubtitle: "فيديو إرشادي بالعربية",
    intro:
      "Trinnvise filmer med arabisk tale. De supplerer, men erstatter ikke, bruksanvisningen og rådene fra helsepersonell.",
    comingSoon: "Video kommer snart",
  },
};
