import { StrictMode } from "react";
import { render, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AdsterraSlot, SocialBar } from "@/components/Adsterra";
import { ADSTERRA_CONFIG } from "@/lib/adsterra";

describe("Adsterra placements", () => {
  it("injects the Social Bar once and serializes banner slots in StrictMode", async () => {
    render(
      <StrictMode>
        <SocialBar />
        <AdsterraSlot size="320x50" />
        <AdsterraSlot size="468x60" />
      </StrictMode>,
    );

    await waitFor(() => {
      expect(document.querySelectorAll('script[data-adsterra-social-bar="true"]')).toHaveLength(1);
      expect(
        document.querySelectorAll('script[src^="https://bancadeltempoidea.org/22/"]'),
      ).toHaveLength(1);
    });

    const firstBanner = document.querySelector<HTMLScriptElement>(
      `script[src="${ADSTERRA_CONFIG.banners["320x50"].src}"]`,
    );
    expect(firstBanner).not.toBeNull();
    firstBanner?.dispatchEvent(new Event("load"));

    await waitFor(() => {
      expect(
        document.querySelector(`script[src="${ADSTERRA_CONFIG.banners["468x60"].src}"]`),
      ).not.toBeNull();
    });

    document
      .querySelector<HTMLScriptElement>(`script[src="${ADSTERRA_CONFIG.banners["468x60"].src}"]`)
      ?.dispatchEvent(new Event("load"));
  });
});
