import { Link } from "@tanstack/react-router";
import type { Drama, Genre } from "@/lib/drama-types";
import { linkedGenres } from "@/lib/catalogue-seo";

const LINK = "text-primary underline underline-offset-4 hover:text-primary-strong";

export function GenreLinks({ genres, label = "Explore genres" }: { genres: Genre[]; label?: string }) {
  if (genres.length === 0) return null;
  return (
    <nav aria-label={label} className="mt-6 text-sm text-ink-foreground/75">
      <h2 className="mb-3 font-semibold text-ink-foreground">{label}</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-3">
        {genres.map((genre) => (
          <li key={genre.id}><Link to="/browse" search={{ genre: genre.id }} className={LINK}>{genre.name} dramas</Link></li>
        ))}
      </ul>
    </nav>
  );
}

export function CatalogueLinks({ dramas, genres }: { dramas: Drama[]; genres: Genre[] }) {
  const present = linkedGenres(dramas.flatMap((drama) => drama.genres), genres).slice(0, 10);
  return (
    <section className="mt-10 border-t border-ink-foreground/10 pt-8 text-left" aria-labelledby="discover-heading">
      <h2 id="discover-heading" className="text-xl font-bold text-ink-foreground">Find your next short drama</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-foreground/70">
        A short drama tells a continuing story in brief episodes, so you can watch a little at a time.
        Start with a story summary, not just a title: look for the characters, conflict and genre that appeal to you.
        Open the series to check its episode list before settling in; episodes marked with a lock are not currently playable.
      </p>
      <GenreLinks genres={present} label="Stories in this collection" />
      <p className="mt-5 text-sm leading-relaxed text-ink-foreground/70">
        Prefer a wider choice? <Link to="/browse" className={LINK}>Browse all short dramas</Link>,{" "}
        <Link to="/genres" className={LINK}>compare every genre</Link> or use the{" "}
        <Link to="/sitemap" className={LINK}>A–Z series index</Link> to find a title.
        Available videos play here in your browser, without a separate app or an account.
        For free short dramas that suit a quick break, compare a series' story and episode list;
        a longer episode count does not mean every episode is currently available.
      </p>
    </section>
  );
}