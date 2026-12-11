import type { Drama, Genre } from "./drama-types";
import { truncateText } from "./drama-format";
import { SITE_NAME } from "./site";
import { rankDramas } from "./drama-search";

/** An old address is only a search hint, never a source of catalogue entries. */
export function dramaRecoveryQuery(slug: string): string {
  return slug.replace(/-\d+$/, "").replace(/[-_]+/g, " ").trim().slice(0, 100);
}

export function recoveryDramas(dramas: Drama[], query: string): Drama[] {
  const matches = query ? rankDramas(dramas, query) : [];
  return (matches.length > 0 ? matches : dramas).slice(0, 6);
}

/** Keep the full title on the page; shorten only the search result label. */
export function dramaSearchTitle(title: string): string {
  return `${truncateText(title, 40)} | ${SITE_NAME}`;
}

export function dramaSearchDescription(drama: Drama): string {
  const story = drama.description.trim();
  return truncateText(
    story
      ? `${story} Watch this short drama on ${SITE_NAME}; check the episode list for available videos.`
      : `Watch ${drama.title} on ${SITE_NAME}. Explore this short drama's episode list, check which episodes are available and discover related series to watch online.`,
    158,
  );
}

/** Resolve tags against real categories, never invent a category address. */
export function linkedGenres(tags: string[], genres: Genre[]): Genre[] {
  const wanted = new Set(tags.map((tag) => tag.toLowerCase().trim()));
  return genres.filter((genre) => wanted.has(genre.name.toLowerCase().trim()));
}

const THEMES: [RegExp, string][] = [
  [/werewolf|werewolves/i, "Alpha rivalries, pack loyalties and supernatural romance are recurring themes in werewolf stories. Compare each synopsis to find a court intrigue, a forbidden bond or a struggle for belonging that interests you."],
  [/revenge|avenge|counterattack/i, "Revenge stories follow characters confronting betrayal and fighting to reclaim their lives. Read the summaries to distinguish family conflicts, hidden identities and personal comebacks before choosing a series."],
  [/ceo|billionaire|tycoon|wealth/i, "Power, money and unequal relationships shape these stories. Some focus on workplace tension; others on a concealed identity or a change in fortune. The series summaries show which direction each story takes."],
  [/romance|love|lover/i, "Romance stories explore attraction, competing loyalties and relationships under pressure. Compare the summaries for second chances, complicated commitments or unexpected connections rather than choosing by the poster alone."],
  [/fantasy|paranormal/i, "These stories bring supernatural powers and unusual worlds into personal conflicts. The synopsis helps you tell a magical adventure from a relationship-led story, while the episode list shows what is available to watch."],
  [/mafia/i, "Mafia stories bring crime-family loyalties, danger and difficult relationships together. Check the synopsis to see whether a series leans toward romance, power struggles or revenge."],
  [/marriage|bride|wife|husband|son-in-law/i, "Marriage stories explore relationships shaped by family expectations, secrets and changing commitments. Read each summary to find the conflict that interests you, then check the available episodes on its series page."],
  [/identity/i, "Hidden-identity stories turn on the gap between who a character appears to be and who they really are. Compare the summaries for concealed status, mistaken identities and the consequences of a reveal."],
  [/underdog|cinderella/i, "Underdog stories follow characters pushing against low expectations and unequal circumstances. The summaries help you distinguish a personal comeback from a romance or a struggle for recognition."],
];

export function genreOverview(name: string): string {
  return THEMES.find(([pattern]) => pattern.test(name))?.[1]
    ?? `Explore the series currently filed under ${name}. Compare their individual story summaries and episode counts to choose your next watch; each series page also links to related dramas.`;
}