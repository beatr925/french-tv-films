import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { BrowseResult, DramaPage, EpisodeSource, Genre, HomeData } from "./drama-types";
import {
  getCatalog,
  getDramaPage as loadDramaPage,
  getEpisodeSource,
  getGenreDramas,
  getGenres as loadGenres,
  getHome,
  searchDramas,
} from "./dramas.server";

export const getHomeData = createServerFn({ method: "GET" }).handler(
  async (): Promise<HomeData> => getHome(),
);

export const getGenres = createServerFn({ method: "GET" }).handler(
  async (): Promise<Genre[]> => loadGenres(),
);

// A search wins over a genre filter; with neither, the whole catalogue is returned.
export const getBrowseDramas = createServerFn({ method: "GET" })
  .inputValidator((input) =>
    z
      .object({
        q: z.string().trim().max(100).optional(),
        genre: z.number().int().positive().optional(),
      })
      .parse(input ?? {}),
  )
  .handler(async ({ data }): Promise<BrowseResult> => {
    if (data.q) return { dramas: await searchDramas(data.q), genre: null };
    if (data.genre !== undefined) {
      const [dramas, genres] = await Promise.all([getGenreDramas(data.genre), loadGenres()]);
      return { dramas, genre: genres.find((item) => item.id === data.genre) ?? null };
    }
    return { dramas: await getCatalog(), genre: null };
  });

// Returns null for an unknown slug; the route turns that into its not-found page.
export const getDramaPage = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }): Promise<DramaPage | null> => loadDramaPage(data.slug));

export const getEpisodeStream = createServerFn({ method: "GET" })
  .inputValidator((input) =>
    z
      .object({
        slug: z.string().min(1).max(200),
        episode: z.number().int().min(1).max(2000),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<EpisodeSource | null> => getEpisodeSource(data.slug, data.episode));
