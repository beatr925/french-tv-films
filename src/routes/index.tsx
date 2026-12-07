import type { CSSProperties } from "react";
import { Suspense, useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Await, createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { formatCount } from "@/lib/drama-format";
import { homeQuery } from "@/lib/drama-queries";
import type { Drama, HomeData } from "@/lib/drama-types";
import capturedCSS from "../styles/pages/index.css?raw";
import { HeroCarousel } from "../components/HeroCarousel";
import { SiteFooter, SiteHeader } from "../components/SiteHeader";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const HOME_TITLE = `${SITE_NAME} — Watch Free Vertical Short Dramas Online`;
const HOME_DESCRIPTION =
  `Watch vertical short dramas on ${SITE_NAME}: trending series, romance, fantasy, revenge and more, one short episode at a time.`;

const EMPTY_HOME: HomeData = { featured: [], shelves: [] };

export const Route = createFileRoute("/")({
  // Not awaited: the header renders at once; the carousel and shelves stream in from the backend.
  loader: ({ context }) => ({
    home: context.queryClient.fetchQuery(homeQuery()).catch((): HomeData => EMPTY_HOME),
  }),
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: Index,
});

function Index() {
  const { home } = Route.useLoaderData();
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="bg-ink [min-height:100vh]">
        <SiteHeader />
        <h1 className="sr-only">{HOME_TITLE}</h1>
            <div className={"pt-20 \x6dd:\x70t-[\x3120px] pb-12 \x6dd:\x70b-[\x348px] [&]:relative [&]:select-none [overflow:hidden] [width:100%]"} style={{ background: "linear-gradient(rgb(10, 10, 10) 0%, rgb(16, 8, 24) 50%, rgb(10, 10, 10) 100%)" }}>
          <Suspense fallback={<div aria-busy="true" style={{ height: "453px" }} />}>
            <Await promise={home}>{(data) => <HeroCarousel slides={data.featured} />}</Await>
          </Suspense>
        </div>
          <main className={"max-w-[1640px] \x6dx-auto \x70x-4 \x6dd:\x70x-[\x34vw] \x73pace-y-8 \x6dd:\x73pace-y-10 [padding-bottom:4rem] [padding-top:1.5rem]"}>
          <Suspense fallback={<ShelfSkeleton />}>
            <Await promise={home}>{(data) => <HomeShelves home={data} />}</Await>
          </Suspense>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

const WATCHLIST_KEY = "dramagin-watchlist";
const IDLE_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-white/10 text-white hover:bg-white/20 [width:2.25rem]";
const SAVED_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-[#f70367] text-white hover:bg-[#d9025a] [width:2.25rem]";
const CARD_WIDTH = "w-[30%] \x73m:\x77-[\x322%] \x6dd:\x77-[\x316%] \x6cg:\x77-[\x313%] shrink-0";

// The backend's cover addresses end in a resize suffix ("@w=240&h=400") that the image host rejects.
function posterSrc(poster: string): string {
  return poster.replace(/@w=\d+&h=\d+$/, "");
}

function readWatchlist(): string[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(WATCHLIST_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((slug): slug is string => typeof slug === "string") : [];
  } catch {
    return [];
  }
}

function HomeShelves({ home }: { home: HomeData }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [saved, setSaved] = useState<string[]>([]);

  // Read after mount: the server has no watchlist, so reading it during render would mismatch.
  useEffect(() => setSaved(readWatchlist()), []);

  function toggleSaved(slug: string) {
    setSaved((current) => {
      const next = current.includes(slug) ? current.filter((s) => s !== slug) : [slug, ...current];
      try {
        window.localStorage.setItem(WATCHLIST_KEY, JSON.stringify(next));
      } catch {
        // Private browsing can refuse storage; the list still works until the page closes.
      }
      return next;
    });
  }

  if (home.shelves.length === 0) {
    return (
      <section className="py-16 text-center">
        <p className="text-white/70">The dramas couldn't be loaded right now.</p>
        <button
          className="mt-4 rounded-md bg-[#f70367] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d9025a]"
          onClick={() => {
            queryClient.removeQueries({ queryKey: homeQuery().queryKey });
            void router.invalidate();
          }}
          type="button"
        >
          Try again
        </button>
      </section>
    );
  }

  // My List can only show saved dramas the backend still lists on the home page.
  const listed = new Map(home.shelves.flatMap((shelf) => shelf.items).map((drama) => [drama.slug, drama]));
  const shelves = [
    { title: "My List", items: saved.flatMap((slug) => listed.get(slug) ?? []) },
    ...home.shelves,
  ].filter((shelf) => shelf.items.length > 0);

  return (
    <>
      {shelves.map((shelf) => (
        <DramaShelf key={shelf.title} title={shelf.title} items={shelf.items} saved={saved} onToggleSaved={toggleSaved} />
      ))}
    </>
  );
}

function DramaShelf({
  title,
  items,
  saved,
  onToggleSaved,
}: {
  title: string;
  items: Drama[];
  saved: string[];
  onToggleSaved: (slug: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);

  function step(direction: 1 | -1) {
    const node = scroller.current;
    if (node) node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className={"[&]:relative"}>
      <div className="flex items-center justify-between mb-3 [padding-left:0.25rem] [padding-right:0.25rem]">
        <h2 className={"text-white \x74ext-lg \x6dd:\x74ext-xl \x66ont-bold"}>{title}</h2>
        <div className="hidden md:flex items-center gap-2">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label={`Scroll ${title} ${direction === -1 ? "left" : "right"}`}
              onClick={() => step(direction)}
              type="button"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={direction === -1 ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className={"group/row [&]:relative"}>
        <div ref={scroller} className={"flex gap-2 \x6dd:\x67ap-3 [overflow-x:auto] [padding-bottom:0.25rem] [scrollbar-width:none]"}>
          {items.map((drama) => (
            <DramaCard key={drama.slug} drama={drama} saved={saved.includes(drama.slug)} onToggleSaved={onToggleSaved} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DramaCard({
  drama,
  saved,
  onToggleSaved,
}: {
  drama: Drama;
  saved: boolean;
  onToggleSaved: (slug: string) => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = new URL(`/drama/${encodeURIComponent(drama.slug)}`, window.location.origin).href;
    try {
      if (typeof navigator.share === "function") {
        await navigator.share({ title: drama.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch (error) {
      // Closing the share sheet is not a failure; anything else falls back to copying.
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
      } catch {
        window.prompt("Copy this link", url);
      }
    }
  }

  return (
          <div className={"w-[30%] \x73m:\x77-[\x322%] \x6dd:\x77-[\x316%] \x6cg:\x77-[\x313%] shrink-0"}>
            <div className={"group [&]:relative [width:100%]"}>
              <div className={"rounded-lg \x62g-white/\x35 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                <Link className={"block h-full [&]:text-left [width:100%]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}>
                  <img className={"h-full \x74ransition-transform \x64uration-300 \x67roup-hover:\x73cale-105 [&]:object-cover [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt={drama.title} decoding="async" loading="lazy" src={posterSrc(drama.poster)} />
                </Link>
                <div className={"hidden \x6dd:\x66lex \x69nset-x-0 h-[62%] \x62g-linear-to-b \x66rom-[#\x3141418]/\x395 \x74o-[#\x30a0a0d] flex-col \x74ranslate-y-full \x67roup-hover:\x74ranslate-y-0 \x74ransition-transform \x64uration-300 pointer-events-none \x67roup-hover:\x70ointer-events-auto [&]:absolute [&]:text-left [bottom:0px] [padding:0.75rem] [transition-property:transform] [transition-timing-function:cubic-bezier(0,0,0.2,1)]"}>
                  <div className={"\x74ext-white/\x350 text-[11px] \x66ont-medium"}>{drama.genres[0] ?? "Drama"}</div>
                  <p className={"mt-1.5 \x74ext-white/\x385 \x74ext-xs \x6ceading-snug \x6cine-clamp-4 [&]:flex-1 [-webkit-box-orient:vertical] [-webkit-line-clamp:4] [overflow:hidden]"}>{drama.description}</p>
                  <div className="mt-2.5 flex items-center [gap:0.375rem]">
                    <Link className={"flex items-center justify-center \x62g-[#\x6670367] \x68over:\x62g-[#\x649025a] text-white \x66ont-semibold \x74ext-sm \x70y-2 rounded-md \x61ctive:\x73cale-95 transition-all [&]:flex-1 [gap:0.375rem]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}><svg className="h-3.5 [width:0.875rem]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" /></svg>Play</Link>
                    <button className={saved ? SAVED_BUTTON : IDLE_BUTTON} aria-label={saved ? "Remove from list" : "Add to list"} aria-pressed={saved} onClick={() => onToggleSaved(drama.slug)} type="button">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </button>
                    <button className={copied ? SAVED_BUTTON : IDLE_BUTTON} aria-label={copied ? "Link copied" : "Share"} onClick={share} type="button">
{copied ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg> : <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                      </svg>}
                    </button>
                  </div>
                </div>
              </div>
              <div className={"mt-1.5 [&]:text-left [padding-left:0.125rem] [padding-right:0.125rem]"}>
                <h3 className={"\x74ext-white/\x390 \x74ext-xs \x73m:\x74ext-sm \x66ont-medium \x6ceading-tight \x6cine-clamp-2 h-[2.5em] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>
                  <Link className={"\x68over:\x74ext-white transition-colors"} to="/drama/$slug" params={{ slug: drama.slug }}>{drama.title}</Link>
                </h3>
                {drama.viewCount !== undefined ? <p className={"\x74ext-white/\x340 text-[10px] \x73m:\x74ext-xs mt-1 flex items-center gap-1"}><svg className="h-3 shrink-0 [width:0.75rem]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path clipRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" fillRule="evenodd" /></svg>{formatCount(drama.viewCount)}</p> : drama.episodes !== undefined ? <p className={"\x74ext-white/\x340 text-[10px] \x73m:\x74ext-xs mt-1 flex items-center gap-1"}>{drama.episodes} episodes</p> : null}
              </div>
            </div>
          </div>
  );
}

function ShelfSkeleton() {
  return (
    <section aria-busy="true" aria-label="Loading dramas">
      <div className="mb-3 h-6 w-40 rounded bg-white/10" />
      <div className="flex gap-2 md:gap-3 [overflow:hidden]">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className={CARD_WIDTH}>
            <div className="animate-pulse rounded-lg bg-white/5 [aspect-ratio:3/4]" />
          </div>
        ))}
      </div>
    </section>
  );
}
