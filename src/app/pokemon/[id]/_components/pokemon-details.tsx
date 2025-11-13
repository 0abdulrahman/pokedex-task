import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getPokemonDetails } from "@/lib/services/pokemon.service";
import { cn } from "@/lib/utils/tailwind-merge";
import { Ruler, Weight, Zap } from "lucide-react";
import Image from "next/image";
import React from "react";

interface PokemonDetailsProps {
  id: string;
}

const getPokemonTypeColor = (type: string) => {
  switch (type) {
    case "normal":
      return "bg-gray-500";
    case "fire":
      return "bg-red-500";
    case "water":
      return "bg-blue-500";
    case "electric":
      return "bg-yellow-500";
    case "grass":
      return "bg-green-500";
    case "ice":
      return "bg-blue-500";
    case "fighting":
      return "bg-red-500";
    case "poison":
      return "bg-purple-500";
    case "ground":
      return "bg-brown-500";
    case "flying":
      return "bg-blue-500";
    case "psychic":
      return "bg-pink-500";
    case "bug":
      return "bg-green-500";
    case "rock":
      return "bg-gray-500";
    case "ghost":
      return "bg-purple-500";
    case "dragon":
      return "bg-purple-500";
    case "dark":
      return "bg-gray-500";
    case "steel":
      return "bg-gray-500";
    case "fairy":
      return "bg-pink-500";
    default:
  }
};

export default async function PokemonDetails({ id }: PokemonDetailsProps) {
  // Variables
  const pokemonDetails = await getPokemonDetails(id);
  const pokemonImage = pokemonDetails.sprites.other?.["official-artwork"]?.front_default;
  const characteristics = [
    {
      label: "Height",
      value: pokemonDetails.height / 10,
      unit: "m",
      icon: <Ruler className="size-4" />,
    },
    {
      label: "Weight",
      value: pokemonDetails.weight / 10,
      unit: "kg",
      icon: <Weight className="size-4" />,
    },
  ];

  return (
    <section className="shadow w-full max-w-4xl rounded-lg overflow-hidden mx-auto">
      {/* Header */}
      <header className="flex flex-col items-center gap-3 sm:gap-4 p-4 sm:p-6 bg-linear-to-r from-violet-500 to-pink-500">
        {/* Pokemon Name */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold flex items-center gap-2 justify-center text-white capitalize">
          <Zap className="size-5 sm:size-6 md:size-7" /> {pokemonDetails.name}
        </h1>

        {/* Number */}
        <p className="text-sm sm:text-base text-gray-100">#{id.toString().padStart(3, "0")}</p>
      </header>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8 bg-white dark:bg-card">
        {/* Avatar */}
        <div className="flex flex-col gap-4 sm:gap-5 items-center">
          {/* Image */}
          <div className="size-48 sm:size-64 md:size-80 relative before before:absolute before:inset-0 before:bg-gray-100 dark:before:bg-gray-800 before:rounded-full before:scale-90">
            {pokemonImage && (
              <Image
                priority
                loading="eager"
                fill
                sizes="(min-width: 1024px) 320px, (min-width: 768px) 256px, 192px"
                className="object-cover animate-scale"
                src={pokemonImage}
                alt={pokemonDetails.name}
              />
            )}
          </div>

          {/* Elements */}
          <div className="flex flex-wrap gap-2 justify-center">
            {pokemonDetails.types.map((type) => (
              <Badge key={type.type.name} className={cn("capitalize", getPokemonTypeColor(type.type.name))}>
                {type.type.name}
              </Badge>
            ))}
          </div>

          {/* Characteristics */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full">
            {characteristics.map((characteristic) => (
              <div key={characteristic.label} className="flex flex-col gap-1 bg-gray-50 dark:bg-gray-800/50 items-center p-3 sm:p-4 rounded-md">
                {/* Title */}
                <p className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium">
                  {characteristic.icon} {characteristic.label}
                </p>

                {/* Value */}
                <p className="text-xl sm:text-2xl font-bold">
                  {characteristic.value} {characteristic.unit}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4 sm:gap-6 grow p-2 sm:p-4">
          {/* Stats */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold dark:text-foreground">Base Stats</h2>

            {/* Stats list */}
            <ul className="flex flex-col gap-2 sm:gap-3">
              {pokemonDetails.stats.map((stat) => (
                <li key={stat.stat.name} className="flex flex-col gap-1">
                  {/* Title - Value */}
                  <div className="flex items-center gap-2 justify-between">
                    {/* Title */}
                    <p className="text-sm sm:text-base font-medium capitalize">{stat.stat.name}</p>

                    {/* Value */}
                    <span className="text-gray-500 dark:text-gray-400 font-medium text-xs sm:text-sm">{stat.base_stat}</span>
                  </div>

                  {/* Effort */}
                  <Progress value={stat.base_stat} />
                </li>
              ))}
            </ul>
          </div>

          {/* Abilities */}
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold dark:text-foreground">Abilities</h2>

            {/* Abilities list */}
            <div className="flex flex-wrap gap-1.5">
              {pokemonDetails.abilities.map((ability) => (
                <Badge
                  key={ability.ability.name}
                  variant="outline"
                  className={cn(
                    "capitalize text-xs sm:text-sm",
                    ability.is_hidden && "opacity-50 select-none pointer-events-none cursor-not-allowed"
                  )}>
                  {ability.is_hidden ? "(Hidden)" : ability.ability.name}
                </Badge>
              ))}
            </div>
          </div>

          {/* Base Experience */}
          <div className="flex flex-col gap-1 sm:gap-1.5">
            {/* Title */}
            <h2 className="text-xl sm:text-2xl font-bold dark:text-foreground">Base Experience</h2>

            {/* Base Experience value */}
            <p className="text-purple-600 dark:text-purple-400 text-2xl sm:text-3xl font-bold">{pokemonDetails.base_experience} XP</p>
          </div>
        </div>
      </div>
    </section>
  );
}
