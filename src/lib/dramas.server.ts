import type { Drama, DramaEpisode, EpisodeSource } from "./drama-types";

// Paste your existing `const DRAMAS: Drama[] = [ ... ];` above this line.

const BY_SLUG = new Map(DRAMAS.map((drama) => [drama.slug, drama]));

type CacheEntry<T> = { value: T; expiresAt: number };
const cache = new Map<string, CacheEntry<unknown>>();

function getCached<T>(key: string): T | undefined {
  const hit = cache.get(key);
  if (!hit) return undefined;
  if (Date.now() > hit.expiresAt) {
    cache.delete(key);
    return undefined;
  }
  return hit.value as T;
}

function setCached<T>(key: string, value: T, ttlMs: number): T {
  cache.set(key, { value, expiresAt: Date.now() + ttlMs });
  return value;
}

export function findDrama(slug: string): Drama | undefined {
  return BY_SLUG.get(slug);
}

/** Other dramas sharing a genre with this one, closest matches first. */
export function findRelatedDramas(drama: Drama, limit: number): Drama[] {
  const genres = new Set(drama.genres);
  const seenTitles = new Set([drama.title]);
  return DRAMAS.map((other) => ({
    other,
    shared: other.genres.filter((genre) => genres.has(genre)).length,
  }))
    .filter((entry) => entry.shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared || (b.other.viewCount ?? 0) - (a.other.viewCount ?? 0),
    )
    .filter((entry) => {
      if (seenTitles.has(entry.other.title)) return false;
      seenTitles.add(entry.other.title);
      return true;
    })
    .slice(0, limit)
    .map((entry) => entry.other);
}

function parseNumericIdFromSlug(slug: string): string | undefined {
  const match = slug.match(/-(\d+)$/);
  return match?.[1];
}

async function fetchJsonSafe(
  url: string,
  timeoutMs = 6000,
): Promise<unknown | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json, text/plain, */*",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
      },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function buildPlaceholderEpisodes(count?: number): DramaEpisode[] {
  const total = count ?? 0;
  return Array.from({ length: total }, (_, idx) => ({
    number: idx + 1,
    title: `Episode ${idx + 1}`,
  }));
}

function extractEpisodesFromPayload(
  payload: unknown,
  fallbackCount?: number,
): DramaEpisode[] {
  const rawList = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
      ? ((payload as Record<string, unknown>).episodes ??
        (payload as Record<string, unknown>).episodeList ??
        (payload as Record<string, unknown>).list ??
        (payload as Record<string, unknown>).data)
      : null;

  if (Array.isArray(rawList) && rawList.length > 0) {
    return rawList
      .map((item, idx) => {
        if (!item || typeof item !== "object") return null;
        const obj = item as Record<string, unknown>;
        const epNum = Number(
          obj.number ??
            obj.episode ??
            obj.episodeNumber ??
            obj.chapterIndex ??
            obj.index ??
            idx + 1,
        );
        const streamUrl = String(
          obj.streamUrl ??
            obj.m3u8 ??
            obj.url ??
            obj.playUrl ??
            obj.videoUrl ??
            obj.videoPath ??
            "",
        ).trim();
        const format: "hls" | "mp4" = streamUrl.includes(".m3u8")
          ? "hls"
          : "mp4";
        return {
          number: Number.isFinite(epNum) && epNum > 0 ? epNum : idx + 1,
          title: String(obj.title ?? obj.name ?? `Episode ${idx + 1}`),
          thumbnail:
            typeof obj.thumbnail === "string"
              ? obj.thumbnail
              : typeof obj.cover === "string"
                ? obj.cover
                : undefined,
          duration:
            typeof obj.duration === "string" ? obj.duration : undefined,
          locked: Boolean(obj.locked ?? obj.isVip ?? false),
          source: streamUrl ? { url: streamUrl, format } : undefined,
        } satisfies DramaEpisode;
      })
      .filter((ep): ep is DramaEpisode => ep !== null);
  }

  return buildPlaceholderEpisodes(fallbackCount);
}

function getUpstreamBaseUrls(): string[] {
  const envUrl =
    typeof process !== "undefined" ? process.env?.DRAMA_UPSTREAM_URL : undefined;
  return [
    envUrl,
    "https://dramabox.sansekai.my.id",
    "https://www.dramaboxdb.com",
  ].filter((u): u is string => Boolean(u && u.trim().length > 0));
}

export async function resolveDramaDetails(
  slug: string,
): Promise<Drama | undefined> {
  const cached = getCached<Drama>(`drama:${slug}`);
  if (cached) return cached;

  const base = findDrama(slug);
  if (!base) return undefined;

  const upstreamId = base.sourceId ?? parseNumericIdFromSlug(slug);
  if (!upstreamId) {
    return setCached(
      `drama:${slug}`,
      { ...base, episodeList: buildPlaceholderEpisodes(base.episodes) },
      15 * 60 * 1000,
    );
  }

  for (const baseUrl of getUpstreamBaseUrls()) {
    const clean = baseUrl.replace(/\/+$/, "");
    const candidateUrls = [
      `${clean}/api/dramabox/allepisode?bookId=${encodeURIComponent(upstreamId)}`,
      `${clean}/api/episodes/${encodeURIComponent(upstreamId)}`,
    ];

    for (const url of candidateUrls) {
      const json = await fetchJsonSafe(url);
      const episodeList = extractEpisodesFromPayload(json, base.episodes);
      const hasPlayable = episodeList.some((ep) => Boolean(ep.source?.url));
      if (hasPlayable || episodeList.length > 0) {
        return setCached(
          `drama:${slug}`,
          {
            ...base,
            sourceId: upstreamId,
            episodes:
              Math.max(base.episodes ?? 0, episodeList.length) || undefined,
            episodeList,
          },
          15 * 60 * 1000,
        );
      }
    }
  }

  return setCached(
    `drama:${slug}`,
    {
      ...base,
      sourceId: upstreamId,
      episodeList: buildPlaceholderEpisodes(base.episodes),
    },
    10 * 60 * 1000,
  );
}

export async function resolveEpisodeSource(
  slug: string,
  episodeNumber: number,
): Promise<EpisodeSource | null> {
  const cacheKey = `stream:${slug}:${episodeNumber}`;
  const cached = getCached<EpisodeSource>(cacheKey);
  if (cached) return cached;

  const drama = await resolveDramaDetails(slug);
  const matchingEpisode = drama?.episodeList?.find(
    (ep) => ep.number === episodeNumber,
  );
  if (matchingEpisode?.source?.url) {
    return setCached(cacheKey, matchingEpisode.source, 5 * 60 * 1000);
  }

  const upstreamId = drama?.sourceId ?? parseNumericIdFromSlug(slug);
  if (!upstreamId) return null;

  for (const baseUrl of getUpstreamBaseUrls()) {
    const clean = baseUrl.replace(/\/+$/, "");
    const playCandidates = [
      `${clean}/api/dramabox/play/${encodeURIComponent(upstreamId)}/${episodeNumber}`,
      `${clean}/api/play/${encodeURIComponent(upstreamId)}/${episodeNumber}`,
    ];

    for (const url of playCandidates) {
      const json = await fetchJsonSafe(url);
      if (!json || typeof json !== "object") continue;
      const obj = json as Record<string, unknown>;
      const streamUrl = String(
        obj.streamUrl ??
          obj.m3u8 ??
          obj.url ??
          obj.playUrl ??
          obj.videoUrl ??
          obj.videoPath ??
          "",
      ).trim();
      if (streamUrl) {
        const source: EpisodeSource = {
          url: streamUrl,
          format: streamUrl.includes(".m3u8") ? "hls" : "mp4",
          quality: typeof obj.quality === "string" ? obj.quality : undefined,
        };
        return setCached(cacheKey, source, 5 * 60 * 1000);
      }
    }
  }

  return null;
}
