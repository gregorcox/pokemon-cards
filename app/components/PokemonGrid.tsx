import { fetchPokemonCards } from "@/lib/pokeapi";
import { PokemonCard } from "./PokemonCard";

export async function PokemonGrid() {
  const cards = await fetchPokemonCards();

  return (
    <ul className="grid grid-cols-3 gap-6" aria-label="Pokemon cards">
      {cards.map((card) => (
        <li key={card.id}>
          <PokemonCard card={card} />
        </li>
      ))}
    </ul>
  );
}
