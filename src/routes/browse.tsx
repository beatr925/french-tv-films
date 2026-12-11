import { useSuspenseQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import {
  createFileRoute,
  Link,
  useRouter,
  notFound,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { formatCount } from "@/lib/drama-format";
import { browseQuery } from "@/lib/drama-queries";
import type { BrowseResult, Drama } from "@/lib/drama-types";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { CatalogueLinks, GenreLinks } from "@/components/CatalogueLinks";
import { genreOverview } from "@/lib/catalogue-seo";
import { truncateText } from "@/lib/drama-format";
import { genresQuery } from "@/lib/drama-queries";
import { Button } from "@/components/ui/button";
import { UnavailablePage } from "@/components/UnavailablePage";
import { AdsterraSlot } from "@/components/Adsterra";

type BrowseSearch = { q?: string; genre?: number };

export const Route = createFileRoute("/browse")({
  validateSearch: (search: Record<string, unknown>): BrowseSearch => {
    const q = typeof search["q"] === "string" ? search["q"].trim().slice(0, 100) : "";
    const genre = Number(search["genre"]);
    return {
      ...(q ? { q } : {}),
      ...(Number.isInteger(genre) && genre > 0 ? { genre } : {}),
    };
  },
  loaderDeps: ({ search }) => search,
  loader: async ({ context, deps }) => {
    const [result] = await Promise.all([
      context.queryClient.ensureQueryData(browseQuery(deps)),
      context.queryClient.ensureQueryData(genresQuery()),
    ]);
    if (!deps.q && deps.genre && !result.genre) throw notFound();
    return result;
  },
  head: ({ loaderData }) => {
    const { title, description, path, index } = browseSeo(loaderData);
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${SITE_URL}${path}` },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        // Search results and failed loads are not pages worth listing in search engines.
        ...(index ? [] : [{ name: "robots", content: "noindex, follow" }]),
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}${path}` }],
    };
  },
  component: BrowsePage,
  errorComponent: BrowseError,
  notFoundComponent: () => <UnavailablePage />,
});

function browseSeo(data: BrowseResult | undefined) {
  if (data?.genre) {
    const name = data.genre.name;
    return {
      title: `${truncateText(name, 22)} Short Dramas | ${SITE_NAME}`,
      description: truncateText(`Explore ${name} short dramas on ${SITE_NAME}. Compare ${data.dramas.length} series, read their stories and check available episodes to watch free in your browser.`, 158),
      path: `/browse?genre=${data.genre.id}`,
      index: data.dramas.length > 0,
    };
  }
  if (data?.query) {
    return {
      title: `Search: ${truncateText(data.query, 35)} | ${SITE_NAME}`,
      description: `Short dramas on ${SITE_NAME} matching “${data.query}”.`,
      path: `/browse?q=${encodeURIComponent(data.query)}`,
      index: false,
    };
  }
  return {
    title: `Browse Free Short Dramas Online | ${SITE_NAME}`,
    description: `Browse and search every free short drama on ${SITE_NAME}: romance, revenge, werewolf, CEO and fantasy series you can watch online without installing an app.`,
    path: "/browse",
    index: data !== undefined,
  };
}

function BrowseError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <BrowseMessage title="The dramas couldn't be loaded right now.">
      <Button
        type="button"
        className="mt-4 rounded-md bg-primary px-5 py-2 text-sm font-semibold text-ink-foreground hover:bg-primary-strong"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </Button>
    </BrowseMessage>
  );
}

function BrowseMessage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="bg-ink px-4 py-24 text-center text-ink-foreground [min-height:100vh]">
      <p className="text-ink-foreground/70">{title}</p>
      {children}
      <p className="mt-6">
        <Link to="/" className="text-sm text-ink-foreground/60 underline hover:text-ink-foreground">
          Back to home
        </Link>
      </p>
    </div>
  );
}

function BrowsePage() {
  const search = Route.useSearch();
  const { data: genres } = useSuspenseQuery(genresQuery());
  const navigate = Route.useNavigate();
  const {
    data: { dramas, genre, related },
  } = useSuspenseQuery(browseQuery(search));
  const heading = search.q
    ? `Results for “${search.q}”`
    : genre
      ? `${genre.name} short dramas`
      : "All free short dramas";
  const intro = search.q
    ? null
    : genre
      ? genreOverview(genre.name)
      : "Every short drama on Dramagin in one place. Watch free in your browser — no app, no sign-up.";

  return (
    <>
      <div className="text-center [width:100%]" id="root">
        <div className="bg-ink text-ink-foreground [&]:text-left [min-height:100vh]">
          <SiteHeader />
          <main className="px-4 md:px-[4vw] py-8 md:py-12 [&]:max-w-[1640px] [margin-left:auto] [margin-right:auto]">
            <nav className="mb-6" aria-label="Breadcrumb">
              <ol className="flex text-sm text-ink-foreground/50 [&]:items-center [&]:flex-wrap [gap:0.5rem]">
                <li className="flex [&]:items-center [gap:0.5rem]">
                  <Link
                    to="/"
                    className="hover:text-ink-foreground [text-decoration:inherit]"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex [&]:items-center [gap:0.5rem]">
                  <span aria-hidden="true">/</span>
                  <span className="text-ink-foreground/80" aria-current="page">
                    Browse
                  </span>
                </li>
              </ol>
            </nav>

            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">{heading}</h1>
            {intro && <p className="mt-3 max-w-2xl text-sm text-ink-foreground/60">{intro}</p>}
            <GenreLinks genres={genres.filter((item) => item.id !== genre?.id).slice(0, 10)} label={genre ? "Explore other genres" : "Browse by story"} />
            <form
              key={search.q ?? ""}
              role="search"
              className="mt-5 flex gap-2 [max-width:32rem]"
              onSubmit={(event) => {
                event.preventDefault();
                const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
                void navigate({ to: ".", search: q ? { q } : {} });
              }}
            >
              <input
                type="search"
                name="q"
                defaultValue={search.q ?? ""}
                maxLength={100}
                placeholder="Search by title, genre or story"
                aria-label="Search dramas"
                className="min-w-0 flex-1 rounded-md border border-ink-foreground/15 bg-ink-foreground/5 px-3 py-2 text-sm text-ink-foreground placeholder:text-ink-foreground/40 focus:border-primary focus:outline-hidden"
              />
              <Button
                type="submit"
                className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-ink-foreground hover:bg-primary-strong"
              >
                Search
              </Button>
            </form>
            {(search.q || genre) && (
              <p className="mt-3 text-sm text-ink-foreground/60">
                {dramas.length} {dramas.length === 1 ? "drama" : "dramas"} ·{" "}
                <Link to="/browse" className="underline hover:text-ink-foreground">
                  Show all dramas
                </Link>
              </p>
            )}
            {dramas.length === 0 && (
              <p className="mt-8 text-ink-foreground/70">
                No dramas match{search.q ? ` “${search.q}”` : ""}. Try a different word, or pick
                one of the dramas below.
              </p>
            )}

            <div className="mt-8">
              <DramaGrid dramas={dramas} />
            </div>

            <div className="mt-8">
              <AdsterraSlot size="320x50" />
            </div>

            {related.length > 0 && (
              <section className="mt-12" aria-labelledby="related-heading">
                <h2 id="related-heading" className="text-lg font-bold md:text-xl">
                  {dramas.length > 0 ? "Related dramas you might like" : "Popular right now"}
                </h2>
                <div className="mt-4">
                  <DramaGrid dramas={related} />
                </div>
              </section>
            )}
            {!search.q && <CatalogueLinks dramas={dramas} genres={genres} />}
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}

function DramaGrid({ dramas }: { dramas: Drama[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
      {dramas.map((drama) => (
        <article key={drama.slug} className="group">
          <Link
            to="/drama/$slug"
            params={{ slug: drama.slug }}
            className="block [text-decoration:inherit]"
          >
            <div className="rounded-lg bg-ink-foreground/5 [&]:aspect-[3/4] [&]:relative [overflow:hidden]">
              <img
                className="h-full group-hover:scale-105 [&]:object-cover [transition-duration:0.3s] [transition-property:transform] [width:100%]"
                alt={`${drama.title} poster`}
                decoding="async"
                height={800}
                loading="lazy"
                src={drama.poster}
                width={600}
              />
            </div>
            <h3 className="mt-2 line-clamp-2 text-sm font-medium text-ink-foreground group-hover:text-primary">
              {drama.title}
            </h3>
          </Link>
          {drama.description && <p className="mt-2 text-xs leading-relaxed text-ink-foreground/60">{truncateText(drama.description, 140)}</p>}
          <p className="mt-1 text-[11px] text-ink-foreground/40">
            {[
              drama.viewCount !== undefined ? `${formatCount(drama.viewCount)} views` : null,
              drama.episodes !== undefined ? `${drama.episodes} episodes` : null,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </article>
      ))}
    </div>
  );
}
