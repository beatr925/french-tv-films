import { SITE_URL } from "./site";

export function dramaShareUrl(slug: string): string {
  return `${SITE_URL}/drama/${encodeURIComponent(slug)}`;
}

/** Share only public links; preview permissions may deny both native sharing and clipboard access. */
export async function shareDrama(title: string, url: string): Promise<"shared" | "copied" | "cancelled" | "manual"> {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ title, url });
      return "shared";
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return "cancelled";
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    // Older browsers and embedded previews may not expose the Clipboard API.
  }

  const input = document.createElement("textarea");
  input.value = url;
  input.setAttribute("readonly", "");
  input.setAttribute("aria-label", "Share link");
  input.style.position = "fixed";
  input.style.opacity = "0";
  const focused = document.activeElement;
  document.body.append(input);
  input.select();
  try {
    return typeof document.execCommand === "function" && document.execCommand("copy") ? "copied" : "manual";
  } catch {
    return "manual";
  } finally {
    input.remove();
    if (focused instanceof HTMLElement) focused.focus();
  }
}