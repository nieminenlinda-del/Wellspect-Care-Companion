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

/** True when the query is only a request for the guides. */
export function isGuideQuery(query: string): boolean {
  const tokens = words(query);
  return tokens.length > 0 && tokens.every((token) => GUIDE_QUERIES.has(token));
}

/** Match only as a whole word, not as the start of a longer word. */
const WHOLE_WORDS = new Set(["elle", "pro", "insert", "sleeve"]);

/** These words name one product, so another product's purpose text cannot borrow them. */
const NAME_ONLY = new Set(["elle", "pro", "insert", "sleeve"]);

function words(text: string): string[] {
  return text.toLowerCase().match(WORD) ?? [];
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
