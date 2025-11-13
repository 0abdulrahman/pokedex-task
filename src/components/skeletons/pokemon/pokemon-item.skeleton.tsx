import { ItemContent, ItemHeader } from "@/components/ui/item";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils/tailwind-merge";

interface PokemonItemSkeletonProps extends React.ComponentProps<"div"> {
  className?: string;
}

export default function PokemonItemSkeleton({ className, ...props }: PokemonItemSkeletonProps) {
  return (
    <div className={cn("border bg-white dark:bg-card border-indigo-200 dark:border-indigo-800 gap-4 flex flex-col rounded-md overflow-hidden p-4", className)} {...props}>
      {/* Image */}
      <ItemHeader className="bg-gray-100 dark:bg-gray-800 min-w-44 max-h-40  p-2 justify-center rounded-sm">
        <Skeleton className="w-full h-40" />
      </ItemHeader>

      {/* Content */}
      <ItemContent className="items-center gap-2 h-12 mb-1 w-full">
        {/* Title */}
        <Skeleton className="w-2/4 h-4" />

        {/* Description */}
        <Skeleton className="w-1/6 h-4" />
      </ItemContent>
    </div>
  );
}
