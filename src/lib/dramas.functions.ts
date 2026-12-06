import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Drama, DramaPage, EpisodeSource } from "./drama-types";
import {
  findDramaAsync,
  findRelatedDramas,
  getLiveCatalog,
  resolveDramaDetails,
  resolveEpisodeSource,
} from "./dramas.server";

const RELATED_LIMIT = 12;

export const getBrowseDramas = createServerFn({ method: "GET" }).handler(
  async (): Promise<Drama[]> => {
    return getLiveCatalog();
  },
);

// Returns null for an unknown slug; the route turns that into its not-found page.
export const getDramaPage = createServerFn({ method: "GET" })
  .inputValidator((input) =>
    z.object({ slug: z.string().min(1).max(200) }).parse(input),
  )
  .handler(async ({ data }): Promise<DramaPage | null> => {
    const base = await findDramaAsync(data.slug);
    if (!base) return null;
    const drama = (await resolveDramaDetails(data.slug)) ?? base;
    return { drama, related: findRelatedDramas(drama, RELATED_LIMIT) };
  });

export const getEpisodeStream = createServerFn({ method: "GET" })
  .inputValidator(
    (input) =>
      z
        .object({
          slug: z.string().min(1).max(200),
          episode: z.number().int().min(1).max(500),
        })
        .parse(input),
  )
  .handler(async ({ data }): Promise<EpisodeSource | null> => {
    return resolveEpisodeSource(data.slug, data.episode);
  });
