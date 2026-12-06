import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { formatCount } from "@/lib/drama-format";
import { getBrowseDramas } from "@/lib/dramas.functions";
import capturedCSS from "../styles/pages/browse.css?raw";

const browseCatalogQuery = () => ({
  queryKey: ["browse-dramas"],
  queryFn: () => getBrowseDramas(),
  staleTime: 5 * 60 * 1000,
});

export const Route = createFileRoute("/browse")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(browseCatalogQuery());
  },
  head: () => ({
    meta: [{ title: "All Short Dramas — Watch Free Online | Shortical" }],
  }),
  component: BrowsePage,
});

function BrowsePage() {
  const { data: dramas } = useSuspenseQuery(browseCatalogQuery());

  return (
    <>
      <style>{capturedCSS}</style>
      <style>
        {
          '@layer imported-inline{[data-site-import-svg-default-fit="contain"]{object-fit:contain}}'
        }
      </style>
      <div className="text-center [width:100%]" id="root">
        <div className="bg-[#0c0c26] font-poppins text-white [&]:text-left [min-height:100vh]">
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

            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              All short dramas
            </h1>
            <p className="mt-3 text-white/60 [max-width:42rem]">
              Live catalog loaded from your drama backend — click any series to
              stream episodes.
            </p>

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
        </div>
      </div>
    </>
  );
}
