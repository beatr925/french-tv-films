import type { Drama, Genre } from "./drama-types";

// Words that say nothing about which drama someone wants.
const FILLER = [
  "a", "an", "the", "of", "and", "or", "to", "in", "on", "for", "with", "is", "me", "my",
  "drama", "short", "watch", "free", "online", "series", "show", "episode", "movie", "video", "full",
];

// Words people use for the same kind of story; a search for one also finds the others.
const RELATED_WORDS = [
  ["wolf", "wolves", "werewolf", "werewolves", "alpha", "luna", "lycan", "pack", "shifter"],
  ["ceo", "billionaire", "millionaire", "boss", "tycoon", "rich", "wealth", "wealthy", "heiress"],
  ["revenge", "avenge", "vengeance", "payback", "counterattack", "comeback"],
  ["love", "romance", "romantic", "sweet", "soulmate", "lover"],
  ["marriage", "married", "marry", "wife", "husband", "bride", "wedding", "fiance", "divorce"],
  ["mafia", "gangster", "crime", "mob"],
  ["fantasy", "magic", "paranormal", "supernatural", "vampire", "dragon", "witch", "cursed"],
  ["secret", "hidden", "concealed", "identity", "disguise"],
  ["rebirth", "reborn", "reincarnation", "reincarnated"],
  ["comedy", "funny", "humor", "humour"],
  ["betrayal", "betrayed", "cheat", "cheating", "affair"],
  ["baby", "pregnant", "pregnancy", "heir", "child", "pup"],
  ["king", "queen", "prince", "princess", "royal", "royalty"],
  ["forbidden", "taboo"],
  ["underdog", "poor", "cinderella"],
];

const WEIGHT = { title: 10, genre: 6, description: 2 };
const PHRASE_BONUS = 20;

function stem(word: string): string {
  if (word.length > 4 && word.endsWith("ies")) return `${word.slice(0, -3)}y`;
  if (word.length > 3 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’‘]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokens(value: string): string[] {
  return normalize(value).split(" ").filter(Boolean).map(stem);
}

const FILLER_SET = new Set(FILLER.map(stem));
const WORD_GROUPS = new Map<string, number[]>();
RELATED_WORDS.forEach((group, index) => {
  for (const word of group) {
    const key = stem(word);
    WORD_GROUPS.set(key, [...(WORD_GROUPS.get(key) ?? []), index]);
  }
});

function sameGroup(a: string, b: string): boolean {
  const groups = WORD_GROUPS.get(a);
  if (!groups) return false;
  const others = WORD_GROUPS.get(b);
  return others ? groups.some((group) => others.includes(group)) : false;
}

/** True when the two words differ by at most `limit` typing mistakes. */
function withinTypos(a: string, b: string, limit: number): boolean {
  if (Math.abs(a.length - b.length) > limit) return false;
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    const current = [i];
    let rowBest = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      const value = Math.min(
        (previous[j] ?? 0) + 1,
        (current[j - 1] ?? 0) + 1,
        (previous[j - 1] ?? 0) + cost,
      );
      current.push(value);
      if (value < rowBest) rowBest = value;
    }
    if (rowBest > limit) return false;
    previous = current;
  }
  return (previous[b.length] ?? limit + 1) <= limit;
}

/** How well a searched word matches a word of a drama: 1 exact, lower for looser matches, 0 none. */
function wordMatch(term: string, word: string): number {
  if (term === word) return 1;
  if (term.length >= 3 && word.startsWith(term)) return 0.8;
  const typos = term.length >= 8 ? 2 : term.length >= 4 ? 1 : 0;
  if (typos > 0 && withinTypos(term, word, typos)) return 0.6;
  return sameGroup(term, word) ? 0.5 : 0;
}

function bestMatch(term: string, words: string[]): number {
  let best = 0;
  for (const word of words) {
    const score = wordMatch(term, word);
    if (score > best) best = score;
    if (best === 1) break;
  }
  return best;
}

/** The meaningful words of a search; empty when it holds only filler such as "free drama". */
export function searchTerms(query: string): string[] {
  return [...new Set(tokens(query))].filter((word) => !FILLER_SET.has(word));
}

/**
 * Dramas that match the search, best first. A drama matches when any searched word is found in
 * its title, genres or description, allowing typos, word beginnings and related words. When some
 * dramas match every word only those are returned; title matches rank above genre and description.
 * A search made only of filler words returns every drama unchanged.
 */
export function rankDramas(dramas: Drama[], query: string): Drama[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return normalize(query) ? dramas : [];
  const phrase = normalize(query);

  const scored = dramas.flatMap((drama) => {
    const title = tokens(drama.title);
    const genre = tokens(drama.genres.join(" "));
    const description = tokens(drama.description);
    let matched = 0;
    let score = normalize(drama.title).includes(phrase) ? PHRASE_BONUS : 0;
    for (const term of terms) {
      const best = Math.max(
        bestMatch(term, title) * WEIGHT.title,
        bestMatch(term, genre) * WEIGHT.genre,
        bestMatch(term, description) * WEIGHT.description,
      );
      if (best > 0) matched += 1;
      score += best;
    }
    return matched > 0 ? [{ drama, matched, score }] : [];
  });

  // When some dramas match every searched word, the partial matches are only noise.
  const full = scored.filter((entry) => entry.matched === terms.length);
  return (full.length > 0 ? full : scored)
    .sort((a, b) => b.matched - a.matched || b.score - a.score)
    .map((entry) => entry.drama);
}

/** Genres whose name matches a searched word, best first. */
export function matchingGenres(genres: Genre[], query: string): Genre[] {
  const terms = searchTerms(query);
  return genres
    .map((genre) => {
      const words = tokens(genre.name);
      return { genre, score: Math.max(0, ...terms.map((term) => bestMatch(term, words))) };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.genre);
}

/** Dramas from `pool` that share the most genres with `results`, leaving out the results themselves. */
export function relatedDramas(results: Drama[], pool: Drama[], limit: number): Drama[] {
  const shown = new Set(results.map((drama) => drama.slug));
  const wanted = new Map<string, number>();
  for (const drama of results.slice(0, 5)) {
    for (const genre of drama.genres) wanted.set(genre, (wanted.get(genre) ?? 0) + 1);
  }
  const rest = pool.filter((drama) => !shown.has(drama.slug));
  if (wanted.size === 0) return rest.slice(0, limit);
  return rest
    .map((drama) => ({
      drama,
      score: drama.genres.reduce((sum, genre) => sum + (wanted.get(genre) ?? 0), 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.drama);
}
