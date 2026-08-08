const CARD_COUNT = 15;

export type PokemonCard = {
  id: number;
  name: string;
  hp: number;
  image: string;
  type: string;
};

type PokeApiPokemon = {
  name: string;
  stats: { base_stat: number; stat: { name: string } }[];
  types: { slot: number; type: { name: string } }[];
  sprites: {
    other: {
      "official-artwork": {
        front_default: string | null;
      };
    };
  };
};

function toCard(data: PokeApiPokemon, id: number): PokemonCard {
  const hp = data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0;
  const image = data.sprites.other["official-artwork"].front_default ?? "";
  const type = data.types.find((t) => t.slot === 1)?.type.name ?? "normal";

  return {
    id,
    name: data.name,
    hp,
    image,
    type,
  };
}

export async function fetchPokemonCards(): Promise<PokemonCard[]> {
  const ids = Array.from({ length: CARD_COUNT }, (_, i) => i + 1);

  const pokemon = await Promise.all(
    ids.map(async (id) => {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data: PokeApiPokemon = await res.json();
      return toCard(data, id);
    })
  );

  return pokemon;
}
