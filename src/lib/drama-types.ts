export type Drama = {
  slug: string;
  title: string;
  description: string;
  genres: string[];
  poster: string;
  episodes?: number;
  viewCount?: number;
  likeCount?: number;
};

export type DramaPage = {
  drama: Drama;
  related: Drama[];
};
