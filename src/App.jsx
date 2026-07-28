import { useCallback, useEffect, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { DEFAULT_CARDS } from "./data/defaultCards.js";
import {
  STORAGE_KEY,
  exportDeck,
  importDeckFromFile,
  generateId,
} from "./utils/io.js";
import Flashcard from "./components/Flashcard.jsx";
import ProgressBar from "./components/ProgressBar.jsx";
import StudyControls from "./components/StudyControls.jsx";
import Toolbar from "./components/Toolbar.jsx";
import DeckManager from "./components/DeckManager.jsx";

export default function App() {
  const [deck, setDeck, storageError] = useLocalStorage(
    STORAGE_KEY,
    DEFAULT_CARDS
  );
  const [index, setIndex] = useState(0);
  const [importError, setImportError] = useState(null);

  useEffect(() => {
    setIndex((prev) => {
      if (deck.length === 0) return 0;
      if (prev >= deck.length) return deck.length - 1;
      return prev;
    });
  }, [deck.length]);

  // Auto-clear import error after 5 seconds
  useEffect(() => {
    if (!importError) return;
    const timer = setTimeout(() => setImportError(null), 5000);
    return () => clearTimeout(timer);
  }, [importError]);

  const current = deck[index];

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const shuffle = useCallback(() => {
    if (deck.length <= 1) return;
    const next = [...deck];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setDeck(next);
    setIndex(0);
  }, [deck, setDeck]);

  const addCard = useCallback(
    (card) => {
      setDeck((d) => [
        ...d,
        { id: generateId(), front: card.front, back: card.back },
      ]);
    },
    [setDeck]
  );

  const deleteCard = useCallback(
    (id) => {
      setDeck((d) => d.filter((c) => c.id !== id));
    },
    [setDeck]
  );

  const handleExport = useCallback(() => {
    exportDeck(deck);
  }, [deck]);

  const handleImport = useCallback(async (file) => {
    setImportError(null);
    try {
      const imported = await importDeckFromFile(file);
      setDeck(imported);
      setIndex(0);
    } catch (err) {
      setImportError(err.message);
    }
  }, [setDeck]);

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

      {storageError && (
        <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-700">
          Changes could not be saved. Your browser storage may be full or
          disabled.
        </div>
      )}

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row">
        <section className="flex flex-1 flex-col items-center gap-6">
          {current && <Flashcard key={current.id} card={current} />}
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
