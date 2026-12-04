import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { DramaPage } from "./drama-types";
import { findDrama, findRelatedDramas } from "./dramas.server";

const RELATED_LIMIT = 12;

// Returns null for an unknown slug; the route turns that into its not-found page.
export const getDramaPage = createServerFn({ method: "GET" })
  .inputValidator((input) => z.object({ slug: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }): Promise<DramaPage | null> => {
    const drama = findDrama(data.slug);
    if (!drama) return null;
    return { drama, related: findRelatedDramas(drama, RELATED_LIMIT) };
  });
