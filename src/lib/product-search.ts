/**
 * Home and category search.
 *
 * Each query word must match a whole word, or the start of a longer word.
 * Prefixes keep partial names and clinical stems ("orig" → Origo, "nav" →
 * Navina, "hydro" → hydrophilic). A query buried inside an unrelated word
 * does not match, so "elle" does not hit "excellent".
 *
 * Some catalog words are names in their own right. Those match only as
 * whole words, and only in the product name: "pro" is Elle Pro and Origo
 * Pro, "insert" is Navina Insert, and "sleeve" is LoFric Origo Sleeve.
 * A summary that merely mentions a sleeve does not count.
 */

const WORD = /[\p{L}\p{N}]+/gu;

/** Match only as a whole word, not as the start of a longer word. */
const WHOLE_WORDS = new Set(["elle", "pro", "insert", "sleeve"]);

/**
 * These words name one product. They are matched on the product name only,
 * so another product's summary cannot borrow them.
 */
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
 * `details` is the summary and indications. Name-only words ignore it.
 */
export function productMatchesQuery(query: string, name: string, details: string): boolean {
  const tokens = words(query);
  if (tokens.length === 0) return query.trim() === "";
  const nameWords = words(name);
  const allWords = words(`${name}\n${details}`);
  return tokens.every((token) => {
    const haystack = NAME_ONLY.has(token) ? nameWords : allWords;
    return haystack.some((word) => wordMatches(token, word));
  });
}
