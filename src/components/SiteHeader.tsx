import { Link } from "@tanstack/react-router";

const LOGO = "/site-assets/f1150b36b175c0b7-ac098b9862896117b92119f9ca8cabee.png";

const NAV_LINK = "whitespace-nowrap text-sm text-ink-foreground/70 transition-colors hover:text-ink-foreground";

/** Header for pages built outside the imported markup; mirrors the imported site's header. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-ink/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1640px] items-center gap-4 px-4 md:h-16 md:gap-10 md:px-[4vw]">
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img className="h-7 w-auto md:h-8" alt="" height={32} width={32} src={LOGO} />
          <span className="text-lg font-bold text-ink-foreground md:text-xl">Shortical</span>
        </Link>
        <nav className="min-w-0 flex-1" aria-label="Main navigation">
          <ul className="flex items-center gap-5 overflow-x-auto [scrollbar-width:none] lg:gap-7">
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
            <li className="shrink-0">
              <Link to="/newsroom" className={NAV_LINK}>
                Newsroom
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-foreground/5 bg-ink-raised">
      <div className="mx-auto flex max-w-[1640px] flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-[4vw]">
        <div>
          <div className="flex items-center gap-2.5">
            <img className="h-8 w-auto" alt="" height={32} width={32} src={LOGO} loading="lazy" />
            <span className="text-xl font-bold tracking-tight text-ink-foreground">Shortical</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-foreground/50">
            Shortical is your go-to streaming app for premium short dramas, made to watch anytime, anywhere.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-foreground/60">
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
                Sitemap
              </Link>
            </li>
            <li>
              <Link to="/newsroom" className="transition-colors hover:text-ink-foreground">
                Newsroom
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
