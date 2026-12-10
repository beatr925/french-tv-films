export type EpisodeSource = {
  url: string;
  format: "hls" | "mp4";
};

export type DramaEpisode = {
  number: number;
  title: string;
  locked?: boolean;
  source?: EpisodeSource;
};

export type Drama = {
  slug: string;
  title: string;
  description: string;
  genres: string[];
  poster: string;
  episodes?: number;
  episodeList?: DramaEpisode[];
  viewCount?: number;
  /** The drama's id in the backend. */
  sourceId?: string;
};

export type DramaPage = {
  drama: Drama;
  related: Drama[];
  genres: Genre[];
};

export type Genre = { id: number; name: string };

export type DramaShelf = { title: string; items: Drama[] };

export type HomeData = {
  /** Dramas for the big carousel at the top of the home page. */
  featured: Drama[];
  shelves: DramaShelf[];
  genres: Genre[];
};

export type BrowseResult = {
  dramas: Drama[];
  /** Set when the list is filtered to one genre. */
  genre: Genre | null;
  /** The search text, when the list is a search result. */
  query: string | null;
  /** Suggestions shown when a search finds few or no dramas. */
  related: Drama[];
};
