export function CatalogSkeleton() {
  return (
    <div className="container-x" aria-busy="true" aria-label="Φόρτωση προϊόντων">
      <div className="h-12 border-y border-sand" />
      <ul className="grid grid-cols-2 gap-x-3 gap-y-10 pt-6 md:grid-cols-3 lg:ml-[280px]">
        {Array.from({ length: 6 }).map((_, i) => (
          <li key={i}>
            <div className="aspect-[3/4] animate-pulse bg-sand" />
            <div className="mt-3 h-3 w-2/3 animate-pulse bg-sand" />
            <div className="mt-2 h-3 w-1/4 animate-pulse bg-sand" />
          </li>
        ))}
      </ul>
    </div>
  );
}
