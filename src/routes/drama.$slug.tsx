import { useState, type ReactNode } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  createFileRoute,
  Link,
  notFound,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { Check, Eye, ListVideo, Lock, Play, Share2 } from "lucide-react";
import { DramaWatchPanel } from "@/components/DramaWatchPanel";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { formatCount, truncateText } from "@/lib/drama-format";
import { dramaPageQuery } from "@/lib/drama-queries";
import { dramaSearchDescription, dramaSearchTitle, linkedGenres } from "@/lib/catalogue-seo";
import { CatalogueLinks } from "@/components/CatalogueLinks";
import { UnavailablePage } from "@/components/UnavailablePage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { dramaShareUrl, shareDrama } from "@/lib/share";
import { AdsterraSlot } from "@/components/Adsterra";

export const Route = createFileRoute("/drama/$slug")({
  loader: async ({ context, params }) => {
    const page = await context.queryClient.ensureQueryData(
      dramaPageQuery(params.slug),
    );
    if (!page) throw notFound();
    return page;
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Drama not found | Dramagin" },
          { name: "description", content: "This drama could not be loaded. Explore the current Dramagin catalogue to find short drama stories and available episodes to watch online." },
          { property: "og:title", content: "Drama unavailable | Dramagin" },
          { property: "og:description", content: "Explore the current Dramagin catalogue for short drama stories and available episodes." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { drama } = loaderData;
    const path = `https://dramagin.lovable.app/drama/${params.slug}`;
    const title = dramaSearchTitle(drama.title);
    const description = dramaSearchDescription(drama);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "video.tv_show" },
        { property: "og:url", content: path },
        { property: "og:site_name", content: "Dramagin" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        ...(drama.poster.startsWith("https://")
          ? [
              { property: "og:image", content: drama.poster },
              { name: "twitter:image", content: drama.poster },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: path }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "TVSeries",
                name: drama.title,
                description: drama.description,
                genre: drama.genres,
                inLanguage: "en",
                url: path,
                ...(drama.poster.startsWith("https://") ? { image: drama.poster } : {}),
                ...(drama.episodes ? { numberOfEpisodes: drama.episodes } : {}),
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: "https://dramagin.lovable.app/" },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Browse",
                    item: "https://dramagin.lovable.app/browse",
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: drama.title,
                  },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: DramaDetailPage,
  notFoundComponent: DramaNotFound,
  errorComponent: DramaError,
});

function DramaDetailPage() {
  const { slug } = Route.useParams();
  // Keyed by address so the chosen episode and player reset when moving to another drama.
  return <DramaDetail key={slug} slug={slug} />;
}

function DramaDetail({ slug }: { slug: string }) {
  const { data } = useSuspenseQuery(dramaPageQuery(slug));
  const [selectedEpisode, setSelectedEpisode] = useState(1);
  const [theaterMode, setTheaterMode] = useState(false);

  if (!data) return null;
  const { drama, related, genres } = data;
  const playableEpisodes = new Set(
    (drama.episodeList ?? []).filter((episode) => episode.source).map((episode) => episode.number),
  );

  const jumpToPlayer = (epNumber: number) => {
    setSelectedEpisode(epNumber);
    document
      .getElementById("watch-player")
      ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <PageShell>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-foreground/50">
          <li>
            <Link
              to="/"
              className="transition-colors hover:text-ink-foreground"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              to="/browse"
              className="transition-colors hover:text-ink-foreground"
            >
              Browse
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li
            className="min-w-0 truncate text-ink-foreground/80"
            aria-current="page"
          >
            {drama.title}
          </li>
        </ol>
      </nav>

      <div
        className={`mt-6 grid gap-8 ${
          theaterMode
            ? "grid-cols-1 lg:grid-cols-[460px_minmax(0,1fr)]"
            : "lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-12"
        }`}
      >
        <DramaWatchPanel
          drama={drama}
          selectedEpisode={selectedEpisode}
          onSelectEpisode={jumpToPlayer}
          theaterMode={theaterMode}
          onToggleTheaterMode={() => setTheaterMode((prev) => !prev)}
        />

        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl md:text-4xl">
            {drama.title}
          </h1>

          {drama.genres.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Genres">
              {drama.genres.map((genre) => (
                <li
                  key={genre}
                  className="rounded-full border border-ink-foreground/15 px-3 py-1 text-xs text-ink-foreground/70"
                >
                  {linkedGenres([genre], genres).map((category) => (
                    <Link key={category.id} to="/browse" search={{ genre: category.id }} className="hover:text-primary underline underline-offset-4">{genre}</Link>
                  ))}
                  {linkedGenres([genre], genres).length === 0 ? genre : null}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-5 max-w-3xl leading-relaxed text-ink-foreground/80">
            {drama.description}
          </p>

          <dl className="mt-6 flex flex-wrap gap-3">
            {drama.episodes !== undefined && (
              <Stat
                icon={<ListVideo className="h-4 w-4" aria-hidden="true" />}
                label="Episodes"
              >
                {drama.episodes}
              </Stat>
            )}
            {drama.viewCount !== undefined && (
              <Stat
                icon={<Eye className="h-4 w-4" aria-hidden="true" />}
                label="Views"
              >
                {formatCount(drama.viewCount)}
              </Stat>
            )}
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToPlayer(selectedEpisode)}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch Ep {selectedEpisode}
            </button>
            <ShareButton title={drama.title} slug={drama.slug} />
          </div>

          {drama.episodes !== undefined && (
            <section className="mt-10" aria-labelledby="episodes-heading">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="episodes-heading" className="text-lg font-bold md:text-xl">
                  Episodes
                </h2>
                <p className="text-xs text-ink-foreground/50">
                  Episodes with a lock aren't available to watch yet
                </p>
              </div>
              <ol className="mt-4 grid grid-cols-6 gap-2 sm:grid-cols-8 md:grid-cols-10 xl:grid-cols-12">
                {Array.from({ length: drama.episodes }, (_, index) => {
                  const epNum = index + 1;
                  const isActive = epNum === selectedEpisode;
                  const playable = playableEpisodes.has(epNum);
                  return (
                    <li key={epNum}>
                      <button
                        type="button"
                        onClick={() => jumpToPlayer(epNum)}
                        disabled={!playable}
                        aria-label={playable ? `Episode ${epNum}` : `Episode ${epNum}, locked`}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative flex h-10 w-full items-center justify-center rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? "bg-primary text-primary-foreground"
                            : playable
                              ? "bg-ink-foreground/10 text-ink-foreground hover:bg-ink-foreground/20"
                              : "bg-ink-foreground/5 text-ink-foreground/35"
                        }`}
                      >
                        {epNum}
                        {!playable && (
                          <Lock className="absolute right-1 top-1 h-2.5 w-2.5" aria-hidden="true" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          <div className="mt-8">
            <AdsterraSlot size="320x50" />
          </div>
        </div>
      </div>

      <div className="mt-10">
        <AdsterraSlot size="468x60" />
      </div>

      {related.length > 0 && (
        <section className="mt-14" aria-labelledby="related-heading">
          <h2 id="related-heading" className="text-lg font-bold md:text-xl">
            More like this
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/drama/$slug"
                  params={{ slug: item.slug }}
                  className="group block"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-lg bg-ink-foreground/5">
                    <img
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      alt={`${item.title} poster`}
                      src={item.poster}
                      width={600}
                      height={800}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-sm font-medium transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                </Link>
                <p className="mt-1 text-[11px] text-ink-foreground/40">
                  {[
                    item.viewCount !== undefined
                      ? `${formatCount(item.viewCount)} views`
                      : null,
                    item.episodes !== undefined
                      ? `${item.episodes} episodes`
                      : null,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {item.description && <p className="mt-2 text-xs leading-relaxed text-ink-foreground/60">{truncateText(item.description, 135)}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
      <CatalogueLinks dramas={[drama, ...related]} genres={genres} />
    </PageShell>
  );
}

function PageShell({ children }: { children: ReactNode }) {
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

function Stat({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg bg-ink-foreground/5 px-4 py-3">
      <span className="text-primary">{icon}</span>
      <div>
        <dt className="text-[11px] uppercase tracking-wide text-ink-foreground/50">
          {label}
        </dt>
        <dd className="text-sm font-semibold">{children}</dd>
      </div>
    </div>
  );
}

function ShareButton({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const [manualLink, setManualLink] = useState("");

  async function share() {
    const url = dramaShareUrl(slug);
    const result = await shareDrama(title, url);
    setManualLink(result === "manual" ? url : "");
    if (result === "copied") {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="flex max-w-full flex-wrap items-center gap-3">
    <Button
      type="button"
      onClick={() => void share()}
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-md bg-ink-foreground/10 px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-ink-foreground/20"
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4" aria-hidden="true" />
      )}
      {copied ? "Link copied" : "Share"}
    </Button>
    {manualLink && <div className="w-full max-w-sm">
      <p role="status" className="mb-2 text-sm text-ink-foreground/70">Copy this link to share:</p>
      <Input aria-label="Share link" readOnly value={manualLink} onFocus={(event) => event.currentTarget.select()} className="text-ink-foreground" />
    </div>}
    </div>
  );
}

function DramaNotFound() {
  const { slug } = Route.useParams();
  return <UnavailablePage slug={slug} />;
}

function DramaError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <PageShell>
      <div className="mx-auto max-w-md py-20 text-center">
        <h1 className="text-2xl font-bold">This drama didn't load</h1>
        <p className="mt-3 text-sm text-ink-foreground/60">
          Something went wrong on our end. Please try again.
        </p>
        <button
          type="button"
          onClick={() => {
            void router.invalidate();
            reset();
          }}
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-strong"
        >
          Try again
        </button>
      </div>
    </PageShell>
  );
}
