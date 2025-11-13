import { getPokemon } from "@/lib/services/pokemon.service";
import { convertSearchParams } from "@/lib/utils/search-params";
import PokemonList from "@/components/features/pokemon/pokemon-list";
import PagePagination from "@/components/shared/page-pagination";
import { POKEMON_PAGE_LIMIT } from "@/lib/constants/pokemon.constant";

export default async function Home({ searchParams }: IRouteProps) {
  // Variables
  const searchParamsData = await searchParams;
  const page = Number(searchParamsData["page"] || "1");
  const pokemonData = await getPokemon(convertSearchParams(searchParamsData));

  return (
    <>
      {/* Pokemon List */}
      <PokemonList pokemonList={pokemonData.results} page={page} className="grow" />

      {/* Pagination */}
      <div className="flex flex-col items-center gap-4">
        <PagePagination count={pokemonData.count} />

        {/* Status */}
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium">
            Page {page} of {Math.ceil(pokemonData.count / POKEMON_PAGE_LIMIT)}
          </span>{" "}
          ({pokemonData.results.length} Pokemon shown)
        </p>
      </div>
    </>
  );
}
