import React from "react";
import PokemonItemSkeleton from "./pokemon-item.skeleton";
import { cn } from "@/lib/utils/tailwind-merge";

interface PokemonListSkeletonProps extends React.ComponentProps<"div"> {
  length?: number;
}

export default function PokemonListSkeleton({ length = 12, className, ...props }: PokemonListSkeletonProps) {
  return (
    <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-6", className)} {...props}>
      {Array.from({ length }, (_, i) => i + 1).map((index) => (
        <PokemonItemSkeleton key={index} />
      ))}
    </div>
  );
}
