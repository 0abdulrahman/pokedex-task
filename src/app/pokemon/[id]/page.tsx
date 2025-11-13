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

  return {
    title: pokemonDetails.name,
    description: `Pokemon ${pokemonDetails.name} details`,
    openGraph: {
      title: pokemonDetails.name,
      description: `Pokemon ${pokemonDetails.name} details`,
      images: [pokemonDetails.sprites.front_default],
      url: `${process.env.NEXT_PUBLIC_APP_URL}/pokemon/${id}`,
    },
    twitter: {
      title: pokemonDetails.name,
      description: `Pokemon ${pokemonDetails.name} details`,
      images: [pokemonDetails.sprites.front_default],
    },
  };
};

export default async function Page({ params }: PageProps) {
  // Variables
  const { id } = await params;

  return (
    <main className="bg-linear-to-br from-violet-50 to-pink-200 p-4 md:p-10 dark:from-gray-950 dark:to-pink-950 min-h-screen">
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
