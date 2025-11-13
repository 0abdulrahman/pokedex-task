"use client";

import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import { ArrowLeftIcon, RotateCcwIcon } from "lucide-react";
import Link from "next/link";

export default function ErrorFallback({ error, reset }: IErrorBoundaryProps) {
  // Variables
  const errorMessage = error.message || "Oops! Something went wrong.";

  return (
    <div className="col-span-4 flex items-center gap-8 justify-center my-20">
      {/* Image */}
      <Image
        priority
        className="brightness-110 w-32 md:w-40 lg:w-56"
        src="/images/sad-pokemon.webp"
        alt="Sad Pokemon"
        width={200}
        height={0}
      />

      {/* Info */}
      <div className="flex flex-col items-center gap-4">
        {/* Error Message */}
        <p className="text-sm md:text-base border-b pb-2 border-black/5 dark:border-white/10 text-center font-medium text-black dark:text-foreground italic">{errorMessage}</p>

        {/* Actions */}
        <div className="flex flex-col gap-1 w-28">
          {/* Retry */}
          <Button onClick={reset} className="w-full">
            <RotateCcwIcon className="size-4" /> Retry
          </Button>

          {/* Go Back */}
          <Button variant="link" asChild className="w-full">
            <Link href="/">
              <ArrowLeftIcon className="size-4" /> Go Back
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
