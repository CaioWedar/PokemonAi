import { getPokemonApiUrl, getPokemonSpeciesApiUrl } from "@Constants/pokeApi";
import type { EvolutionChainResponse } from "@Types/evolution";
import type { PokemonDetails } from "@Types/pokemonDetails";
import type { PokemonApiTypeSlot, PokemonTypeBadge } from "@Types/pokemonType";
import type { PokemonApiStat } from "@Types/stats";

type ApiLocalized = { language: { name: string } };
type ApiFlavorText = ApiLocalized & { flavor_text: string };
type ApiGenus = ApiLocalized & { genus: string };
type ApiAbilitySlot = {
  is_hidden: boolean;
  slot: number;
  ability: { name: string };
};

type PokemonApiResponse = {
  height: number; // decimeters
  weight: number; // hectograms
  types: PokemonApiTypeSlot[];
  stats: PokemonApiStat[];
  abilities: ApiAbilitySlot[];
  cries?: { latest?: string | null; legacy?: string | null };
};

type SpeciesApiResponse = {
  flavor_text_entries: ApiFlavorText[];
  genera: ApiGenus[];
  evolution_chain?: { url: string } | null;
};

// Details never change, so one fetch per Pokémon per app session is enough.
const cache = new Map<number, PokemonDetails>();

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`PokeAPI ${response.status} for ${url}`);
  }
  return (await response.json()) as T;
}

function parseTypeIdFromUrl(url: string): number | null {
  const match = url.match(/\/type\/(\d+)\/?$/);
  const id = match ? Number(match[1]) : NaN;
  return Number.isFinite(id) && id > 0 ? id : null;
}

function mapTypes(apiTypes: PokemonApiTypeSlot[]): PokemonTypeBadge[] {
  return [...apiTypes]
    .sort((a, b) => a.slot - b.slot)
    .flatMap((item) => {
      const id = parseTypeIdFromUrl(item.type.url);
      return id ? [{ id, name: item.type.name }] : [];
    });
}

function cleanFlavorText(text: string): string {
  // PokeAPI flavor text uses \f and \n as line breaks.
  return text.replace(/\s+/g, " ").trim();
}

function formatAbilityName(name: string): string {
  return name
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export async function fetchPokemonDetails(
  pokeApiId: number,
): Promise<PokemonDetails> {
  const cached = cache.get(pokeApiId);
  if (cached) return cached;

  const [pokemon, species] = await Promise.all([
    fetchJson<PokemonApiResponse>(getPokemonApiUrl(pokeApiId)),
    fetchJson<SpeciesApiResponse>(getPokemonSpeciesApiUrl(pokeApiId)),
  ]);

  // The evolution chain is a nice-to-have: the screen still works without it.
  const evolution = species.evolution_chain?.url
    ? await fetchJson<EvolutionChainResponse>(
        species.evolution_chain.url,
      ).catch(() => null)
    : null;

  const englishTexts = species.flavor_text_entries.filter(
    (entry) => entry.language.name === "en",
  );
  const latestText = englishTexts[englishTexts.length - 1]?.flavor_text ?? "";
  const genus =
    species.genera.find((entry) => entry.language.name === "en")?.genus ?? "";

  const details: PokemonDetails = {
    pokeApiId,
    genus,
    description: cleanFlavorText(latestText),
    types: mapTypes(pokemon.types),
    heightMeters: pokemon.height / 10,
    weightKg: pokemon.weight / 10,
    abilities: [...pokemon.abilities]
      .sort((a, b) => a.slot - b.slot)
      .map((item) => ({
        name: formatAbilityName(item.ability.name),
        isHidden: item.is_hidden,
      })),
    stats: pokemon.stats,
    evolution,
    cryUrl: pokemon.cries?.latest ?? pokemon.cries?.legacy ?? null,
  };

  cache.set(pokeApiId, details);
  return details;
}
