import { fetchPokemonCards } from "@/lib/pokeapi";
import { PokemonCard } from "./PokemonCard";

export async function PokemonGrid() {
  const cards = await fetchPokemonCards();

  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-3" aria-label="Pokemon cards">
      {cards.map((card) => (
        <li key={card.id}>
          <PokemonCard card={card} />
        </li>
      ))}
    </ul>
  );
}
