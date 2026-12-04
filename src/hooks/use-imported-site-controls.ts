import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";

const COOKIE_KEY = "shortical-cookie-notice-dismissed";

// Header and menu labels that lead to a page imported into this project.
const PAGE_BY_LABEL = {
  Shortical: "/",
  Home: "/",
  Browse: "/browse",
  Genres: "/genres",
  Newsroom: "/newsroom",
} as const;

function isPageLabel(label: string): label is keyof typeof PAGE_BY_LABEL {
  return label in PAGE_BY_LABEL;
}

function dramaSlugOf(link: HTMLAnchorElement): string | null {
  const slug = (link.getAttribute("href") ?? "").slice("/drama/".length).split(/[?#]/)[0] ?? "";
  return slug.length > 0 ? decodeURIComponent(slug) : null;
}

/**
 * Wires the controls the imported markup ships as plain buttons: header and
 * menu navigation, the phone menu drawer, the cookie notice and drama cards.
 */
export function useImportedSiteControls() {
  const navigate = useNavigate();

  useEffect(() => {
    const cookieNotice = document.querySelector<HTMLElement>('[aria-label="Cookie notice"]');
    const closeMenuButton = document.querySelector<HTMLElement>('[aria-label="Close menu"]');
    const drawer = closeMenuButton?.parentElement?.parentElement ?? null;
    const overlay = drawer?.previousElementSibling instanceof HTMLElement ? drawer.previousElementSibling : null;

    if (cookieNotice && window.localStorage.getItem(COOKIE_KEY) === "1") {
      cookieNotice.style.display = "none";
    }

    function setMenuOpen(open: boolean) {
      if (!drawer) return;
      drawer.style.transform = open ? "translateX(0)" : "translateX(100%)";
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      if (overlay) {
        overlay.style.opacity = open ? "1" : "0";
        overlay.style.pointerEvents = open ? "auto" : "none";
      }
    }

    function onClick(event: MouseEvent) {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      if (overlay && target === overlay) {
        setMenuOpen(false);
        return;
      }
      // Drama titles are plain links in the imported markup: open them without a full reload.
      const dramaLink = target.closest<HTMLAnchorElement>('a[href^="/drama/"]');
      if (dramaLink) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        const slug = dramaSlugOf(dramaLink);
        if (slug) {
          event.preventDefault();
          void navigate({ to: "/drama/$slug", params: { slug } });
        }
        return;
      }
      const button = target.closest("button");
      if (!button) return;
      const label = button.getAttribute("aria-label") ?? button.textContent?.trim() ?? "";

      if (cookieNotice?.contains(button)) {
        if (label === "Close" || label === "Accept All") {
          cookieNotice.style.display = "none";
          window.localStorage.setItem(COOKIE_KEY, "1");
        }
        return;
      }
      if (label === "Menu") {
        setMenuOpen(true);
        return;
      }
      if (label === "Close menu") {
        setMenuOpen(false);
        return;
      }
      // A card's poster and Play button open the drama its title links to.
      if (label.startsWith("Play ")) {
        const cardLink = button.closest(".group")?.querySelector<HTMLAnchorElement>('a[href^="/drama/"]');
        const slug = cardLink ? dramaSlugOf(cardLink) : null;
        if (slug) void navigate({ to: "/drama/$slug", params: { slug } });
        return;
      }
      const inHeader = button.closest("header") !== null;
      const inDrawer = drawer?.contains(button) ?? false;
      if ((inHeader || inDrawer) && isPageLabel(label)) {
        setMenuOpen(false);
        void navigate({ to: PAGE_BY_LABEL[label] });
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [navigate]);
}
