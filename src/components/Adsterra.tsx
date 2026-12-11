import { useEffect, useRef } from "react";
import { ADSTERRA_CONFIG, type AdsterraBannerSize } from "@/lib/adsterra";

type AdOptions = {
  key: string;
  format: "iframe";
  height: number;
  width: number;
  params: Record<string, never>;
};

declare global {
  interface Window {
    atOptions?: AdOptions;
  }
}

let bannerInjectionQueue: Promise<void> = Promise.resolve();

export function SocialBar() {
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (document.querySelector('script[data-adsterra-social-bar="true"]')) return;

    const script = document.createElement("script");
    script.src = ADSTERRA_CONFIG.socialBar.src;
    script.async = true;
    script.dataset["cfasync"] = "false";
    script.dataset["adsterraSocialBar"] = "true";
    document.body.appendChild(script);
  }, []);

  return null;
}

export function AdsterraSlot({ size }: { size: AdsterraBannerSize }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const banner = ADSTERRA_CONFIG.banners[size];

  useEffect(() => {
    const container = containerRef.current;
    if (typeof document === "undefined" || !container) return;

    const injection = bannerInjectionQueue.then(
      () =>
        new Promise<void>((resolve) => {
          if (!container.isConnected || container.dataset["adsterraInitialized"] === "true") {
            resolve();
            return;
          }

          container.dataset["adsterraInitialized"] = "true";
          window.atOptions = {
            key: banner.key,
            format: "iframe",
            width: banner.width,
            height: banner.height,
            params: {},
          };

          const script = document.createElement("script");
          script.src = banner.src;
          script.async = false;
          script.dataset["cfasync"] = "false";
          script.onload = () => resolve();
          script.onerror = () => {
            console.error(`Failed to load Adsterra banner: ${banner.src}`);
            resolve();
          };
          container.appendChild(script);
        }),
    );

    bannerInjectionQueue = injection.catch((error: unknown) => {
      console.error("Failed to initialize Adsterra banner", error);
    });
  }, [banner]);

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full overflow-hidden [&_iframe]:!w-full [&_iframe]:max-w-full"
      style={{ maxWidth: `${banner.width}px`, minHeight: `${banner.height}px` }}
      role="complementary"
      aria-label="Advertisement"
    />
  );
}
