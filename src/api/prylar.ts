// Steg 1 · Hämta data med fetch. Funktionen är async: den ger tillbaka ett Promise.
// UPPGIFT:
//   - const svar = await fetch("/prylar.json", { signal });
//   - är svar.ok false? kasta: throw new Error(`Kunde inte hämta prylar (${svar.status})`)
//   - annars: return (await svar.json()) as Pryl[];
// (fetch kastar inte fel för 404/500, därför måste du kolla svar.ok själv.)

import type { Pryl } from "../types.ts";
// Hämtar prylar från JSON-filen.
export async function hamtaPrylar(signal?: AbortSignal): Promise<Pryl[]> { // signal används för att kunna avbryta hämtningen.
  //void signal;
  const svar = await fetch("/prylar.json", {signal}); // Hämtar filen och väntar på svar från servern.
  // Kontrollerar om hämtningen misslyckades, t.ex. vid 404 eller 500.
  if (!svar.ok) {
    throw new Error(`Kunde inte hämta prylar (${svar.status})`); // Kastar ett fel med statuskoden om svaret inte är OK.
  }     
  return (await svar.json()) as Pryl[]; //as Pryl[] talar om för TypeScript vilken typ resultatet ska behandlas som.
}
