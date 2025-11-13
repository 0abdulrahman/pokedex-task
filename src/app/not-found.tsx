import NotFoundFallback from "@/components/shared/not-found-fallback";

export default function NotFound() {
  return (
    <main className="bg-linear-to-br from-gray-50 to-green-200 p-4 md:p-10 dark:from-gray-950 dark:to-green-950 min-h-screen flex items-center justify-center">
      <div className="container">
        <NotFoundFallback />
      </div>
    </main>
  );
}
