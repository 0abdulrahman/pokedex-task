import { getPokemon } from "@/lib/services/pokemon.service";
import { NextRequest, NextResponse } from "next/server";

/**
 * GET request to fetch the pokemon data from the backend API
 * @param request - The request object
 * @returns NextResponse with the pokemon data or an error response
 */
export async function GET(request: NextRequest) {
  try {
    const pokemon = await getPokemon(request.nextUrl.searchParams);

    return NextResponse.json(pokemon);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
