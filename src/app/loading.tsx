import { Spinner } from "@/components/ui/spinner";
import React from "react";

export default function Loading() {
  return (
    <main className="bg-linear-to-br from-gray-50 to-blue-200 p-4 md:p-10 dark:from-gray-950 dark:to-blue-950 min-h-screen flex items-center justify-center">
      <div className="container flex items-center justify-center font-semibold text-lg gap-2">
        <Spinner className="size-5" /> Loading...
      </div>
    </main>
  );
}
