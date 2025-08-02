
import React, { useState } from "react";

const quiz = [
  {
    domanda: "Quale principio regola l'azione amministrativa?",
    risposte: ["Legalità", "Discrezionalità", "Opportunità"],
    corretta: "Legalità",
    approfondimento: "Il principio di legalità impone alla PA di agire nel rispetto delle leggi vigenti."
  },
  {
    domanda: "Chi esercita il potere legislativo secondo la Costituzione italiana?",
    risposte: ["Il Parlamento", "Il Governo", "Il Presidente della Repubblica"],
    corretta: "Il Parlamento",
    approfondimento: "L'art. 70 della Costituzione assegna il potere legislativo alle due Camere."
  }
];

function App() {
  const [indice, setIndice] = useState(0);
  const [risposta, setRisposta] = useState(null);
  const [punteggio, setPunteggio] = useState(0);

  const domandaCorrente = quiz[indice];

  const seleziona = (scelta) => {
    setRisposta(scelta);
    if (scelta === domandaCorrente.corretta) setPunteggio(punteggio + 1);
  };

  const prossima = () => {
    setRisposta(null);
    setIndice(indice + 1);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>Simulatore Polizia Locale</h1>
      <p><strong>Domanda {indice + 1}:</strong> {domandaCorrente.domanda}</p>
      {domandaCorrente.risposte.map((r, i) => (
        <button
          key={i}
          onClick={() => seleziona(r)}
          style={{ display: 'block', margin: '10px 0', padding: '10px', width: '100%' }}
          disabled={risposta !== null}
        >
          {r}
        </button>
      ))}
      {risposta && (
        <>
          <p>
            {risposta === domandaCorrente.corretta ? "✅ Corretta!" : `❌ Sbagliata. Corretta: ${domandaCorrente.corretta}`}
          </p>
          <p><em>{domandaCorrente.approfondimento}</em></p>
          {indice < quiz.length - 1 ? (
            <button onClick={prossima}>Prossima domanda</button>
          ) : (
            <p>Quiz completato! Punteggio: {punteggio}/{quiz.length}</p>
          )}
        </>
      )}
    </div>
  );
}

export default App;
