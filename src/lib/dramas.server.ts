import type {
  Drama,
  DramaEpisode,
  DramaPage,
  EpisodeSource,
  Genre,
  HomeData,
} from "./drama-types";
import { matchingGenres, rankDramas, relatedDramas } from "./drama-search";

// Every drama, episode and stream address comes from the owner's Cloudflare backend.
// Nothing about the catalogue is stored in this app.
const DEFAULT_UPSTREAM = "https://shortdrama.beatr.workers.dev";

const LIST_TTL = 5 * 60 * 1000;
// Stream addresses are signed and expire, so drama details are kept only briefly.
const DETAIL_TTL = 5 * 60 * 1000;
const CACHE_LIMIT = 300;
const CARD_DESCRIPTION_LIMIT = 260;
const SHELF_LIMIT = 12;
const FEATURED_LIMIT = 5;
const GENRE_SHELF_COUNT = 6;
const GENRE_SHELF_MIN_ITEMS = 4;
const LATEST_PAGES = [1, 2, 3, 4];
const SEARCH_GENRE_LIMIT = 4;
const SEARCH_RELATED_LIMIT = 12;
// Below this many results the search page also suggests related dramas.
const SEARCH_FEW_RESULTS = 6;

type Json = Record<string, unknown>;
type CacheEntry = { value: unknown; expiresAt: number };
const cache = new Map<string, CacheEntry>();
const pending = new Map<string, Promise<unknown>>();

async function cached<T>(key: string, ttlMs: number, load: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() < hit.expiresAt) return hit.value as T;
  const running = pending.get(key);
  if (running) return running as Promise<T>;
  const task = load().then((value) => {
    if (cache.size >= CACHE_LIMIT) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(key, { value, expiresAt: Date.now() + ttlMs });
    return value;
  }).finally(() => pending.delete(key));
  pending.set(key, task);
  return task;
}

function upstreamUrl(path: string): string {
  const base = (process.env["DRAMA_UPSTREAM_URL"] || DEFAULT_UPSTREAM).replace(/\/+$/, "");
  return `${base}${path}`;
}

/** Returns the backend's `data` value, or null when the call fails or reports no success. */
async function fetchData(path: string, timeoutMs = 8000): Promise<unknown> {
  try {
    const res = await fetch(upstreamUrl(path), {
      signal: AbortSignal.timeout(timeoutMs),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      console.error(`Drama backend ${path} failed [${res.status}]`);
      return null;
    }
    const body: unknown = await res.json();
    if (!isObject(body) || body["success"] === false) return null;
    return body["data"] ?? null;
  } catch (error) {
    console.error(`Drama backend ${path} unreachable`, error);
    return null;
  }
}

function isObject(value: unknown): value is Json {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function objects(value: unknown): Json[] {
  return Array.isArray(value) ? value.filter(isObject) : [];
}

export function slugifyTitle(title: string, id: string): string {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return `${base || "drama"}-${id}`;
}

/** The backend's drama id at the end of a page address, or null when it has none. */
export function bookIdFromSlug(slug: string): string | null {
  return slug.match(/-(\d{9,})$/)?.[1] ?? null;
}

export function parseCompactCount(value: unknown): number | undefined {
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? value : undefined;
  if (typeof value !== "string") return undefined;
  const match = value.trim().toUpperCase().match(/^([\d.]+)\s*([KMB]?)$/);
  if (!match) return undefined;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount) || amount <= 0) return undefined;
  const scale = { "": 1, K: 1_000, M: 1_000_000, B: 1_000_000_000 }[match[2] ?? ""] ?? 1;
  return Math.round(amount * scale);
}

function text(value: unknown): string {
  return typeof value === "string" ? value.trim() : typeof value === "number" ? String(value) : "";
}

// Cover addresses end in a resize suffix ("@w=240&h=400") that the image host rejects in browsers.
function cleanImage(url: string): string {
  return url.replace(/@w=\d+&h=\d+$/, "");
}

export function mapBook(raw: Json): Drama | null {
  const id = text(raw["bookId"]) || text(raw["id"]);
  const title = text(raw["bookName"]) || text(raw["title"]);
  if (!/^\d{9,}$/.test(id) || !title) return null;

  const tags = Array.isArray(raw["tags"]) ? raw["tags"].map(text).filter(Boolean) : [];
  const drama: Drama = {
    slug: slugifyTitle(title, id),
    title,
    description: text(raw["introduction"]) || text(raw["description"]),
    genres: tags,
    poster: cleanImage(text(raw["coverWap"]) || text(raw["cover"])),
    sourceId: id,
  };
  const episodes = Number(raw["totalEpisodes"] ?? raw["chapterCount"]);
  if (Number.isFinite(episodes) && episodes > 0) drama.episodes = episodes;
  const viewCount = parseCompactCount(raw["playCount"]);
  if (viewCount !== undefined) drama.viewCount = viewCount;
  return drama;
}

export function mapBooks(value: unknown): Drama[] {
  const seen = new Set<string>();
  return objects(value).flatMap((raw) => {
    const drama = mapBook(raw);
    if (!drama || seen.has(drama.slug)) return [];
    seen.add(drama.slug);
    return [drama];
  });
}

/** Episodes as the backend lists them; a locked episode has no stream address. */
export function mapChapters(value: unknown): DramaEpisode[] {
  return objects(value)
    .map((raw, position): DramaEpisode => {
      const index = Number(raw["chapterIndex"]);
      const number = Number.isInteger(index) && index > 0 ? index : position + 1;
      const episode: DramaEpisode = {
        number,
        title: `Episode ${number}`,
        locked: raw["isLocked"] === true,
      };
      const mp4 = text(raw["mp4"]);
      const hls = text(raw["m3u8Url"]);
      if (mp4.startsWith("https://")) episode.source = { url: mp4, format: "mp4" };
      else if (hls.startsWith("https://")) episode.source = { url: hls, format: "hls" };
      return episode;
    })
    .sort((a, b) => a.number - b.number);
}

function toCard(drama: Drama): Drama {
  if (drama.description.length <= CARD_DESCRIPTION_LIMIT) return drama;
  return { ...drama, description: `${drama.description.slice(0, CARD_DESCRIPTION_LIMIT - 1).trimEnd()}…` };
}

function merge(...lists: Drama[][]): Drama[] {
  const seen = new Set<string>();
  return lists.flat().filter((drama) => {
    if (seen.has(drama.slug)) return false;
    seen.add(drama.slug);
    return true;
  });
}

type Lists = { trending: Drama[]; recommended: Drama[]; latest: Drama[]; all: Drama[] };

function getLists(): Promise<Lists> {
  return cached("lists", LIST_TTL, async () => {
    const [homepage, trending, recommended, forYou, ...latestPages] = await Promise.all([
      fetchData("/api/homepage"),
      fetchData("/api/trending"),
      fetchData("/api/recommended"),
      fetchData("/api/for-you"),
      ...LATEST_PAGES.map((page) => fetchData(`/api/latest?page=${page}`)),
    ]);
    const home = isObject(homepage) ? homepage : {};
    const lists = {
      trending: merge(mapBooks(trending), mapBooks(home["trending"])),
      recommended: merge(mapBooks(recommended), mapBooks(home["recommended"]), mapBooks(forYou)),
      latest: merge(mapBooks(home["latest"]), ...latestPages.map(mapBooks)),
    };
    const all = merge(lists.trending, lists.recommended, lists.latest).map(toCard);
    if (all.length === 0) throw new Error("Drama backend returned no dramas");
    return { ...lists, all };
  });
}

/** Every drama the backend currently lists. */
export async function getCatalog(): Promise<Drama[]> {
  return (await getLists()).all;
}

export async function getHome(): Promise<HomeData> {
  const [{ trending, recommended, latest, all }, genres] = await Promise.all([
    getLists(), getGenres().catch((): Genre[] => []),
  ]);
  const counts = new Map<string, number>();
  for (const drama of all) {
    for (const genre of drama.genres) counts.set(genre, (counts.get(genre) ?? 0) + 1);
  }
  const genreShelves = [...counts.entries()]
    .filter(([, count]) => count >= GENRE_SHELF_MIN_ITEMS)
    .sort((a, b) => b[1] - a[1])
    .slice(0, GENRE_SHELF_COUNT)
    .map(([genre]) => ({ title: genre, items: all.filter((d) => d.genres.includes(genre)) }));

  const shelves = [
    { title: "Trending Now", items: trending },
    { title: "Top Recommended", items: recommended },
    { title: "New Releases", items: latest },
    ...genreShelves,
  ]
    .map((shelf) => ({ title: shelf.title, items: shelf.items.slice(0, SHELF_LIMIT).map(toCard) }))
    .filter((shelf) => shelf.items.length > 0);

  const featured = (trending.length > 0 ? trending : all).slice(0, FEATURED_LIMIT).map(toCard);
  return { featured, shelves, genres };
}

export function getGenres(): Promise<Genre[]> {
  return cached("genres", LIST_TTL, async () => {
    const data = await fetchData("/api/categories");
    const genres = objects(data).flatMap((raw) => {
      const id = Number(raw["id"] ?? raw["typeTwoId"]);
      const name = text(raw["name"]) || text(raw["typeTwoName"]);
      return Number.isInteger(id) && id > 0 && name ? [{ id, name }] : [];
    });
    if (genres.length === 0) throw new Error("Drama backend returned no genres");
    return genres.sort((a, b) => a.name.localeCompare(b.name));
  });
}

export function getGenreDramas(genreId: number): Promise<Drama[]> {
  return cached(`genre:${genreId}`, LIST_TTL, async () =>
    mapBooks(await fetchData(`/api/category/${genreId}`)).map(toCard),
  );
}

export type SearchResult = { dramas: Drama[]; related: Drama[] };

/**
 * Asks the backend's search first. When it has nothing, ranks the backend's current listings,
 * plus the listings of any genre the search names, by how well they match.
 */
export async function searchDramas(query: string): Promise<SearchResult> {
  const [backendHits, catalog] = await Promise.all([
    fetchData(`/api/search?q=${encodeURIComponent(query)}`).then(mapBooks),
    getCatalog(),
  ]);
  let dramas = backendHits.map(toCard);
  let pool = catalog;
  if (dramas.length === 0) {
    const genres = matchingGenres(await getGenres().catch((): Genre[] => []), query).slice(
      0,
      SEARCH_GENRE_LIMIT,
    );
    const genreLists = await Promise.all(
      genres.map(async (genre) =>
        // A drama listed under a genre counts as that genre even when its own tags omit it.
        (await getGenreDramas(genre.id)).map((drama) =>
          drama.genres.includes(genre.name) ? drama : { ...drama, genres: [...drama.genres, genre.name] },
        ),
      ),
    );
    pool = merge(...genreLists, catalog);
    dramas = rankDramas(pool, query);
  }
  const related =
    dramas.length >= SEARCH_FEW_RESULTS
      ? []
      : dramas.length > 0
        ? relatedDramas(dramas, pool, SEARCH_RELATED_LIMIT)
        : catalog.slice(0, SEARCH_RELATED_LIMIT);
  return { dramas, related };
}

/** A drama with its episodes and related dramas, or null when the backend doesn't have it. */
export async function getDramaPage(slug: string): Promise<DramaPage | null> {
  const bookId = bookIdFromSlug(slug);
  if (!bookId) return null;

  const page = await cached<DramaPage | null>(`drama:${bookId}`, DETAIL_TTL, async () => {
    const [detail, chapters, genres] = await Promise.all([
      fetchData(`/api/drama/${bookId}`),
      fetchData(`/api/drama/${bookId}/chapters`),
      getGenres().catch((): Genre[] => []),
    ]);
    const drama = isObject(detail) ? mapBook({ ...detail, bookId }) : null;
    if (!drama) return null;

    const episodeList = mapChapters(chapters);
    const episodes = Math.max(drama.episodes ?? 0, episodeList.length);
    let related = mapBooks(isObject(detail) ? detail["recommends"] : null);
    if (related.length === 0) related = mapBooks(await fetchData(`/api/drama/${bookId}/related`));

    return {
      drama: { ...drama, episodeList, ...(episodes > 0 ? { episodes } : {}) },
      related: related.filter((other) => other.slug !== drama.slug).map(toCard),
      genres,
    };
  });
  return page;
}

/** The stream for one episode, or null when the backend has it locked or missing. */
export async function getEpisodeSource(slug: string, episode: number): Promise<EpisodeSource | null> {
  const page = await getDramaPage(slug);
  return page?.drama.episodeList?.find((item) => item.number === episode)?.source ?? null;
}
