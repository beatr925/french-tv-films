import { queryOptions } from "@tanstack/react-query";
import { getDramaPage } from "./dramas.functions";

export const dramaPageQuery = (slug: string) =>
  queryOptions({
    queryKey: ["drama", slug],
    queryFn: () => getDramaPage({ data: { slug } }),
    staleTime: 5 * 60 * 1000,
  });
