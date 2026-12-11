import { describe, expect, it } from "vitest";
import { dramaRecoveryQuery, linkedGenres, recoveryDramas } from "@/lib/catalogue-seo";

describe("catalogue-only internal links", () => {
  it("links only to real backend categories that match a drama's tags", () => {
    expect(linkedGenres(["romance", "Unknown", "Korean Drama"], [
      { id: 12, name: "Romance" }, { id: 20, name: "Mafia" },
    ])).toEqual([{ id: 12, name: "Romance" }]);
  });
  it("uses an unavailable address as a title hint without its obsolete id", () => {
    expect(dramaRecoveryQuery("wolf-king-232")).toBe("wolf king");
  });
  it("recommends only supplied current dramas, never the unavailable drama", () => {
    const current = [{ slug: "moon-pack-42000000001", title: "Moon Pack", genres: ["Werewolves"], description: "A pack rivalry", poster: "" }];
    expect(recoveryDramas(current, "missing wolf king")).toEqual(current);
    expect(recoveryDramas([], "missing wolf king")).toEqual([]);
  });
});