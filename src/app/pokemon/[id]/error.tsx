"use client";

import ErrorFallback from "@/components/shared/error-fallback";

export default function Error({ error, reset }: IErrorBoundaryProps) {
  return (
    <main className="bg-linear-to-br from-violet-50 to-pink-200 p-4 md:p-10 dark:from-gray-950 dark:to-pink-950 min-h-screen flex items-center justify-center">
      <div className="container">
        <ErrorFallback error={error} reset={reset} />
      </div>
    </main>
  );
}
