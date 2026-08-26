import { NextResponse } from "next/server";
import { originalJourney, replacementJourney } from "../../../lib/journey";

export async function GET() {
  return NextResponse.json({
    route: "Ahmedabad → Palanpur",
    original: originalJourney,
    replacement: replacementJourney,
    ticketValid: true
  });
}
