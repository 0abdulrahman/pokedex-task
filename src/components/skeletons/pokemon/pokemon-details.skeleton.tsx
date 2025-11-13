import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/tailwind-merge";
import React from "react";

interface PokemonDetailsSkeletonProps extends React.ComponentProps<"section"> {
  className?: string;
}

export default function PokemonDetailsSkeleton({ className, ...props }: PokemonDetailsSkeletonProps) {
  // Variables
  const statsCount = 6;
  const abilitiesCount = 2;

  return (
    <section className={cn("shadow w-full max-w-4xl rounded-lg overflow-hidden mx-auto", className)} {...props}>
      {/* Header */}
      <header className="flex flex-col items-center gap-3 sm:gap-5 p-4 sm:p-6 bg-linear-to-r from-violet-500 to-pink-500">
        {/* Pokemon Name */}
        <Skeleton className="h-8 sm:h-8 md:h-10 w-48 sm:w-64 md:w-80 bg-white/20 rounded-full" />

        {/* Number */}
        <Skeleton className="h-4 sm:h-5 w-16 bg-white/20" />
      </header>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8 bg-white dark:bg-card">
        {/* Avatar */}
        <div className="flex flex-col gap-4 sm:gap-10 items-center">
          {/* Image */}
          <Skeleton className="size-40 sm:size-60 md:size-72 relative rounded-full" />

          {/* Elements */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-6 w-16 rounded-full" />
            ))}
          </div>

          {/* Characteristics */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full">
            {[1, 2].map((i) => (
              <div key={i} className="flex flex-col gap-2 bg-gray-50 dark:bg-gray-800/50 items-center p-3 sm:p-4 rounded-md">
                {/* Title */}
                <Skeleton className="h-4 w-16" />

                {/* Value */}
                <Skeleton className="h-6 sm:h-8 w-24" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4 sm:gap-6 grow p-2 sm:p-4">
          {/* Stats */}
          <div className="flex flex-col gap-3 sm:gap-5">
            {/* Title */}
            <Skeleton className="h-7 sm:h-8 w-32" />

            {/* Stats list */}
            <ul className="flex flex-col gap-2 sm:gap-4">
              {Array.from({ length: statsCount }).map((_, index) => (
                <li key={index} className="flex flex-col gap-2">
                  {/* Title - Value */}
                  <div className="flex items-center gap-2 justify-between">
                    {/* Title */}
                    <Skeleton className="h-4 sm:h-4 w-24 sm:w-32" />

                    {/* Value */}
                    <Skeleton className="h-4 w-8" />
                  </div>

                  {/* Progress */}
                  <Progress value={0} className="opacity-50" />
                </li>
              ))}
            </ul>
          </div>

          {/* Abilities */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Title */}
            <Skeleton className="h-7 sm:h-8 w-28" />

            {/* Abilities list */}
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: abilitiesCount }).map((_, index) => (
                <Skeleton key={index} className="h-6 w-20 sm:w-24 rounded-full" />
              ))}
            </div>
          </div>

          {/* Base Experience */}
          <div className="flex flex-col gap-1 sm:gap-1.5">
            {/* Title */}
            <Skeleton className="h-7 sm:h-8 w-40" />

            {/* Base Experience value */}
            <Skeleton className="h-8 sm:h-10 w-32" />
          </div>
        </div>
      </div>
    </section>
  );
}
