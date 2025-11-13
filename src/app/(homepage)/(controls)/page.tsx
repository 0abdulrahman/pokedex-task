import { getPokemon } from "@/lib/services/pokemon.service";
import { convertSearchParams } from "@/lib/utils/search-params";
import PokemonList from "@/components/features/pokemon/pokemon-list";
import PagePagination from "@/components/shared/page-pagination";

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
      <PagePagination count={pokemonData.count} />
    </>
  );
}
