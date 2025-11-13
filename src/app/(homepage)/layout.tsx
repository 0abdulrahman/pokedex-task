import { Zap } from "lucide-react";
import ListDisplayOptions from "./_components/list-display-options";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pokédex",
  description: "Discover and explore Pokemon with infinite scroll.",
};

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="bg-linear-to-br from-indigo-100 to-indigo-200 p-4 md:p-10 dark:from-gray-950 dark:to-indigo-950 min-h-screen">
      <div className="container">
        {/* Headline */}
        <h1 className="text-4xl font-bold flex items-center gap-2 justify-center mb-3">
          <Zap className="animate-pulse text-yellow-500 size-7" /> Pokédex
        </h1>

        {/* Description */}
        <p className="font-medium text-gray-500 dark:text-gray-400 text-center mb-6">Discover and explore Pokemon with infinite scroll.</p>

        {/* Pagination options */}
        <ListDisplayOptions />

        {/* Content */}
        {children}
      </div>
    </main>
  );
}
