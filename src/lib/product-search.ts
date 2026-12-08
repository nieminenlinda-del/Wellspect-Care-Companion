/**
 * Home and category search.
 *
 * Each query word must match a whole word, or the start of a longer word.
 * That keeps partial names and keywords ("orig" → Origo, "hydro" →
 * hydrophilic, "bladder", "sleeve") and stops a query buried inside an
 * unrelated word. "Elle" used to match LoFric Origo Sleeve because
 * "excellent" contains those letters.
 */

const WORD = /[\p{L}\p{N}]+/gu;

function words(text: string): string[] {
  return text.toLowerCase().match(WORD) ?? [];
}

function wordMatches(token: string, word: string): boolean {
  if (word === token) return true;
  if (token.length < 3 || !word.startsWith(token)) return false;
  // The product name is the whole word "Elle". Do not also match "eller".
  if (token === "elle") return false;
  return true;
}

/** True when every word in `query` matches `text`. An empty query matches. */
export function textMatchesQuery(text: string, query: string): boolean {
  const tokens = words(query);
  if (tokens.length === 0) return query.trim() === "";
  const haystack = words(text);
  return tokens.every((token) => haystack.some((word) => wordMatches(token, word)));
}
