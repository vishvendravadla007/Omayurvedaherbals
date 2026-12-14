import { Skeleton } from "@/components/shadcn/skeleton";

/**
 * Layout-matched placeholder while the protected dashboard resolves the
 * session and any future data. Keeps the first paint calm instead of flashing
 * an empty page.
 */
export default function AdminDashboardLoading() {
  return (
    <div className="space-y-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading the admin dashboard…</span>

      <div className="space-y-3">
        <Skeleton className="h-3 w-36" />
        <Skeleton className="h-12 w-64 max-w-full" />
        <Skeleton className="h-4 w-full max-w-md" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="space-y-4 rounded-2xl border border-border/80 bg-card p-6"
          >
            <div className="flex items-center justify-between">
              <Skeleton className="size-10 rounded-full" />
              <Skeleton className="h-5 w-24 rounded-full" />
            </div>
            <Skeleton className="h-6 w-44 max-w-full" />
            <Skeleton className="h-3 w-full" />
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Skeleton className="h-80 rounded-2xl" />
        <Skeleton className="h-80 rounded-2xl" />
      </div>
    </div>
  );
}
