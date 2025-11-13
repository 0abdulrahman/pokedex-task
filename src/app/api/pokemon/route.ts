import { getPokemon } from "@/lib/services/pokemon.service";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const pokemon = await getPokemon(request.nextUrl.searchParams);

    return NextResponse.json(pokemon);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}
