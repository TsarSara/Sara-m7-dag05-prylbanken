// Steg 2b · Felläge.
// UPPGIFT: Returnera <div role="alert"> med
//   - <p> som visar meddelande
//   - <Button onClick={onForsokIgen}>Försök igen</Button>   (importera Button från ./Button.tsx)
import Button from "./Button";
// Props som komponenten tar emot.
type FelmeddelandeProps = {
  meddelande: string;
  onForsokIgen: () => void; 
}; // Funktion som anropas när användaren vill försöka igen.

export default function Felmeddelande({ meddelande, onForsokIgen }: FelmeddelandeProps) {
  // Visar ett felmeddelande och en knapp för att försöka igen.
  return (
    <div role="alert"> {/*  role="alert" gör att skärmläsare uppmärksammar användaren på felet. */}
      <p>{meddelande}</p>
      <Button onClick={onForsokIgen}>Försök igen</Button>
    </div>
  );
}
