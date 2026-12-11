import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { formatCount } from "@/lib/drama-format";
import { homeQuery } from "@/lib/drama-queries";
import type { Drama, HomeData } from "@/lib/drama-types";
import { HeroCarousel } from "../components/HeroCarousel";
import { LoadFailed, SiteFooter, SiteHeader } from "../components/SiteHeader";
import { UnavailablePage } from "@/components/UnavailablePage";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { CatalogueLinks } from "@/components/CatalogueLinks";
import type { Genre } from "@/lib/drama-types";
import { linkedGenres } from "@/lib/catalogue-seo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dramaShareUrl, shareDrama } from "@/lib/share";
import { AdsterraSlot } from "@/components/Adsterra";

const HOME_TITLE = `${SITE_NAME} — Watch Free Short Dramas Online`;
const HOME_DESCRIPTION =
  `Watch free short dramas online on ${SITE_NAME}: romance, revenge, werewolf, CEO and fantasy series in bite-sized vertical episodes. No app, no sign-up.`;

// Answers to what people ask search engines about short dramas; every claim is true of this site.
const HOME_ANSWERS = [
  {
    question: "Where can I watch free short dramas?",
    answer: `Right here. ${SITE_NAME} streams short dramas in your browser on any phone, tablet or computer. Pick a series from the shelves above or search by title, genre or story.`,
  },
  {
    question: `Is ${SITE_NAME} completely free?`,
    answer: `Yes. There is no subscription, no coins to buy and no account to create. Some episodes may not be available to play yet; the ones that are cost nothing.`,
  },
  {
    question: "Do I need an app to watch short dramas?",
    answer: `No. Unlike short drama apps you have to download, ${SITE_NAME} works straight from the web: open a drama, tap an episode and it plays.`,
  },
  {
    question: "What kinds of short dramas can I watch?",
    answer:
      "Vertical mini-series told in brief episodes: werewolf and fantasy romance, CEO and billionaire love stories, revenge and comeback plots, secret identities, mafia, marriage dramas and more.",
  },
];

const EMPTY_HOME: HomeData = { featured: [], shelves: [], genres: [] };

export const Route = createFileRoute("/")({
  // Resolve the first poster during SSR so browsers discover the main image immediately.
  loader: async ({ context }) => ({
    home: await context.queryClient.ensureQueryData(homeQuery()).catch((): HomeData => EMPTY_HOME),
  }),
  head: ({ loaderData }) => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: loaderData?.home.featured[0]?.poster.startsWith("https://") ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: HOME_TITLE },
      { name: "twitter:description", content: HOME_DESCRIPTION },
      ...(loaderData?.home.featured[0]?.poster.startsWith("https://") ? [
        { property: "og:image", content: loaderData.home.featured[0].poster },
        { name: "twitter:image", content: loaderData.home.featured[0].poster },
      ] : []),
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      ...(loaderData?.home.featured[0]?.poster ? [{ rel: "preload", as: "image", href: loaderData.home.featured[0].poster, fetchPriority: "high" as const }] : []),
    ],
  }),
  component: Index,
  errorComponent: ({ reset }) => {
    const router = useRouter();
    return <LoadFailed onRetry={() => { void router.invalidate(); reset(); }} />;
  },
  notFoundComponent: () => <UnavailablePage />,
});

function Index() {
  const { home } = Route.useLoaderData();
  return (
    <>
      <div className="bg-ink [min-height:100vh]">
        <SiteHeader />
        <h1 className="sr-only">{HOME_TITLE}</h1>
        <div className="relative w-full select-none overflow-hidden bg-ink py-8 md:py-12">
          <HeroCarousel slides={home.featured} />
        </div>
        <div className="bg-ink px-4 py-2">
          <AdsterraSlot size="468x60" />
        </div>
        <main className="mx-auto max-w-[1640px] space-y-8 px-4 pb-16 pt-6 md:space-y-10 md:px-[4vw]">
          <HomeShelves home={home} />
          <CatalogueLinks dramas={home.shelves.flatMap((shelf) => shelf.items)} genres={home.genres} />
          <section className="border-t border-ink-foreground/10 pt-10 text-left" aria-labelledby="about-heading">
            <h2 id="about-heading" className="text-xl font-bold text-ink-foreground md:text-2xl">
              Free short dramas, ready to watch online
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-foreground/60">
              {SITE_NAME} is a home for short drama series made for small screens. Browse{" "}
              <Link to="/browse" className="text-ink-foreground underline hover:text-primary">
                every drama
              </Link>{" "}
              or{" "}
              <Link to="/genres" className="text-ink-foreground underline hover:text-primary">
                pick a genre
              </Link>{" "}
              and start watching in one tap.
            </p>
            <dl className="mt-6 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {HOME_ANSWERS.map((item) => (
                <div key={item.question}>
                  <dt className="text-base font-semibold text-ink-foreground">{item.question}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink-foreground/60">{item.answer}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-foreground/65">
              <h3 className="text-base font-semibold text-ink-foreground">Choosing a short drama series</h3>
              <p className="mt-3">A genre is a useful starting point, but the story makes the difference. Compare the character's goal and the central conflict in each summary: a romance can also involve a family betrayal, while a fantasy series may revolve around a hidden identity. Follow the genre links on a series page to compare similar stories, or look through its related dramas for a different take on the same theme.</p>
              <p className="mt-3">Before choosing a long series, check its episode list. A listed episode count describes the series, not how many videos are currently playable; locks identify episodes that aren't available. The <Link to="/sitemap" className="text-primary underline underline-offset-4">A–Z drama index</Link> is useful when you know a title, while <Link to="/browse" className="text-primary underline underline-offset-4">the full short drama catalogue</Link> lets you compare stories before watching.</p>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}

const WATCHLIST_KEY = "dramagin-watchlist";
const IDLE_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20 [width:2.25rem]";
const SAVED_BUTTON = "h-9 flex items-center justify-center rounded-md transition-colors bg-primary text-ink-foreground hover:bg-primary-strong [width:2.25rem]";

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
        <p className="text-ink-foreground/70">The dramas couldn't be loaded right now.</p>
        <Button
          className="mt-4 rounded-md bg-primary px-5 py-2 text-sm font-semibold text-ink-foreground hover:bg-primary-strong"
          onClick={() => {
            queryClient.removeQueries({ queryKey: homeQuery().queryKey });
            void router.invalidate();
          }}
          type="button"
        >
          Try again
        </Button>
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
        <DramaShelf key={shelf.title} title={shelf.title} items={shelf.items} genres={home.genres} saved={saved} onToggleSaved={toggleSaved} />
      ))}
    </>
  );
}

function DramaShelf({
  title,
  items,
  genres,
  saved,
  onToggleSaved,
}: {
  title: string;
  items: Drama[];
  genres: Genre[];
  saved: string[];
  onToggleSaved: (slug: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const category = linkedGenres([title], genres)[0];

  function step(direction: 1 | -1) {
    const node = scroller.current;
    if (node) node.scrollBy({ left: direction * node.clientWidth * 0.8, behavior: "smooth" });
  }

  return (
    <section className="relative [content-visibility:auto] [contain-intrinsic-size:auto_320px]">
      <div className="flex items-center justify-between mb-3 [padding-left:0.25rem] [padding-right:0.25rem]">
        <h2 className="text-ink-foreground text-lg md:text-xl font-bold">{category ? <Link to="/browse" search={{ genre: category.id }} className="hover:text-primary">{title}</Link> : title}</h2>
        {title !== "My List" && <Link to="/browse" search={category ? { genre: category.id } : {}} className="ml-auto mr-4 text-sm text-ink-foreground/70 underline hover:text-primary">View all{category ? ` ${category.name} dramas` : " dramas"}</Link>}
        <div className="hidden md:flex items-center gap-2">
          {([-1, 1] as const).map((direction) => (
            <Button
              key={direction}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-foreground/10 text-ink-foreground transition-colors hover:bg-ink-foreground/20"
              aria-label={`Scroll ${title} ${direction === -1 ? "left" : "right"}`}
              onClick={() => step(direction)}
              type="button"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={direction === -1 ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
              </svg>
            </Button>
          ))}
        </div>
      </div>
      <div className={"group/row [&]:relative"}>
        <div ref={scroller} className={"flex gap-2 md:gap-3 [overflow-x:auto] [padding-bottom:0.25rem] [scrollbar-width:none]"}>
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
  const [manualLink, setManualLink] = useState("");

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function share() {
    const url = dramaShareUrl(drama.slug);
    const result = await shareDrama(drama.title, url);
    setManualLink(result === "manual" ? url : "");
    if (result === "copied") setCopied(true);
  }

  return (
          <div className={"w-[30%] sm:w-[22%] md:w-[16%] lg:w-[13%] shrink-0"}>
            <div className={"group [&]:relative [width:100%]"}>
              <div className={"rounded-lg bg-ink-foreground/5 [&]:aspect-[3/4] [&]:relative [overflow:hidden]"}>
                <Link className={"block h-full [&]:text-left [width:100%]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}>
                  <img className={"h-full transition-transform duration-300 group-hover:scale-105 [&]:object-cover [transition-property:transform] [transition-timing-function:cubic-bezier(0.4,0,0.2,1)] [width:100%]"} alt={drama.title} decoding="async" loading="lazy" src={posterSrc(drama.poster)} />
                </Link>
                <div className={"hidden md:flex inset-x-0 h-[62%] bg-linear-to-b from-ink-raised/95 to-ink flex-col translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none group-hover:pointer-events-auto [&]:absolute [&]:text-left [bottom:0px] [padding:0.75rem] [transition-property:transform] [transition-timing-function:cubic-bezier(0,0,0.2,1)]"}>
                  <div className={"text-ink-foreground/50 text-[11px] font-medium"}>{drama.genres[0] ?? "Drama"}</div>
                  <p className={"mt-1.5 text-ink-foreground/85 text-xs leading-snug line-clamp-4 [&]:flex-1 [-webkit-box-orient:vertical] [-webkit-line-clamp:4] [overflow:hidden]"}>{drama.description}</p>
                  <div className="mt-2.5 flex items-center [gap:0.375rem]">
                    <Link className={"flex items-center justify-center bg-primary hover:bg-primary-strong text-ink-foreground font-semibold text-sm py-2 rounded-md active:scale-95 transition-all [&]:flex-1 [gap:0.375rem]"} aria-label={`Play ${drama.title}`} to="/drama/$slug" params={{ slug: drama.slug }}><svg className="h-3.5 [width:0.875rem]" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.84A1.5 1.5 0 004 4.11v11.78a1.5 1.5 0 002.3 1.27l9.344-5.891a1.5 1.5 0 000-2.538L6.3 2.841z" /></svg>Play</Link>
                    <Button className={saved ? SAVED_BUTTON : IDLE_BUTTON} aria-label={saved ? "Remove from list" : "Add to list"} aria-pressed={saved} onClick={() => onToggleSaved(drama.slug)} type="button">
                      <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                      </svg>
                    </Button>
                    <Button className={copied ? SAVED_BUTTON : IDLE_BUTTON} aria-label={copied ? "Link copied" : "Share"} onClick={share} type="button">
{copied ? <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7" /></svg> : <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="18" cy="5" r="3" />
                        <circle cx="6" cy="12" r="3" />
                        <circle cx="18" cy="19" r="3" />
                        <line x1="8.59" x2="15.42" y1="13.51" y2="17.49" />
                        <line x1="15.41" x2="8.59" y1="6.51" y2="10.49" />
                      </svg>}
                    </Button>
                  </div>
                </div>
              </div>
              <div className={"mt-1.5 [&]:text-left [padding-left:0.125rem] [padding-right:0.125rem]"}>
                {manualLink && <><p role="status" className="text-xs text-ink-foreground/70">Copy this link to share:</p><Input aria-label="Share link" readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()} className="mt-1 text-ink-foreground" /></>}
                <h3 className={"text-ink-foreground/90 text-xs sm:text-sm font-medium leading-tight line-clamp-2 h-[2.5em] [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [overflow:hidden]"}>
                  <Link className={"hover:text-ink-foreground transition-colors"} to="/drama/$slug" params={{ slug: drama.slug }}>{drama.title}</Link>
                </h3>
                {drama.viewCount !== undefined ? <p className={"text-ink-foreground/40 text-[10px] sm:text-xs mt-1 flex items-center gap-1"}><svg className="h-3 shrink-0 [width:0.75rem]" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z" /><path clipRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" fillRule="evenodd" /></svg>{formatCount(drama.viewCount)}</p> : drama.episodes !== undefined ? <p className={"text-ink-foreground/40 text-[10px] sm:text-xs mt-1 flex items-center gap-1"}>{drama.episodes} episodes</p> : null}
              </div>
            </div>
          </div>
  );
}

