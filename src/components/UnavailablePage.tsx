import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SitePage } from "@/components/SiteHeader";
import { GenreLinks } from "@/components/CatalogueLinks";
import { browseQuery, genresQuery } from "@/lib/drama-queries";
import { dramaRecoveryQuery, recoveryDramas } from "@/lib/catalogue-seo";
import { truncateText } from "@/lib/drama-format";

/** Recovery remains usable even if the optional live recommendations fail. */
export function UnavailablePage({ slug }: { slug?: string }) {
  const navigate = useNavigate();
  const query = slug ? dramaRecoveryQuery(slug) : "";
  const catalogue = useQuery(browseQuery({}));
  const genres = useQuery(genresQuery());
  const suggestions = recoveryDramas(catalogue.data?.dramas ?? [], query);

  return (
    <SitePage>
      <section className="max-w-3xl py-6 sm:py-10" aria-labelledby="unavailable-heading">
        <p className="text-sm font-semibold text-primary">404 · Not found</p>
        <h1 id="unavailable-heading" className="mt-3 text-2xl font-bold sm:text-3xl">
          {slug ? "We couldn't find that drama" : "This page isn't available"}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-foreground/70">
          {slug ? "This drama may have left the catalogue, or its link may be out of date." : "The link may be incorrect or the page may have moved."}{" "}
          Find a current series by title or story, explore a genre, or choose a drama below.
        </p>
        <form role="search" aria-label="Find another drama" className="mt-6 flex max-w-xl gap-2" onSubmit={(event) => {
          event.preventDefault();
          const q = String(new FormData(event.currentTarget).get("q") ?? "").trim();
          void navigate({ to: "/browse", search: q ? { q } : {} });
        }}>
          <input type="search" name="q" defaultValue={query} maxLength={100} aria-label="Find a drama" placeholder="Search by title, genre or story" className="min-w-0 flex-1 rounded-md border border-ink-foreground/20 bg-ink-foreground/5 px-3 py-2 text-sm focus:border-primary focus:outline-hidden" />
          <Button type="submit"><Search className="h-4 w-4" aria-hidden="true" /><span className="hidden sm:inline">Search</span></Button>
        </form>
        <nav aria-label="Find your next story" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link to="/browse" className="inline-flex items-center gap-2 text-primary underline underline-offset-4">Browse all dramas <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
          <Link to="/genres" className="text-primary underline underline-offset-4">Explore genres</Link>
          <Link to="/sitemap" className="text-primary underline underline-offset-4">A–Z series index</Link>
        </nav>
        <GenreLinks genres={(genres.data ?? []).slice(0, 8)} label="Browse by story" />
      </section>
      {suggestions.length > 0 && <section className="border-t border-ink-foreground/10 pt-8" aria-labelledby="recovery-heading">
        <h2 id="recovery-heading" className="text-xl font-bold">Discover a current drama</h2>
        <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {suggestions.map((drama) => <li key={drama.slug}>
            <Link to="/drama/$slug" params={{ slug: drama.slug }} className="group block">
              <img src={drama.poster} alt={`${drama.title} poster`} width={600} height={800} loading="lazy" className="aspect-[3/4] w-full rounded-lg bg-ink-foreground/5 object-cover" />
              <h3 className="mt-3 text-sm font-semibold group-hover:text-primary">{drama.title}</h3>
            </Link>
            {drama.description && <p className="mt-2 text-xs leading-relaxed text-ink-foreground/65">{truncateText(drama.description, 135)}</p>}
          </li>)}
        </ul>
      </section>}
    </SitePage>
  );
}