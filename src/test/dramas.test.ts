import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { formatCount } from "@/lib/drama-format";
import {
  bookIdFromSlug,
  filterDramas,
  mapBook,
  mapBooks,
  mapChapters,
} from "@/lib/dramas.server";
import { routeTree } from "@/routeTree.gen";

const book = {
  bookId: "42000038339",
  bookName: "Caged by the Wolf King",
  coverWap: "https://img.example.com/42000038339.jpg@w=240&h=400",
  introduction: "Elvira is forced to wed ruthless Prince Leon.",
  totalEpisodes: 30,
  playCount: "13.5K",
  tags: ["Fantasy", "Werewolves"],
};

describe("drama pages", () => {
  it("routes a drama address to the drama detail page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(
      router.matchRoutes("/drama/caged-by-the-wolf-king-42000038339").at(-1)?.routeId,
    ).toBe("/drama/$slug");
  });

  it("turns a backend drama into a page address that carries its backend id", () => {
    const drama = mapBook(book);
    expect(drama).toMatchObject({
      slug: "caged-by-the-wolf-king-42000038339",
      title: "Caged by the Wolf King",
      poster: "https://img.example.com/42000038339.jpg",
      episodes: 30,
      viewCount: 13500,
      genres: ["Fantasy", "Werewolves"],
    });
    expect(bookIdFromSlug(drama!.slug)).toBe("42000038339");
  });

  it("treats an address without a backend id as unknown, so old built-in dramas no longer open", () => {
    expect(bookIdFromSlug("the-shoguns-secret-weapon-232")).toBeNull();
    expect(bookIdFromSlug("does-not-exist")).toBeNull();
  });

  it("skips backend entries without an id or title and never lists a drama twice", () => {
    expect(mapBooks([book, book, { bookName: "No id" }, { bookId: "42000000001" }])).toHaveLength(1);
  });

  it("gives a stream only to unlocked episodes", () => {
    const episodes = mapChapters([
      { chapterIndex: 2, isLocked: true },
      { chapterIndex: 1, isLocked: false, mp4: "https://video.example.com/1.mp4" },
    ]);
    expect(episodes.map((episode) => episode.number)).toEqual([1, 2]);
    expect(episodes[0]?.source).toEqual({ url: "https://video.example.com/1.mp4", format: "mp4" });
    expect(episodes[1]?.locked).toBe(true);
    expect(episodes[1]?.source).toBeUndefined();
  });

  it("searches titles, genres and descriptions, title matches first", () => {
    const dramas = mapBooks([
      { ...book, bookId: "42000000002", bookName: "Office Romance", introduction: "A wolf in the office." },
      book,
    ]);
    expect(filterDramas(dramas, "wolf").map((drama) => drama.title)).toEqual([
      "Caged by the Wolf King",
      "Office Romance",
    ]);
    expect(filterDramas(dramas, "werewolves king")).toHaveLength(1);
    expect(filterDramas(dramas, "zombie")).toHaveLength(0);
  });

  it("shows counts the way the site does", () => {
    expect(formatCount(209249)).toBe("209.2K");
    expect(formatCount(119_000_000)).toBe("119.0M");
    expect(formatCount(950)).toBe("950");
  });
});
