/**
 * Extracts the Pokemon ID from a Pokemon API URL
 * @param url - The Pokemon API URL (e.g., "https://pokeapi.co/api/v2/pokemon/1/")
 * @returns The Pokemon ID as a number, or null if extraction fails
 */
export function getPokemonIdFromUrl(url: string): number | null {
  const match = url.match(/\/pokemon\/(\d+)\/?$/);
  return match ? parseInt(match[1], 10) : null;
}

/**
 * Gets the Pokemon image URL from a Pokemon API URL
 * Uses the official artwork sprite which is higher quality
 * @param url - The Pokemon API URL
 * @returns The Pokemon image URL, or a placeholder if ID extraction fails
 */
export function getPokemonImageUrl(url: string): string {
  const id = getPokemonIdFromUrl(url);

  if (!id) {
    // Return a placeholder or default image
    return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png";
  }

  // Use official artwork for better quality
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}
