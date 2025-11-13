import { ItemGroup } from "@/components/ui/item";
import React from "react";
import PokemonItem from "./pokemon-item";
import { IPokemonList } from "@/lib/types/pokemon";
import { cn } from "@/lib/utils/tailwind-merge";
import { POKEMON_PAGE_LIMIT } from "@/lib/constants/pokemon.constant";

interface IPokemonListProps extends React.ComponentProps<"div"> {
  pokemonList: IPokemonList;
  page: number;
}

export default function PokemonList({ pokemonList, page, className, ...props }: IPokemonListProps) {
  return (
    <ItemGroup className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6", className)} {...props}>
      {pokemonList.map((pokemon, index) => (
        <PokemonItem key={pokemon.url} pokemon={pokemon} index={index + (page - 1) * POKEMON_PAGE_LIMIT} />
      ))}
    </ItemGroup>
  );
}
