/**
 * Home and category search.
 *
 * Each query word must match a whole word, or the start of a longer word.
 * Prefixes keep partial names and clinical stems ("orig" → Origo, "nav" →
 * Navina, "hydro" → hydrophilic). A query buried inside an unrelated word
 * does not match, so "elle" does not hit "excellent".
 *
 * Some catalog words are names in their own right. Those match only as
 * whole words: "pro" is Elle Pro and Origo Pro, not "protective", "produkt"
 * or "providing", and "insert" is Navina Insert, not "insertion".
 */

const WORD = /[\p{L}\p{N}]+/gu;

/** Product words that must not also match a longer, different word. */
const WHOLE_WORDS = new Set(["elle", "pro", "insert"]);

function words(text: string): string[] {
  return text.toLowerCase().match(WORD) ?? [];
}

function wordMatches(token: string, word: string): boolean {
  if (word === token) return true;
  if (token.length < 3 || !word.startsWith(token)) return false;
  if (WHOLE_WORDS.has(token)) return false;
  return true;
}

/** True when every word in `query` matches `text`. An empty query matches. */
export function textMatchesQuery(text: string, query: string): boolean {
  const tokens = words(query);
  if (tokens.length === 0) return query.trim() === "";
  const haystack = words(text);
  return tokens.every((token) => haystack.some((word) => wordMatches(token, word)));
}
