export type EpisodeSource = {
  url: string;
  format: "hls" | "mp4";
  quality?: string;
  subtitles?: { lang: string; label?: string; url: string }[];
};

export type DramaEpisode = {
  number: number;
  title: string;
  thumbnail?: string;
  duration?: string;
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
  likeCount?: number;
  sourceId?: string;
  provider?: "reelshort" | "dramabox" | "local";
};

export type DramaPage = {
  drama: Drama;
  related: Drama[];
};
