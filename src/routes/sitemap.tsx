import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { LoadFailed, SitePage } from "@/components/SiteHeader";
import { browseQuery, genresQuery } from "@/lib/drama-queries";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = `Short Drama A–Z Index | ${SITE_NAME}`;
const DESCRIPTION = `Find short drama titles in the ${SITE_NAME} A–Z series index. Open a series to read its story, check available episodes or explore collections by genre.`;
const LINK = "text-sm text-ink-foreground/70 transition-colors hover:text-primary";

export const Route = createFileRoute("/sitemap")({
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(browseQuery({})),
      context.queryClient.ensureQueryData(genresQuery()),
    ]);
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/sitemap` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/sitemap` }],
  }),
  component: SiteIndexPage,
  errorComponent: SiteIndexError,
  notFoundComponent: () => <SitePage>Page not found</SitePage>,
});

function SiteIndexPage() {
  const { data: browse } = useSuspenseQuery(browseQuery({}));
  const { data: genres } = useSuspenseQuery(genresQuery());
  const dramas = [...browse.dramas].sort((a, b) => a.title.localeCompare(b.title));

  return (
    <SitePage>
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Site index</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-foreground/70">Find a series by name below, or follow a genre to explore its collection. This index reflects the current catalogue; each drama opens its own story and episode list. For recommendations and new releases, visit <Link to="/" className="text-primary underline">Dramagin home</Link>, or <Link to="/browse" className="text-primary underline">search all dramas</Link>.</p>

      <section className="mt-8" aria-labelledby="index-genres">
        <h2 id="index-genres" className="text-lg font-bold md:text-xl">
          Genres
        </h2>
        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
          {genres.map((genre) => (
            <li key={genre.id}>
              <Link to="/browse" search={{ genre: genre.id }} className={LINK}>
                {genre.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10" aria-labelledby="index-series">
        <h2 id="index-series" className="text-lg font-bold md:text-xl">
          All series
        </h2>
        <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
          {dramas.map((drama) => (
            <li key={drama.slug}>
              <Link to="/drama/$slug" params={{ slug: drama.slug }} className={LINK}>
                {drama.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </SitePage>
  );
}

function SiteIndexError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <LoadFailed
      onRetry={() => {
        void router.invalidate();
        reset();
      }}
    />
  );
}
