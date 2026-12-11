import type { LocaleCode } from "@/lib/locale";

export type UIStrings = {
  brandTagline: string;
  headline: string;
  intro: string;
  searchPlaceholder: string;
  searchLabel: string;
  clearSearch: string;
  all: string;
  categoriesLabel: string;
  productCount: (n: number) => string;
  noResults: string;
  back: string;
  marketLabel: string;
  chooseMarket: string;
  intendedUse: string;
  howToUse: string;
  safety: string;
  doNotUse: string;
  warningSigns: string;
  emergencyWarning: string;
  storage: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  browseTitle: string;
  /** Subheader above the IC introduction films on the bladder hub. */
  icIntroHeading: string;
  /** Subheader above the LoFric product grid on the IC sections. */
  assortmentLofric: string;
  /** Subheader above the Navina product grid on the bowel section. */
  assortmentNavina: string;
  allCategories: string;
  backToCategory: (label: string) => string;
  home: string;
  videoGuide: string;
  watchVideo: string;
  videoPending: string;
  captions: string;
  captionsOff: string;
  viewImageGuide: string;
  imageGuide: string;
  /** Tab label for the rectal-catheter quick guide. */
  guideCatheter: string;
  /** Tab label for the rectal-cone quick guide. */
  guideCone: string;
  enlargeIllustration: string;
  qrLearnMore: string;
  /** Label for a product step-guide brochure QR (Elle, Elle Pro, Origo Pro). */
  brochurePdfGuide: string;
  /** Home and How to use label for the women’s IC brochure. */
  brochureCicWomen: string;
  /** Home and How to use label for the men’s IC brochure. */
  brochureCicMen: string;
  /** Short label for the transanal irrigation brochure. */
  brochureTai: string;
  /** Title of the Life with Navina guide encoded in the TAI QR. */
  brochureLifeWithNavina: string;
  /** How to use chip and modal title for brochure / TAI QR guides. */
  downloadableGuides: string;
  /** Hint under the downloadable-guides modal title. */
  downloadableGuidesHint: string;
  /** Opens a brochure in the in-app page viewer. */
  readGuide: string;
};

const en: UIStrings = {
  brandTagline: "A real difference",
  headline: "Bladder and bowel management",
  intro:
    "Explore Wellspect's LoFric bladder management and Navina bowel management products, with step-by-step guidance for safe everyday use.",
  searchPlaceholder: "Search products or needs",
  searchLabel: "Search products",
  clearSearch: "Clear search",
  all: "All",
  categoriesLabel: "Categories",
  productCount: (n) => `${n} ${n === 1 ? "product" : "products"}`,
  noResults: "Nothing matches that search. Try another word or ask your healthcare professional.",
  back: "All products",
  marketLabel: "Market and language",
  chooseMarket: "Choose market and language",
  intendedUse: "Intended use",
  howToUse: "How to use it",
  safety: "Safety notices",
  doNotUse: "Do not use if",
  warningSigns: "Contact your healthcare professional if you notice",
  emergencyWarning: "Warning!",
  storage: "Handling and storage",
  disclaimerTitle: "Medical disclaimer",
  disclaimerBody:
    "This app gives general information about Wellspect medical devices. It does not replace the instructions for use in the product packaging, individual training, or advice from your healthcare professional. Catheterisation and transanal irrigation must be prescribed and taught by a clinician before you start.",
  browseTitle: "Choose a category",
  icIntroHeading: "Introduction to IC",
  assortmentLofric: "LoFric product assortment",
  assortmentNavina: "Navina product assortment",
  allCategories: "All categories",
  backToCategory: (label) => `Back to ${label}`,
  home: "Home",
  videoGuide: "Step-by-step video guide",
  watchVideo: "Watch video",
  videoPending: "Video coming soon.",
  captions: "Subtitles",
  captionsOff: "Off",
  viewImageGuide: "View step-by-step guide",
  imageGuide: "Step-by-step guide",
  guideCatheter: "Catheter",
  guideCone: "Cone",
  enlargeIllustration: "Enlarge illustration",
  qrLearnMore: "Learn more on the website",
  brochurePdfGuide: "Brochure / PDF guide",
  brochureCicWomen: "Starting Intermittent Catheterization for Women",
  brochureCicMen: "IC – men",
  brochureTai: "TAI guide",
  brochureLifeWithNavina: "Life with Navina",
  downloadableGuides: "Downloadable guides",
  downloadableGuidesHint: "Scan the QR code with your phone or read the guide here on the tablet.",
  readGuide: "Read guide",
};

const sv: UIStrings = {
  brandTagline: "A real difference",
  headline: "Blås- och tarmskötsel",
  intro:
    "Utforska Wellspects LoFric för blåsskötsel och Navina för tarmskötsel, med steg-för-steg-vägledning för säker daglig användning.",
  searchPlaceholder: "Sök produkter eller behov",
  searchLabel: "Sök produkter",
  clearSearch: "Rensa sökning",
  all: "Alla",
  categoriesLabel: "Kategorier",
  productCount: (n) => `${n} ${n === 1 ? "produkt" : "produkter"}`,
  noResults: "Inga träffar. Prova ett annat ord eller fråga din vårdgivare.",
  back: "Alla produkter",
  marketLabel: "Marknad och språk",
  chooseMarket: "Välj marknad och språk",
  intendedUse: "Avsedd användning",
  howToUse: "Så använder du den",
  safety: "Säkerhetsinformation",
  doNotUse: "Använd inte om",
  warningSigns: "Kontakta vården om du märker",
  emergencyWarning: "Varning!",
  storage: "Hantering och förvaring",
  disclaimerTitle: "Medicinsk friskrivning",
  disclaimerBody:
    "Den här appen ger allmän information om Wellspects medicintekniska produkter. Den ersätter inte bruksanvisningen i förpackningen, individuell instruktion eller råd från din vårdgivare. RIK och transanal irrigation ska ordineras och läras ut av vårdpersonal innan du börjar.",
  browseTitle: "Välj en kategori",
  icIntroHeading: "Introduktion till RIK",
  assortmentLofric: "LoFric produktsortiment",
  assortmentNavina: "Navina produktsortiment",
  allCategories: "Alla kategorier",
  backToCategory: (label) => `Tillbaka till ${label}`,
  home: "Startsida",
  videoGuide: "Steg-för-steg-videoguide",
  watchVideo: "Se filmen",
  videoPending: "Filmen kommer snart.",
  captions: "Undertexter",
  captionsOff: "Av",
  viewImageGuide: "Visa steg-för-steg-guide",
  imageGuide: "Steg-för-steg-guide",
  guideCatheter: "Kateter",
  guideCone: "Kona",
  enlargeIllustration: "Förstora illustrationen",
  qrLearnMore: "Läs mer på webbplatsen",
  brochurePdfGuide: "Broschyr / PDF-guide",
  brochureCicWomen: "RIK – kvinnor",
  brochureCicMen: "RIK – män",
  brochureTai: "TAI-guide",
  brochureLifeWithNavina: "Att leva med Navina",
  downloadableGuides: "Nedladdningsbara guider",
  downloadableGuidesHint: "Skanna QR-koden med telefonen eller läs guiden här på surfplattan.",
  readGuide: "Läs guiden",
};

const fi: UIStrings = {
  brandTagline: "A real difference",
  headline: "Virtsarakon ja suolen hallinta",
  intro:
    "Tutustu Wellspectin LoFric-katetreihin ja Navina-suolihuuhtelutuotteisiin sekä käyttöohjeisiin.",
  searchPlaceholder: "Hae tuotteita tai tarpeita",
  searchLabel: "Hae tuotteita",
  clearSearch: "Tyhjennä haku",
  all: "Kaikki",
  categoriesLabel: "Kategoriat",
  productCount: (n) => `${n} ${n === 1 ? "tuote" : "tuotetta"}`,
  noResults: "Ei osumia. Kokeile toista hakusanaa tai kysy hoitohenkilökunnalta.",
  back: "Kaikki tuotteet",
  marketLabel: "Markkina ja kieli",
  chooseMarket: "Valitse markkina ja kieli",
  intendedUse: "Käyttötarkoitus",
  howToUse: "Käyttöohjeet",
  safety: "Turvallisuustiedot",
  doNotUse: "Älä käytä, jos",
  warningSigns: "Ota yhteys hoitohenkilökuntaan, jos huomaat",
  emergencyWarning: "Varoitus!",
  storage: "Käsittely ja säilytys",
  disclaimerTitle: "Lääketieteellinen vastuuvapauslauseke",
  disclaimerBody:
    "Tämä sovellus antaa yleistä tietoa Wellspectin lääkinnällisistä laitteista. Se ei korvaa pakkauksen käyttöohjetta, henkilökohtaista opastusta tai hoitohenkilökunnan neuvoja. Katetroinnin ja transanaalisen huuhtelun tulee olla lääkärin määräämiä ja ammattilaisen opastamia.",
  browseTitle: "Valitse kategoria",
  icIntroHeading: "Johdanto toistokatetrointiin",
  assortmentLofric: "LoFric-tuotevalikoima",
  assortmentNavina: "Navina-tuotevalikoima",
  allCategories: "Kaikki kategoriat",
  backToCategory: (label) => `Takaisin: ${label}`,
  home: "Etusivu",
  videoGuide: "Opastusvideo",
  watchVideo: "Katso video",
  videoPending: "Video tulossa pian.",
  captions: "Tekstitys",
  captionsOff: "Pois",
  viewImageGuide: "Näytä kuvalliset käyttöohjeet",
  imageGuide: "Käyttöohjeet",
  guideCatheter: "Katetri",
  guideCone: "Kartio",
  enlargeIllustration: "Suurenna kuva",
  qrLearnMore: "Lue lisää verkkosivuilta",
  brochurePdfGuide: "Esite / PDF-opas",
  brochureCicWomen: "Toistokatetrointi – naiset",
  brochureCicMen: "Toistokatetrointi – miehet",
  brochureTai: "TAI-opas",
  brochureLifeWithNavina: "Elämä Navina suolihuuhtelun kanssa",
  downloadableGuides: "Ladattavat oppaat",
  downloadableGuidesHint: "Skannaa QR-koodi puhelimellasi tai lue opas tällä tabletilla.",
  readGuide: "Lue opas",
};

const da: UIStrings = {
  brandTagline: "A real difference",
  headline: "Blære- og tarmpleje",
  intro:
    "Udforsk Wellspects LoFric til blærepleje og Navina til tarmpleje med trin-for-trin vejledning til sikker daglig brug.",
  searchPlaceholder: "Søg produkter eller behov",
  searchLabel: "Søg produkter",
  clearSearch: "Ryd søgning",
  all: "Alle",
  categoriesLabel: "Kategorier",
  productCount: (n) => `${n} ${n === 1 ? "produkt" : "produkter"}`,
  noResults: "Ingen resultater. Prøv et andet ord, eller spørg din behandler.",
  back: "Alle produkter",
  marketLabel: "Marked og sprog",
  chooseMarket: "Vælg marked og sprog",
  intendedUse: "Tilsigtet brug",
  howToUse: "Sådan bruger du den",
  safety: "Sikkerhedsinformation",
  doNotUse: "Må ikke bruges hvis",
  warningSigns: "Kontakt din behandler hvis du oplever",
  emergencyWarning: "Advarsel!",
  storage: "Håndtering og opbevaring",
  disclaimerTitle: "Medicinsk ansvarsfraskrivelse",
  disclaimerBody:
    "Denne app giver generel information om Wellspects medicinske udstyr. Den erstatter ikke brugsanvisningen i emballagen, individuel oplæring eller råd fra din behandler. Kateterisering og transanal irrigation skal ordineres og oplæres af sundhedspersonale, før du begynder.",
  browseTitle: "Vælg en kategori",
  icIntroHeading: "Introduktion til RIK",
  assortmentLofric: "LoFric-produktsortiment",
  assortmentNavina: "Navina-produktsortiment",
  allCategories: "Alle kategorier",
  backToCategory: (label) => `Tilbage til ${label}`,
  home: "Forside",
  videoGuide: "Trin-for-trin videoguide",
  watchVideo: "Se videoen",
  videoPending: "Videoen kommer snart.",
  captions: "Undertekster",
  captionsOff: "Fra",
  viewImageGuide: "Se trin-for-trin-guide",
  imageGuide: "Trin-for-trin-guide",
  guideCatheter: "Kateter",
  guideCone: "Cone",
  enlargeIllustration: "Forstør illustrationen",
  qrLearnMore: "Læs mere på hjemmesiden",
  brochurePdfGuide: "Brochure / PDF-guide",
  brochureCicWomen: "RIK – kvinder",
  brochureCicMen: "RIK – mænd",
  brochureTai: "TAI-guide",
  brochureLifeWithNavina: "At leve med Navina Tarmirrigation",
  downloadableGuides: "Guider til download",
  downloadableGuidesHint: "Scan QR-koden med telefonen eller læs vejledningen her på tabletten.",
  readGuide: "Læs vejledningen",
};

const no: UIStrings = {
  brandTagline: "A real difference",
  headline: "Blære- og tarmomsorg",
  intro:
    "Utforsk Wellspects LoFric for blæretømming og Navina for tarmskylling, med trinnvis veiledning for trygg daglig bruk.",
  searchPlaceholder: "Søk produkter eller behov",
  searchLabel: "Søk produkter",
  clearSearch: "Tøm søk",
  all: "Alle",
  categoriesLabel: "Kategorier",
  productCount: (n) => `${n} ${n === 1 ? "produkt" : "produkter"}`,
  noResults: "Ingen treff. Prøv et annet ord, eller spør helsepersonell.",
  back: "Alle produkter",
  marketLabel: "Marked og språk",
  chooseMarket: "Velg marked og språk",
  intendedUse: "Tiltenkt bruk",
  howToUse: "Slik bruker du den",
  safety: "Sikkerhetsinformasjon",
  doNotUse: "Ikke bruk hvis",
  warningSigns: "Kontakt helsepersonell hvis du merker",
  emergencyWarning: "Advarsel!",
  storage: "Håndtering og oppbevaring",
  disclaimerTitle: "Medisinsk ansvarsfraskrivelse",
  disclaimerBody:
    "Denne appen gir generell informasjon om Wellspects medisinske utstyr. Den erstatter ikke bruksanvisningen i pakningen, individuell opplæring eller råd fra helsepersonell. Kateterisering og transanal irrigasjon skal forskrives og læres bort av helsepersonell før du starter.",
  browseTitle: "Velg en kategori",
  icIntroHeading: "Introduksjon til RIK",
  assortmentLofric: "LoFric-produktsortiment",
  assortmentNavina: "Navina-produktsortiment",
  allCategories: "Alle kategorier",
  backToCategory: (label) => `Tilbake til ${label}`,
  home: "Startside",
  videoGuide: "Trinnvis videoguide",
  watchVideo: "Se videoen",
  videoPending: "Videoen kommer snart.",
  captions: "Undertekster",
  captionsOff: "Av",
  viewImageGuide: "Se trinnvis guide",
  imageGuide: "Trinnvis guide",
  guideCatheter: "Kateter",
  guideCone: "Cone",
  enlargeIllustration: "Forstørr illustrasjonen",
  qrLearnMore: "Les mer på nettstedet",
  brochurePdfGuide: "Brosjyre / PDF-guide",
  brochureCicWomen: "RIK – kvinner",
  brochureCicMen: "RIK – menn",
  brochureTai: "TAI-guide",
  brochureLifeWithNavina: "Å leve med Navina",
  downloadableGuides: "Nedlastbare guider",
  downloadableGuidesHint: "Skann QR-koden med telefonen eller les veiledningen her på nettbrettet.",
  readGuide: "Les veiledningen",
};

export const uiStrings: Record<LocaleCode, UIStrings> = { en, sv, fi, da, no };
