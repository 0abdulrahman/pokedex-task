export interface IPokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface IPokemonCries {
  latest: string;
  legacy: string;
}

export interface IPokemonForm {
  name: string;
  url: string;
}

export interface IPokemonGameIndex {
  game_index: number;
  version: {
    name: string;
    url: string;
  };
}

export interface IPokemonHeldItem {
  item: {
    name: string;
    url: string;
  };
  version_details: Array<{
    rarity: number;
    version: {
      name: string;
      url: string;
    };
  }>;
}

export interface IPokemonMove {
  move: {
    name: string;
    url: string;
  };
  version_group_details: Array<{
    level_learned_at: number;
    move_learn_method: {
      name: string;
      url: string;
    };
    version_group: {
      name: string;
      url: string;
    };
  }>;
}

export interface IPokemonSpecies {
  name: string;
  url: string;
}

export interface IPokemonSprites {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other?: {
    dream_world?: {
      front_default: string | null;
      front_female: string | null;
    };
    home?: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
    "official-artwork"?: {
      front_default: string | null;
      front_shiny: string | null;
    };
  };
  versions?: Record<string, unknown>;
}

export interface IPokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface IPokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface IPokemon {
  abilities: IPokemonAbility[];
  height: number;
  base_experience: number;
  cries: IPokemonCries;
  forms: IPokemonForm[];
  game_indices: IPokemonGameIndex[];
  held_items: IPokemonHeldItem[];
  id: number;
  is_default: boolean;
  location_area_encounters: string;
  moves: IPokemonMove[];
  name: string;
  order: number;
  past_abilities: IPokemonAbility[];
  past_types: IPokemonType[];
  species: IPokemonSpecies;
  sprites: IPokemonSprites;
  stats: IPokemonStat[];
  types: IPokemonType[];
  weight: number;
}

export type IPokemonList = Array<{
  name: string;
  url: string;
}>;
