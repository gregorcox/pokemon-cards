export function PokemonGridSkeleton() {
  return (
    <ul
      className="grid grid-cols-3 gap-6"
      aria-busy="true"
      aria-label="Loading Pokemon cards"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <li key={i} className="animate-pulse rounded-lg border-2 border-orange-200 bg-card p-3">
          <div className="mb-2 flex justify-between">
            <div className="h-5 w-24 rounded bg-orange-100" />
            <div className="h-5 w-12 rounded bg-orange-100" />
          </div>
          <div className="aspect-square rounded border border-card-border bg-orange-50/80" />
        </li>
      ))}
    </ul>
  );
}
