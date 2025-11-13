import { Button } from "../ui/button";
import Image from "next/image";
import { HomeIcon } from "lucide-react";
import Link from "next/link";

export default function NotFoundFallback() {
  return (
    <div className="col-span-4 flex items-center md:flex-row flex-col gap-8 justify-center my-20">
      {/* Image */}
      <Image priority className="brightness-110 w-56 md:w-64" src="/images/lost-pokemon.webp" alt="Lost Pokemon" width={500} height={0} />

      {/* Info */}
      <div className="flex flex-col items-center md:gap-4 gap-2">
        <h1 className="md:text-7xl text-5xl font-bold text-green-800 dark:text-green-400 mb-4">404</h1>

        {/* Not Found Message */}
        <p className="text-sm md:text-base border-b pb-2 border-black/5 dark:border-white/10 text-center font-medium text-black dark:text-foreground italic">
          The page you are looking for does not exist.
        </p>

        {/* Home */}
        <Button asChild className="w-fit" variant="link">
          <Link href="/">
            <HomeIcon className="size-4 md:size-5" /> Take Me Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
