/**
 * Search for the product cards.
 *
 * A card shows the product name and a short intended-use label, so those
 * are the only fields searched. The summary and indications stay off the
 * card and out of the query.
 *
 * Each query word must match a whole word, or the start of a longer word
 * ("orig" → Origo, "nav" → Navina, "hydro" → Hydro-Kit). A query buried
 * inside an unrelated word does not match.
 *
 * Elle, Pro, Insert, and Sleeve are product names. They match only as whole
 * words in the product name, so "pro" is the Pro products and "sleeve" is
 * LoFric Origo Sleeve.
 */

const WORD = /[\p{L}\p{N}]+/gu;

/**
 * Queries that list the downloadable guides instead of product cards.
 * Finnish step-by-step guides match the singular "opas" and the plural "oppaat".
 */
const GUIDE_QUERIES = new Set(["guide", "guides", "guider", "opas", "oppaat"]);

/**
 * Step-by-step phrases. A multi-word phrase also matches while it is being
 * typed, once the first word is complete ("step-b", "steg-för", "trin for").
 * Single words stay exact, so "ste" and "by" do not match.
 * Letters are matched without case or accents, so "steg-for-steg" and
 * "steg-för-steg" are the same phrase.
 */
const STEP_PHRASES: SearchPhrase[] = [
  // English: step, step-by, step-by-step, step by step
  { compact: "stepbystep", minPrefix: "step".length },
  // Swedish: steg, steg-för-steg, steg för steg. Norwegian step titles also say Steg.
  { compact: "stegforsteg", minPrefix: "steg".length },
  // Finnish: vaihe, vaihe vaiheelta
  { compact: "vaihevaiheelta", minPrefix: "vaihe".length },
  // Finnish stepwise, from the guide wording and "Vaiheittaiset"
  { compact: "vaiheittain" },
  { compact: "vaiheittaiset" },
  // Finnish quick guide. "pikaopas" contains "opas", but the brochure search
  // is only the whole words "opas" and "oppaat". "pika" matches once that
  // word is complete, and so do pikaopas, pikaoppaat, pikaohje, and pikaohjeet.
  { compact: "pikaopas", minPrefix: "pika".length },
  { compact: "pikaoppaat", minPrefix: "pika".length },
  { compact: "pikaohjeet", minPrefix: "pika".length },
  // Danish: trin, trin-for-trin, trin for trin, plus trinvis / trinvise
  { compact: "trinfortrin", minPrefix: "trin".length },
  { compact: "trinvis" },
  { compact: "trinvise" },
  // Norwegian: trinn, trinn for trinn, trinnvis, trinnvise
  { compact: "trinnfortrinn", minPrefix: "trinn".length },
  { compact: "trinnvis" },
  { compact: "trinnvise" },
];

/**
 * Video words taken from each language's own labels and titles.
 * Exact only, so "vide" and "fil" do not match.
 */
const VIDEO_PHRASES: SearchPhrase[] = [
  // English video / videos. Shared with every language's "video".
  { compact: "video" },
  { compact: "videos" },
  // Swedish plural, Finnish plural, Danish and Norwegian plural and definite.
  { compact: "videor" },
  { compact: "videot" },
  { compact: "videoer" },
  { compact: "videoen" },
  // Swedish, Danish, and Norwegian labels: videoguide. Finnish: Opastusvideo.
  { compact: "videoguide" },
  { compact: "opastusvideo" },
  // Swedish film / filmer / filmen. Norwegian filmer. Danish film.
  { compact: "film" },
  { compact: "filmer" },
  { compact: "filmen" },
];

type SearchPhrase = {
  /** Letters and digits only, lowercased, accents removed. */
  compact: string;
  /**
   * When set, a prefix of `compact` matches once it is at least this long.
   * Omitted phrases match only as a whole word.
   */
  minPrefix?: number;
};

/** Longer suffixes first, so "guides" is not read as "guide". */
const GUIDE_SUFFIXES = ["guides", "guider", "oppaat", "guide", "opas"];

/** True when the query is only a request for the guides. */
export function isGuideQuery(query: string): boolean {
  const tokens = words(query);
  return tokens.length > 0 && tokens.every((token) => GUIDE_QUERIES.has(token));
}

/**
 * True when the query is only a request for the step-by-step guides.
 * A video label such as "step-by-step video" stays a video query.
 */
export function isStepQuery(query: string): boolean {
  const value = compact(query);
  if (!value || isVideoCompact(value)) return false;
  return isStepCompact(value);
}

/** True when the query is only a request for the videos. */
export function isVideoQuery(query: string): boolean {
  const value = compact(query);
  return value !== "" && isVideoCompact(value);
}

/** Match only as a whole word, not as the start of a longer word. */
const WHOLE_WORDS = new Set(["elle", "pro", "insert", "sleeve"]);

/** These words name one product, so another product's purpose text cannot borrow them. */
const NAME_ONLY = new Set(["elle", "pro", "insert", "sleeve"]);

function words(text: string): string[] {
  return text.toLowerCase().match(WORD) ?? [];
}

/** Letters and digits only, so hyphens and spaces do not change the phrase. */
function compact(text: string): string {
  return words(text).join("").normalize("NFD").replace(/\p{M}/gu, "");
}

function stripGuideSuffix(value: string): string | null {
  const suffix = GUIDE_SUFFIXES.find((item) => value.endsWith(item) && value.length > item.length);
  return suffix ? value.slice(0, -suffix.length) : null;
}

/** The step phrase itself, or that phrase plus a guide word ("step-by-step guide"). */
function isStepCompact(value: string): boolean {
  if (stepPhraseMatches(value)) return true;
  const head = stripGuideSuffix(value);
  return head != null && stepPhraseMatches(head);
}

function stepPhraseMatches(value: string): boolean {
  return STEP_PHRASES.some((phrase) => {
    if (phrase.minPrefix == null) return value === phrase.compact;
    return value.length >= phrase.minPrefix && phrase.compact.startsWith(value);
  });
}

/**
 * A video word on its own, or a step phrase followed by a video word
 * ("step-by-step video", "vaiheittaiset videot", "steg-för-steg-videoguide").
 */
function isVideoCompact(value: string): boolean {
  if (VIDEO_PHRASES.some((phrase) => value === phrase.compact)) return true;
  return VIDEO_PHRASES.some((phrase) => {
    if (value.length <= phrase.compact.length || !value.endsWith(phrase.compact)) return false;
    return isStepCompact(value.slice(0, -phrase.compact.length));
  });
}

function wordMatches(token: string, word: string): boolean {
  if (word === token) return true;
  if (token.length < 3 || !word.startsWith(token)) return false;
  if (WHOLE_WORDS.has(token)) return false;
  return true;
}

/**
 * True when every word in `query` matches this product. An empty query matches.
 * `purpose` is the visible intended use: the category badge and the home
 * section title, such as "IC – women" and "LoFric bladder management".
 */
export function productMatchesQuery(query: string, name: string, purpose: string): boolean {
  const tokens = words(query);
  if (tokens.length === 0) return query.trim() === "";
  const nameWords = words(name);
  const visibleWords = words(`${name}\n${purpose}`);
  return tokens.every((token) => {
    const haystack = NAME_ONLY.has(token) ? nameWords : visibleWords;
    return haystack.some((word) => wordMatches(token, word));
  });
}
