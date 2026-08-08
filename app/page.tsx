import { Suspense } from "react";
import { PokemonGrid } from "./components/PokemonGrid";
import { PokemonGridSkeleton } from "./components/PokemonGridSkeleton";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-10 text-center text-2xl font-semibold tracking-tight md:text-3xl">
        Browse our Pokemon card range
      </h1>

      <Suspense fallback={<PokemonGridSkeleton />}>
        <PokemonGrid />
      </Suspense>
    </main>
  );
}
