import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { formatCount } from "@/lib/drama-format";
import {
  findDrama,
  findRelatedDramas,
  resolveDramaDetails,
  resolveEpisodeSource,
} from "@/lib/dramas.server";
import { routeTree } from "@/routeTree.gen";

describe("drama pages", () => {
  it("routes a drama address to the drama detail page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/drama/crown-of-scars-250").at(-1)?.routeId).toBe("/drama/$slug");
  });

  it("finds a drama by its address and returns nothing for an unknown one", () => {
    expect(findDrama("crown-of-scars-250")?.title).toBe("Crown of Scars");
    expect(findDrama("does-not-exist")).toBeUndefined();
  });

  it("suggests other dramas that share a genre, never the drama itself or a repeated title", () => {
    const drama = findDrama("owned-by-the-wolf-2250")!;
    const related = findRelatedDramas(drama, 12);
    const titles = related.map((item) => item.title);
    expect(related.length).toBeGreaterThan(0);
    expect(titles).not.toContain(drama.title);
    expect(new Set(titles).size).toBe(titles.length);
    for (const item of related) {
      expect(item.genres.some((genre) => drama.genres.includes(genre))).toBe(true);
    }
  });

  it("lists episodes but plays nothing while no licensed source is set", async () => {
    const drama = await resolveDramaDetails("crown-of-scars-250");
    expect(drama?.episodeList).toHaveLength(17);
    expect(drama?.episodeList?.some((episode) => episode.source)).toBe(false);
    expect(await resolveEpisodeSource("crown-of-scars-250", 1)).toBeNull();
  });

  it("shows counts the way the site does", () => {
    expect(formatCount(209249)).toBe("209.2K");
    expect(formatCount(119_000_000)).toBe("119.0M");
    expect(formatCount(950)).toBe("950");
  });
});
