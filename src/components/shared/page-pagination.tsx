"use client";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationCurrent,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils/tailwind-merge";
import { POKEMON_PAGE_LIMIT } from "@/lib/constants/pokemon.constant";

/**
 * Generates the pages for the pagination
 * @param totalPages - The total number of pages
 * @param currentPage - The current page
 * @param pathname - The pathname
 * @returns The pages
 */
const generatePages = (totalPages: number, currentPage: number, pathname: string) => {
  if (totalPages <= 0) return null;
  if (totalPages === 1) {
    return (
      <PaginationItem>
        <PaginationLink href={`${pathname}?page=1`} isActive>
          1
        </PaginationLink>
      </PaginationItem>
    );
  }

  const pages: (number | "ellipsis")[] = [];
  const pageSet = new Set<number>();

  // Always add first page
  pageSet.add(1);
  pages.push(1);

  // Calculate range around current page
  const startPage = Math.max(2, currentPage - 2);
  const endPage = Math.min(totalPages - 1, currentPage + 2);

  // Add ellipsis if there's a gap between first page and start of range
  if (startPage > 2) {
    pages.push("ellipsis");
  }

  // Add pages in the range around current page
  for (let i = startPage; i <= endPage; i++) {
    if (!pageSet.has(i)) {
      pageSet.add(i);
      pages.push(i);
    }
  }

  // Add ellipsis if there's a gap between end of range and last page
  if (endPage < totalPages - 1) {
    pages.push("ellipsis");
  }

  // Always add last page (if not already added)
  if (!pageSet.has(totalPages)) {
    pages.push(totalPages);
  }

  return pages.map((page, index) => {
    if (page === "ellipsis") {
      return (
        <PaginationItem key={`ellipsis-${index}`}>
          <PaginationEllipsis />
        </PaginationItem>
      );
    }

    return (
      <PaginationItem key={page}>
        {page === currentPage ? (
          <PaginationCurrent>{page}</PaginationCurrent>
        ) : (
          <PaginationLink href={`${pathname}?page=${page}`} isActive={page === currentPage}>
            {page}
          </PaginationLink>
        )}
      </PaginationItem>
    );
  });
};

interface PagePaginationProps extends React.ComponentProps<"nav"> {
  count: number;
}

export default function PagePagination({ count, className, ...props }: PagePaginationProps) {
  // Navigation
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Variables
  const currentPage = Number(searchParams.get("page") || "1");
  const totalPages = Math.ceil(count / POKEMON_PAGE_LIMIT);
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <Pagination className={cn("mt-8", className)} {...props}>
      <PaginationContent>
        {/* Previous */}
        <PaginationItem>
          <PaginationPrevious
            href={`${pathname}?page=${currentPage - 1}`}
            tabIndex={isFirstPage ? -1 : 0}
            className={cn(isFirstPage && "pointer-events-none select-none opacity-50 text-gray-600 bg-white/75")}
          />
        </PaginationItem>

        {/* Pages */}
        {generatePages(totalPages, currentPage, pathname)}

        {/* Next */}
        <PaginationItem>
          <PaginationNext
            href={`${pathname}?page=${currentPage + 1}`}
            tabIndex={isLastPage ? -1 : 0}
            className={cn(isLastPage && "pointer-events-none select-none opacity-50 text-gray-600 bg-white/75")}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
