"use client";

import PokemonItem from "@/components/features/pokemon/pokemon-item";
import PokemonItemSkeleton from "@/components/skeletons/pokemon/pokemon-item.skeleton";
import PokemonListSkeleton from "@/components/skeletons/pokemon/pokemon-list.skeleton";
import { Button } from "@/components/ui/button";
import useInfinitePokemon from "@/hooks/pokemon/use-infinite-pokemon";
import { POKEMON_PAGE_LIMIT } from "@/lib/constants/pokemon.constant";
import Image from "next/image";
import { useMemo } from "react";
import InfiniteScroll from "react-infinite-scroll-component";

function PokemonInfiniteScrollSkeleton() {
  return Array.from({ length: 8 }, (_, index) => <PokemonItemSkeleton key={index} />);
}

function EmptyPokemonState() {
  return (
    <div className="col-span-4 flex items-center gap-8 justify-center my-8">
      {/* Image */}
      <Image
        priority
        className="brightness-110 w-32 md:w-40 lg:w-56"
        src="/images/excited-pikachu.png"
        alt="Excited Pikachu"
        width={200}
        height={0}
      />

      {/* Info */}
      <p className="text-sm md:text-base border-b pb-2 border-black/5 dark:border-white/10 text-center font-medium text-black dark:text-foreground my-6 italic">
        You have discovered all the Pokemon!
      </p>
    </div>
  );
}

function ErrorPokemonState({ refetch }: { refetch: () => void }) {
  return (
    <div className="col-span-4 flex items-center gap-8 justify-center my-20">
      {/* Image */}
      <Image
        priority
        className="brightness-110 w-32 md:w-40 lg:w-56"
        src="/images/sad-pokemon.webp"
        alt="Sad Pokemon"
        width={200}
        height={0}
      />

      {/* Info */}
      <div className="flex flex-col items-center gap-2">
        <p className="text-sm md:text-base border-b pb-2 border-black/5 dark:border-white/10 text-center font-medium text-black dark:text-foreground italic">
          Unable to get Pokemon data.
        </p>
        <Button variant="ghost" size="sm" onClick={refetch}>
          Retry
        </Button>
      </div>
    </div>
  );
}

export default function PokemonInfiniteScroll() {
  // Queries
  const { data, fetchNextPage, hasNextPage, isLoading, error, refetch } = useInfinitePokemon();

  // Variables
  const dataLength = useMemo(() => data?.pages.reduce((acc, page) => acc + page.results.length, 0) ?? 0, [data]);

  if (isLoading) {
    return <PokemonListSkeleton length={8} />;
  }

  if (error) {
    return <ErrorPokemonState refetch={refetch} />;
  }

  return (
    <>
      <InfiniteScroll
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 py-6"
        dataLength={dataLength}
        hasMore={hasNextPage}
        next={fetchNextPage}
        loader={<PokemonInfiniteScrollSkeleton />}
        endMessage={<EmptyPokemonState />}>
        {/* Pokemon List */}
        {data?.pages.map((page, index) =>
          page.results.map((pokemon, pokemonIndex) => (
            <PokemonItem key={pokemon.url} pokemon={pokemon} index={index * POKEMON_PAGE_LIMIT + pokemonIndex} />
          ))
        )}
      </InfiniteScroll>

      {/* Status */}
      <p className="text-sm text-gray-600 dark:text-gray-400  col-span-4 text-center py-4">
        Showing <span className="font-medium">{dataLength}</span> of {data?.pages[0].count} Pokemon
      </p>
    </>
  );
}
