export default function BlogLoading() {
  return (
    <div className="container mx-auto max-w-6xl min-h-screen px-4 pt-32 pb-24 font-sans">
      <div className="mb-12 border-b border-border pb-10">
        <div className="mb-4 h-4 w-16 animate-pulse rounded bg-muted" />
        <div className="h-12 w-3/4 max-w-xl animate-pulse rounded-lg bg-muted" />
        <div className="mt-6 h-5 w-full max-w-md animate-pulse rounded bg-muted/60" />
      </div>
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <div className="aspect-[16/10] animate-pulse rounded-xl bg-muted" />
            <div className="h-3 w-24 animate-pulse rounded bg-muted/60" />
            <div className="h-5 w-3/4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-full animate-pulse rounded bg-muted/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
