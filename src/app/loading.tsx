export default function Loading() {
  return (
    <div className="container py-14 lg:py-20" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading page content</span>
      <div className="h-3 w-28 animate-pulse rounded-full bg-sage-mid/70" />
      <div className="mt-5 h-12 w-full max-w-xl animate-pulse rounded-2xl bg-sage-light" />
      <div className="mt-4 h-4 w-full max-w-2xl animate-pulse rounded-full bg-sage-light/80" />
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-3xl border border-line/60 bg-ivory"
          >
            <div className="aspect-[4/5] animate-pulse bg-sage-light" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-20 animate-pulse rounded-full bg-sage-mid/60" />
              <div className="h-5 w-3/4 animate-pulse rounded-full bg-sage-light" />
              <div className="h-3 w-full animate-pulse rounded-full bg-sage-light/80" />
              <div className="h-3 w-1/2 animate-pulse rounded-full bg-sage-light/80" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
