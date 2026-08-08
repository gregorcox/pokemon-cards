import Image from "next/image";
import type { PokemonCard as PokemonCardData } from "@/lib/pokeapi";

type Props = {
  card: PokemonCardData;
};

export function PokemonCard({ card }: Props) {
  return (
    <article className="rounded-lg border-2 border-orange-400 bg-card p-3 shadow-sm">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold capitalize">{card.name}</h2>
        <p className="text-sm">
          <span className="font-bold">HP</span> {card.hp}
        </p>
      </div>

      <div className="relative aspect-square overflow-hidden rounded border border-card-border bg-orange-50/80">
        <Image
          src={card.image}
          alt={card.name}
          fill
          className="object-contain p-3"
          sizes="240px"
        />
      </div>
    </article>
  );
}
