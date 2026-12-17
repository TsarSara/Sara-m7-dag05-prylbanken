// Steg 2a · Laddningsläge.
// UPPGIFT: Returnera <p role="status">Laddar prylar…</p>
// (role="status" gör att skärmläsare läser upp texten utan att flytta fokus.)

export default function Laddar() {
  return <p role="status">Laddar prylar…</p>; // Visar ett meddelande medan prylarna hämtas.
  // role="status" gör att skärmläsare kan läsa upp meddelandet
}
