// Steg 3 · Data från ett API. useEffect kör kod EFTER att komponenten ritats: här startar vi hämtningen.
// Just nu använder appen fortfarande den lokala listan. Byt till hämtning:
// UPPGIFT:
//   - const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" });
//   - const [forsok, setForsok] = useState(0);
//   - useEffect(() => { ... }, [forsok]):
//       const controller = new AbortController();
//       hamtaPrylar(controller.signal).then(prylar => setHamtning({ status: "klar", prylar })).catch(...)
//       i catch: ignorera AbortError (err instanceof DOMException && err.name === "AbortError"), annars setHamtning({ status: "fel", meddelande })
//       return () => controller.abort();   // städfunktion
//   - status "laddar": visa <Laddar />    status "fel": visa <Felmeddelande ... onForsokIgen={forsokIgen} />
//   - status "klar": visa filter, antal och prylar som idag (men från hamtning.prylar)
//   - forsokIgen: setHamtning({ status: "laddar" }) och setForsok(forsok + 1)
import { useState } from "react";
import { useEffect } from "react";
import Layout from "./components/Layout.tsx";
import Prylar from "./components/Prylar.tsx";
import Filter from "./components/Filter.tsx";
import Card from "./components/Card.tsx";
//import { prylar } from "./data/prylar.ts";
import { toggleFavorit } from "./utils/favoriter.ts";
import { filtreraPrylar, tomtFilter } from "./utils/filter.ts";
import type { Filter as FilterTyp } from "./types.ts";
import { hamtaPrylar } from "./api/prylar.ts";
import type { Hamtning } from "./types.ts";
import Laddar from "./components/Laddar.tsx";
import Felmeddelande from "./components/Felmeddelande.tsx";

export default function App() {
  const [favoriter, setFavoriter] = useState<number[]>([]);
  const [filter, setFilter] = useState<FilterTyp>(tomtFilter);
  const [hamtning, setHamtning] = useState<Hamtning>({ status: "laddar" }); // Håller reda på om prylarna laddas, har hämtats eller om ett fel uppstått. Startvärdet är "laddar" eftersom hämtningen inte är klar ännu.
  const [forsok, setForsok] = useState(0); // Räknar hur många gånger vi har försökt hämta prylarna igen från API
  const synliga = // Filtrerar prylarna först när hämtningen är klar. Om prylarna fortfarande laddas eller ett fel uppstått används en tom lista.
    hamtning.status === "klar" ? filtreraPrylar(hamtning.prylar, filter) : [];

  function hanteraToggle(id: number) {
    setFavoriter(toggleFavorit(favoriter, id));
  }

  //useEffect används när komponenten behöver göra något utanför själva renderingen, som att hämta data från ett API.
  useEffect(() => { /* // Körs när komponenten visas första gången och när "forsok" ändras. */
    const controller = new AbortController(); // Skapar en controller som kan avbryta en pågående API-hämtning.

    hamtaPrylar(controller.signal) // Hämtar prylarna från API:et. controller.signal för att kunna avbryta hämtningen.
      .then((prylar) => {
        setHamtning({ status: "klar", prylar }); // Om hämtningen lyckas sparas prylarna och status ändras till "klar"
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") { // Om hämtningen avbrutits ska det inte räknas som ett fel.
          return;
        }
        const meddelande = // Hämtar felmeddelandet om det finns, annars används en standardtext.
          err instanceof Error ? err.message : "Något gick fel";
        setHamtning({ status: "fel", meddelande }); // Sparar felmeddelandet och ändrar status till "fel".
      });

    return () => controller.abort(); // Städfunktion som avbryter hämtningen när effekten städas upp.
  }, [forsok]);

  function forsokIgen() { /* Anropas när användaren vill försöka hämta prylarna igen efter ett fel. */
    setHamtning({ status: "laddar" });
    setForsok(forsok + 1); 
  }
  
  return (
    <Layout antalFavoriter={favoriter.length}>
      {hamtning.status === "laddar" && <Laddar />} {/* Visar laddningskomponenten medan prylarna hämtas. */} 
      {/* Visar felmeddelandet och möjlighet att försöka igen om hämtningen misslyckas. */}
      {hamtning.status === "fel" && ( 
        <Felmeddelande
          meddelande={hamtning.meddelande}
          onForsokIgen={forsokIgen}
        />
      )}
      {/* Visar filter och prylar först när hämtningen lyckats. */}
      {hamtning.status === "klar" && (
        <>
          <Filter filter={filter} onChange={setFilter} />

          <p className="antal" aria-live="polite">
            Visar {synliga.length} av {hamtning.prylar.length} prylar
          </p>

          {synliga.length === 0 ? (
            <p>Inga prylar matchar dina filter.</p>
          ) : (
            <Prylar
              prylar={synliga}
              favoriter={favoriter}
              onToggleFavorit={hanteraToggle}
            />
          )}
        </>
      )}

      <Card rubrik="Så funkar det">
        <ol>
          <li>Hitta en pryl hos en granne.</li>
          <li>Tryck på Låna.</li>
          <li>Hämta, använd och lämna tillbaka.</li>
        </ol>
      </Card>
    </Layout>
  );
}
