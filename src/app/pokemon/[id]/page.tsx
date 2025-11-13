import { Suspense } from "react";
import PokemonDetails from "./_components/pokemon-details";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { getPokemonDetails } from "@/lib/services/pokemon.service";
import PokemonDetailsSkeleton from "@/components/skeletons/pokemon/pokemon-details.skeleton";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({ params }: PageProps) => {
  // Variables
  const { id } = await params;
  const pokemonDetails = await getPokemonDetails(id);
  const pokemonName = pokemonDetails.name.charAt(0).toUpperCase() + pokemonDetails.name.slice(1);

  return {
    title: pokemonName,
    description: `Pokemon ${pokemonName} details`,
    openGraph: {
      title: pokemonName,
      description: `Pokemon ${pokemonName} details`,
      images: [pokemonDetails.sprites.front_default],
      url: `${process.env.NEXT_PUBLIC_APP_URL}/pokemon/${id}`,
    },
    twitter: {
      title: pokemonName,
      description: `Pokemon ${pokemonName} details`,
      images: [pokemonDetails.sprites.front_default],
    },
  };
};

export default async function Page({ params }: PageProps) {
  // Variables
  const { id } = await params;

  return (
    <main className="bg-linear-to-br from-violet-50 to-pink-200 p-4 md:p-10 dark:from-gray-950 dark:to-indigo-950 min-h-screen">
      <div className="container flex flex-col gap-10 justify-center items-center">
        {/* Back to List */}
        <Button className="self-start" variant="outline" asChild>
          <Link href="/">
            <ArrowLeftIcon className="size-4" /> Back to List
          </Link>
        </Button>

        {/* Pokemon Details */}
        <Suspense fallback={<PokemonDetailsSkeleton />}>
          <PokemonDetails id={id} />
        </Suspense>
      </div>
    </main>
  );
}
