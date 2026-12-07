import { useSuspenseQuery } from "@tanstack/react-query";
import type { ReactNode } from "react";
import {
  createFileRoute,
  Link,
  useRouter,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { SiteFooter, SiteHeader } from "@/components/SiteHeader";
import { formatCount } from "@/lib/drama-format";
import { browseQuery } from "@/lib/drama-queries";
import capturedCSS from "../styles/pages/browse.css?raw";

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
    await context.queryClient.ensureQueryData(browseQuery(deps));
  },
  head: () => ({
    meta: [
      { title: "All Short Dramas — Watch Free Online | Dramagin" },
      {
        name: "description",
        content: "Browse and search every short drama on Dramagin, then start watching in one tap.",
      },
      { property: "og:title", content: "All Short Dramas — Watch Free Online | Dramagin" },
      {
        property: "og:description",
        content: "Browse and search every short drama on Dramagin, then start watching in one tap.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://dramagin.lovable.app/browse" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://dramagin.lovable.app/browse" }],
  }),
  component: BrowsePage,
  errorComponent: BrowseError,
  notFoundComponent: () => <BrowseMessage title="Page not found" />,
});

function BrowseError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <BrowseMessage title="The dramas couldn't be loaded right now.">
      <button
        type="button"
        className="mt-4 rounded-md bg-[#f70367] px-5 py-2 text-sm font-semibold text-white hover:bg-[#d9025a]"
        onClick={() => {
          void router.invalidate();
          reset();
        }}
      >
        Try again
      </button>
    </BrowseMessage>
  );
}

function BrowseMessage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="bg-[#0c0c26] px-4 py-24 text-center text-white [min-height:100vh]">
      <p className="text-white/70">{title}</p>
      {children}
      <p className="mt-6">
        <Link to="/" className="text-sm text-white/60 underline hover:text-white">
          Back to home
        </Link>
      </p>
    </div>
  );
}

function BrowsePage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const {
    data: { dramas, genre },
  } = useSuspenseQuery(browseQuery(search));
  const heading = search.q
    ? `Results for “${search.q}”`
    : genre
      ? `${genre.name} short dramas`
      : "All short dramas";

  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
        }
      </style>
      <div className="text-center [width:100%]" id="root">
        <div className="bg-ink font-poppins text-white [&]:text-left [min-height:100vh]">
          <SiteHeader />
          <main className="px-4 md:px-[4vw] py-8 md:py-12 [&]:max-w-[1640px] [margin-left:auto] [margin-right:auto]">
            <nav className="mb-6" aria-label="Breadcrumb">
              <ol className="flex text-sm text-white/50 [&]:items-center [&]:flex-wrap [gap:0.5rem]">
                <li className="flex [&]:items-center [gap:0.5rem]">
                  <Link
                    to="/"
                    className="hover:text-white [text-decoration:inherit]"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex [&]:items-center [gap:0.5rem]">
                  <span aria-hidden="true">/</span>
                  <span className="text-white/80" aria-current="page">
                    Browse
                  </span>
                </li>
              </ol>
            </nav>

            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">{heading}</h1>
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
                placeholder="Search dramas"
                aria-label="Search dramas"
                className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:border-[#f70367] focus:outline-hidden"
              />
              <button
                type="submit"
                className="shrink-0 rounded-md bg-[#f70367] px-4 py-2 text-sm font-semibold text-white hover:bg-[#d9025a]"
              >
                Search
              </button>
            </form>
            {(search.q || genre) && (
              <p className="mt-3 text-sm text-white/60">
                {dramas.length} {dramas.length === 1 ? "drama" : "dramas"} ·{" "}
                <Link to="/browse" className="underline hover:text-white">
                  Show all dramas
                </Link>
              </p>
            )}
            {dramas.length === 0 && (
              <p className="mt-8 text-white/70">No dramas match. Try a different word.</p>
            )}

            <div className="mt-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 md:gap-4 lg:grid-cols-6">
                {dramas.map((drama) => (
                  <article key={drama.slug} className="group">
                    <Link
                      to="/drama/$slug"
                      params={{ slug: drama.slug }}
                      className="block [text-decoration:inherit]"
                    >
                      <div className="rounded-lg bg-white/5 [&]:aspect-[3/4] [&]:relative [overflow:hidden]">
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
                      <h2 className="mt-2 line-clamp-2 text-sm font-medium text-white group-hover:text-[#f70367]">
                        {drama.title}
                      </h2>
                    </Link>
                    <p className="mt-1 text-[11px] text-white/40">
                      {[
                        drama.viewCount !== undefined
                          ? `${formatCount(drama.viewCount)} views`
                          : null,
                        drama.episodes !== undefined
                          ? `${drama.episodes} episodes`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
