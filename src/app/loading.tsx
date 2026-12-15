export default function Loading() {
  return (
    <div className="container-x py-16" aria-busy="true" aria-label="Φόρτωση">
      <div className="h-10 w-64 animate-pulse bg-sand" />
      <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <div key={i} className="aspect-[3/4] animate-pulse bg-sand" />)}
      </div>
    </div>
  );
}
