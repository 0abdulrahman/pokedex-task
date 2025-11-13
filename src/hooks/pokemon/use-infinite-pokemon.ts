import { POKEMON_PAGE_LIMIT } from "@/lib/constants/pokemon.constant";
import { IPokemonList } from "@/lib/types/pokemon";
import { useInfiniteQuery } from "@tanstack/react-query";

/**
 * Fetches the pokemon data using infinite query from the route handler
 * @returns The pokemon data
 */
export default function useInfinitePokemon() {
  return useInfiniteQuery({
    queryKey: ["pokemon"],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await fetch(`/api/pokemon?page=${pageParam}`);

      if (!response.ok) {
        throw new Error("Failed to fetch pokemon");
      }

      const data: IPaginatedApiResponse<IPokemonList> = await response.json();

      return data;
    },
    getNextPageParam: (lastPage, _, lastPageParam) => {
      // Calculate total pages
      const totalPages = Math.ceil(lastPage.count / POKEMON_PAGE_LIMIT);

      // If already at the last page, return null
      if (lastPageParam === totalPages) return null;

      // Otherwise, return the next page
      return lastPageParam + 1;
    },
    initialPageParam: 1,
  });
}
