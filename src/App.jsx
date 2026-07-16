import { useEffect, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { DEFAULT_CARDS } from "./data/defaultCards.js";
import { STORAGE_KEY, exportDeck, importDeckFromFile } from "./utils/io.js";
import Flashcard from "./components/Flashcard.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import StudyControls from "./components/StudyControls.jsx";
import Toolbar from "./components/Toolbar.jsx";
import DeckManager from "./components/DeckManager.jsx";

let addCounter = 0;
function withId(card) {
  addCounter += 1;
  return { id: `card-${Date.now()}-${addCounter}`, ...card };
}

export default function App() {
  const [deck, setDeck] = useLocalStorage(STORAGE_KEY, DEFAULT_CARDS);
  const [index, setIndex] = useState(0);
  const [importError, setImportError] = useState(null);

  useEffect(() => {
    if (deck.length === 0) {
      setIndex(0);
    } else if (index >= deck.length) {
      setIndex(deck.length - 1);
    }
  }, [deck.length, index]);

  const current = deck[index];

  const goNext = () => {
    if (deck.length === 0) return;
    setIndex((i) => (i + 1) % deck.length);
  };

  const goPrev = () => {
    if (deck.length === 0) return;
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  };

  const shuffle = () => {
    if (deck.length <= 1) return;
    const next = [...deck];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setDeck(next);
    setIndex(0);
  };

  const addCard = (card) => {
    setDeck((d) => [...d, withId(card)]);
  };

  const deleteCard = (id) => {
    setDeck((d) => d.filter((c) => (c.id ?? null) !== id));
  };

  const handleExport = () => {
    exportDeck(deck);
  };

  const handleImport = async (file) => {
    setImportError(null);
    try {
      const imported = await importDeckFromFile(file);
      setDeck(imported);
      setIndex(0);
    } catch (err) {
      setImportError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-indigo-700">Morajaa</h1>
          <Toolbar
            onExport={handleExport}
            onImport={handleImport}
            importError={importError}
            disabled={deck.length === 0}
          />
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row">
        <section className="flex flex-1 flex-col items-center gap-6">
          <Flashcard key={current?.id ?? index} card={current} />
          <ProgressBar current={index + 1} total={deck.length} />
          <StudyControls
            onPrev={goPrev}
            onNext={goNext}
            onShuffle={shuffle}
            disabled={deck.length === 0}
          />
          {deck.length === 0 && (
            <p className="text-sm text-slate-400">
              Your deck is empty. Add a card or import a JSON file.
            </p>
          )}
        </section>

        <DeckManager cards={deck} onAdd={addCard} onDelete={deleteCard} />
      </main>
    </div>
  );
}
