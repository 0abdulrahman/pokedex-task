"use client";

import { Item, ItemContent, ItemDescription, ItemHeader, ItemTitle } from "@/components/ui/item";
import { cn } from "@/lib/utils/tailwind-merge";
import Link from "next/link";
import Image from "next/image";
import { getPokemonImageUrl } from "@/lib/utils/pokemon";
import { IPokemonList } from "@/lib/types/pokemon";
import { useState } from "react";

interface IPokemonItemProps extends React.ComponentProps<"div"> {
  pokemon: IPokemonList[number];
  index: number;
}

export default function PokemonItem({ pokemon, index, className, ...props }: IPokemonItemProps) {
  const [rotation, setRotation] = useState(0);

  return (
    <Item
      className={cn(
        "border bg-white dark:bg-card border-indigo-200 dark:border-indigo-800 group rounded-md transition-all! hover:translate-y-2 hover:bg-white dark:hover:bg-card duration-500",
        className
      )}
      key={pokemon.url}
      {...props}
      asChild>
      <Link onMouseEnter={() => setRotation(Math.random() * 20 - 10)} onMouseLeave={() => setRotation(0)} href={`/pokemon/${index + 1}`}>
        {/* Image */}
        <ItemHeader className="bg-gray-100 dark:bg-gray-800 min-w-44 h-40 p-2 justify-center transition-colors group-hover:bg-indigo-200 dark:group-hover:bg-indigo-800 rounded-sm">
          {pokemon.url && (
            <Image
              src={getPokemonImageUrl(pokemon.url)}
              alt={pokemon.name}
              width={150}
              height={150}
              className="transition-transform group-hover:scale-150 group-hover:-translate-y-6 duration-300"
              style={{ transform: `rotate(${rotation}deg)` }}
            />
          )}
        </ItemHeader>

        {/* Content */}
        <ItemContent className="items-center gap-0">
          {/* Title */}
          <ItemTitle className="capitalize text-base font-semibold">{pokemon.name}</ItemTitle>

          {/* Description */}
          <ItemDescription>#{(index + 1).toString().padStart(3, "0")}</ItemDescription>
        </ItemContent>
      </Link>
    </Item>
  );
}
