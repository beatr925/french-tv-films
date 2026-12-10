import { describe, expect, it } from "vitest";
import { linkedGenres } from "@/lib/catalogue-seo";

describe("catalogue-only internal links", () => {
  it("links only to real backend categories that match a drama's tags", () => {
    expect(linkedGenres(["romance", "Unknown", "Korean Drama"], [
      { id: 12, name: "Romance" }, { id: 20, name: "Mafia" },
    ])).toEqual([{ id: 12, name: "Romance" }]);
  });
});