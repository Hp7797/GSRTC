export type JourneyState = "CONFIRMED" | "LIVE" | "BUS_CHANGED" | "UPDATED" | "NAVIGATING" | "BOARDING";

export type Journey = { bus: string; platform: string; departure: string; seat: string };

export const originalJourney: Journey = { bus: "GJ-18-1234", platform: "12", departure: "7:40 PM", seat: "18" };
export const replacementJourney: Journey = { bus: "GJ-18-5678", platform: "8", departure: "7:45 PM", seat: "18" };
