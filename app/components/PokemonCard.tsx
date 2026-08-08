import Image from "next/image";
import type { PokemonCard as PokemonCardData } from "@/lib/pokeapi";

type Props = {
  card: PokemonCardData;
};

const typeStyles: Record<string, { border: string; bg: string }> = {
  bug: { border: "border-lime-600", bg: "bg-lime-50/80" },
  dark: { border: "border-stone-700", bg: "bg-stone-100/80" },
  dragon: { border: "border-indigo-600", bg: "bg-indigo-50/80" },
  electric: { border: "border-yellow-500", bg: "bg-yellow-50/80" },
  fairy: { border: "border-pink-400", bg: "bg-pink-50/80" },
  fighting: { border: "border-orange-700", bg: "bg-orange-50/80" },
  fire: { border: "border-red-500", bg: "bg-red-50/80" },
  flying: { border: "border-sky-400", bg: "bg-sky-50/80" },
  ghost: { border: "border-violet-600", bg: "bg-violet-50/80" },
  grass: { border: "border-green-600", bg: "bg-green-50/80" },
  ground: { border: "border-amber-700", bg: "bg-amber-50/80" },
  ice: { border: "border-cyan-400", bg: "bg-cyan-50/80" },
  normal: { border: "border-stone-400", bg: "bg-stone-50/80" },
  poison: { border: "border-purple-600", bg: "bg-purple-50/80" },
  psychic: { border: "border-fuchsia-500", bg: "bg-fuchsia-50/80" },
  rock: { border: "border-yellow-800", bg: "bg-yellow-50/80" },
  steel: { border: "border-slate-500", bg: "bg-slate-50/80" },
  water: { border: "border-blue-500", bg: "bg-blue-50/80" },
};

export function PokemonCard({ card }: Props) {
  const styles = typeStyles[card.type] ?? typeStyles.normal;

  return (
    <article
      className={`flex aspect-[5/7] flex-col rounded-lg border-2 bg-card p-3 shadow-sm ${styles.border}`}
    >
      <div className="mb-2 flex shrink-0 items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold capitalize md:text-lg">{card.name}</h2>
        <p className="text-xs md:text-sm">
          <span className="font-bold">HP</span> {card.hp}
        </p>
      </div>

      <div className="grid min-h-0 flex-1 grid-rows-2 gap-2">
        <div
          className={`relative min-h-0 overflow-hidden rounded border border-card-border ${styles.bg}`}
        >
          <Image
            src={card.image}
            alt={card.name}
            fill
            className="object-contain p-2"
            sizes="240px"
          />
        </div>

        <div className={`min-h-0 rounded border border-card-border ${styles.bg}`} />
      </div>
    </article>
  );
}
