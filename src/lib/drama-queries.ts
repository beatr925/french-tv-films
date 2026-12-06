import { queryOptions } from "@tanstack/react-query";
import { getBrowseDramas, getDramaPage, getGenres, getHomeData } from "./dramas.functions";

const STALE = 5 * 60 * 1000;

export const homeQuery = () =>
  queryOptions({ queryKey: ["home"], queryFn: () => getHomeData(), staleTime: STALE });

export const genresQuery = () =>
  queryOptions({ queryKey: ["genres"], queryFn: () => getGenres(), staleTime: STALE });

export const browseQuery = (filter: { q?: string; genre?: number }) =>
  queryOptions({
    queryKey: ["browse", filter.q ?? "", filter.genre ?? 0],
    queryFn: () => getBrowseDramas({ data: filter }),
    staleTime: STALE,
  });

export const dramaPageQuery = (slug: string) =>
  queryOptions({
    queryKey: ["drama", slug],
    queryFn: () => getDramaPage({ data: { slug } }),
    staleTime: STALE,
  });
