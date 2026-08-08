export function PokemonGridSkeleton() {
  return (
    <ul
      className="grid grid-cols-1 gap-6 md:grid-cols-3"
      aria-busy="true"
      aria-label="Loading Pokemon cards"
    >
      {Array.from({ length: 15 }, (_, i) => (
        <li
          key={i}
          className="flex aspect-[5/7] animate-pulse flex-col rounded-lg border-2 border-stone-200 bg-card p-3"
        >
          <div className="mb-2 flex shrink-0 justify-between">
            <div className="h-5 w-24 rounded bg-stone-100" />
            <div className="h-5 w-12 rounded bg-stone-100" />
          </div>
          <div className="grid min-h-0 flex-1 grid-rows-2 gap-2">
            <div className="rounded border border-card-border bg-stone-50/80" />
            <div className="rounded border border-card-border bg-stone-50/80" />
          </div>
        </li>
      ))}
    </ul>
  );
}
