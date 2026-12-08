import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { LoadFailed, SitePage } from "@/components/SiteHeader";
import { genresQuery } from "@/lib/drama-queries";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE = `Free Short Dramas by Genre — Romance, Revenge & More | ${SITE_NAME}`;
const DESCRIPTION = `Pick a genre and watch free short dramas online on ${SITE_NAME}: romance, revenge, werewolf, CEO, mafia, fantasy and more.`;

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
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {genres.map((genre) => (
          <li key={genre.id}>
            <Link
              to="/browse"
              search={{ genre: genre.id }}
              className="block rounded-lg bg-ink-foreground/5 px-4 py-4 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {genre.name}
            </Link>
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
