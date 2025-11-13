"use client";

import "./globals.css";
import ErrorFallback from "@/components/shared/error-fallback";

export default function Error({ error, reset }: IErrorBoundaryProps) {
  return (
    <html lang="en">
      <body>
        <main className="bg-linear-to-br from-gray-50 to-red-200 p-4 md:p-10 dark:from-gray-950 dark:to-red-950 min-h-screen flex items-center justify-center">
          <div className="container">
            <ErrorFallback error={error} reset={reset} />
          </div>
        </main>
      </body>
    </html>
  );
}
