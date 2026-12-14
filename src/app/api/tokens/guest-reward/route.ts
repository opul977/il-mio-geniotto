import { NextResponse } from "next/server";

export async function POST() {
    return NextResponse.json(
        {
            error: "La ricompensa gettoni tramite annunci non è attiva su questa piattaforma.",
        },
        { status: 410 }
    );
}
