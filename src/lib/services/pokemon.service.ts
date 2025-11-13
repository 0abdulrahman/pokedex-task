import { notFound } from "next/navigation";
import { POKEMON_PAGE_LIMIT } from "../constants/pokemon.constant";
import { IPokemon, IPokemonList } from "../types/pokemon";

/**
 * Get the pokemon data from the API
 * @param searchParams - The search parameters to get the pokemon
 * @returns The pokemon data
 */
export async function getPokemon(searchParams: URLSearchParams) {
  // Get page
  const page = Number(searchParams.get("page") || "1");

  // Set offset and limit
  searchParams.set("offset", String((page - 1) * POKEMON_PAGE_LIMIT));
  searchParams.set("limit", String(POKEMON_PAGE_LIMIT));

  // Fetch pokemon
  const response = await fetch(`${process.env.API}/pokemon?${searchParams.toString()}`, {
    cache: "force-cache",
  });

  // Simulate network delay, since the API is quite fast
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (!response.ok) {
    throw new Error("Failed to fetch pokemon");
  }

  const data: IPaginatedApiResponse<IPokemonList> = await response.json();

  return data;
}

/**
 * Get the pokemon details from the API
 * @param id - The ID of the pokemon
 * @returns The pokemon details
 */
export async function getPokemonDetails(id: string) {
  const response = await fetch(`${process.env.API}/pokemon/${id}`);

  // Simulate network delay, since the API is quite fast
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (!response.ok && response.status === 404) {
    notFound();
  } else if (!response.ok) {
    throw new Error("Pokemon not found");
  }

  const data: IPokemon = await response.json();

  return data;
}
