import { afterEach, describe, expect, it, vi } from "vitest";
import { dramaShareUrl, shareDrama } from "@/lib/share";

afterEach(() => vi.unstubAllGlobals());

describe("Drama sharing", () => {
  it("shares the public drama address rather than the editor's origin", () => {
    expect(dramaShareUrl("wolf-42000031845")).toBe("https://dramagin.lovable.app/drama/wolf-42000031845");
  });

  it("uses native sharing when available", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { share });
    expect(await shareDrama("Wolf", dramaShareUrl("wolf-123"))).toBe("shared");
    expect(share).toHaveBeenCalledWith({ title: "Wolf", url: "https://dramagin.lovable.app/drama/wolf-123" });
  });

  it("copies when native sharing is denied", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { share: vi.fn().mockRejectedValue(new Error("Denied")), clipboard: { writeText } });
    expect(await shareDrama("Wolf", dramaShareUrl("wolf-123"))).toBe("copied");
    expect(writeText).toHaveBeenCalledWith("https://dramagin.lovable.app/drama/wolf-123");
  });

  it("does not copy after a visitor cancels native sharing", async () => {
    const writeText = vi.fn();
    vi.stubGlobal("navigator", { share: vi.fn().mockRejectedValue(new DOMException("Cancelled", "AbortError")), clipboard: { writeText } });
    expect(await shareDrama("Wolf", dramaShareUrl("wolf-123"))).toBe("cancelled");
    expect(writeText).not.toHaveBeenCalled();
  });

  it("offers a manual link when browser copying is unavailable", async () => {
    vi.stubGlobal("navigator", {});
    expect(await shareDrama("Wolf", dramaShareUrl("wolf-123"))).toBe("manual");
    expect(document.querySelector("textarea")).toBeNull();
  });
});