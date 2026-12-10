import type { ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import { Button } from "@/components/ui/button";

const LOGO = "/site-assets/dramagin-logo.png";

const NAV_LINK =
  "whitespace-nowrap text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground";

/** Site header: brand, main navigation and the search box. */
export function SiteHeader() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 z-40 bg-ink/95 text-left backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1640px] items-center gap-3 px-4 md:h-16 md:gap-8 md:px-[4vw]">
        <Link to="/" aria-label={`${SITE_NAME} home`} className="flex shrink-0 items-center gap-2">
          <img className="h-9 w-9" alt="" height={36} width={36} src={LOGO} />
          <span className="hidden text-lg font-bold text-ink-foreground sm:inline md:text-xl">
            {SITE_NAME}
          </span>
        </Link>
        <nav className="min-w-0 flex-1" aria-label="Main navigation">
          <ul className="flex items-center gap-4 overflow-x-auto [scrollbar-width:none] lg:gap-7">
            <li className="shrink-0">
              <Link to="/" className={NAV_LINK}>
                Home
              </Link>
            </li>
            <li className="shrink-0">
              <Link to="/browse" className={NAV_LINK}>
                Browse
              </Link>
            </li>
            <li className="shrink-0">
              <Link to="/genres" className={NAV_LINK}>
                Genres
              </Link>
            </li>
          </ul>
        </nav>
        <form
          role="search"
          className="flex w-28 shrink-0 items-center gap-2 rounded-full bg-ink-foreground/10 px-3 py-1.5 focus-within:ring-2 focus-within:ring-primary sm:w-56"
          onSubmit={(event) => {
            event.preventDefault();
            const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
            void navigate({ to: "/browse", search: q ? { q } : {} });
          }}
        >
          <Search className="h-4 w-4 shrink-0 text-ink-foreground/60" aria-hidden="true" />
          <input
            type="search"
            name="q"
            maxLength={100}
            placeholder="Search"
            aria-label="Search dramas"
            className="w-full min-w-0 bg-transparent text-sm text-ink-foreground placeholder:text-ink-foreground/50 focus:outline-hidden"
          />
        </form>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-foreground/5 bg-ink-raised text-left">
      <div className="mx-auto flex max-w-[1640px] flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-[4vw]">
        <div>
          <div className="flex items-center gap-2.5">
            <img className="h-9 w-9" alt="" height={36} width={36} src={LOGO} loading="lazy" />
            <span className="text-xl font-bold tracking-tight text-ink-foreground">{SITE_NAME}</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/50">{SITE_TAGLINE}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-foreground/60">
            <li><Link to="/" className="transition-colors hover:text-ink-foreground">Home</Link></li>
            <li>
              <Link to="/browse" className="transition-colors hover:text-ink-foreground">
                Browse
              </Link>
            </li>
            <li>
              <Link to="/genres" className="transition-colors hover:text-ink-foreground">
                Genres
              </Link>
            </li>
            <li>
              <Link to="/sitemap" className="transition-colors hover:text-ink-foreground">
                Site index
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}

/** Header, page body and footer for pages built on the app's own colours. */
export function SitePage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-ink font-sans text-ink-foreground">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1640px] flex-1 px-4 py-6 text-left md:px-[4vw] md:py-10">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

/** Message with a retry button, for a page whose dramas failed to load. */
export function LoadFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <SitePage>
      <div className="mx-auto max-w-md py-20 text-center">
        <h1 className="text-xl font-bold">The dramas couldn't be loaded right now</h1>
        <Button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong"
        >
          Try again
        </Button>
      </div>
    </SitePage>
  );
}
