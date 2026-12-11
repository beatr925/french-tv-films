import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { LoadFailed, SitePage } from "@/components/SiteHeader";
import { genresQuery } from "@/lib/drama-queries";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { genreOverview } from "@/lib/catalogue-seo";
import { AdsterraSlot } from "@/components/Adsterra";

const TITLE = `Free Short Drama Genres | ${SITE_NAME}`;
const DESCRIPTION = `Explore short drama genres on ${SITE_NAME}. Compare story themes, browse romance and revenge collections, and find a series with episodes available to watch online.`;

export const Route = createFileRoute("/genres")({
  loader: ({ context }) => context.queryClient.ensureQueryData(genresQuery()),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/genres` },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/genres` }],
  }),
  component: GenresPage,
  errorComponent: GenresError,
  notFoundComponent: () => <SitePage>Page not found</SitePage>,
});

function GenresPage() {
  const { data: genres } = useSuspenseQuery(genresQuery());
  return (
    <SitePage>
      <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">Browse free short dramas by genre</h1>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-foreground/70">Choose the kind of story you enjoy, then compare the series summaries in that collection. A drama can appear in more than one genre. Each series page includes its own story, episode list and related titles; locked episodes are not available to play yet.</p>
      <p className="mt-3 text-sm text-ink-foreground/70">Already have a title in mind? <Link to="/browse" className="text-primary underline">Search the catalogue</Link> or check the <Link to="/sitemap" className="text-primary underline">A–Z series index</Link>.</p>
      <div className="mt-8">
        <AdsterraSlot size="468x60" />
      </div>
      <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
        {genres.map((genre) => (
          <li key={genre.id}>
            <Link
              to="/browse"
              search={{ genre: genre.id }}
              className="text-base font-semibold text-ink-foreground underline underline-offset-4 transition-colors hover:text-primary"
            >
              {genre.name} short dramas
            </Link>
            <p className="mt-2 text-sm leading-relaxed text-ink-foreground/65">{genreOverview(genre.name)}</p>
          </li>
        ))}
      </ul>
    </SitePage>
  );
}

function GenresError({ reset }: ErrorComponentProps) {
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
