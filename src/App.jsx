import { useCallback, useEffect, useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useLanguage } from "./i18n.js";
import { useDarkMode } from "./hooks/useDarkMode.js";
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
import Footer from "./components/Footer.jsx";
import InstallPrompt from "./components/InstallPrompt.jsx";

export default function App() {
  const [deck, setDeck, storageError, deckCorrupted] = useLocalStorage(
    STORAGE_KEY,
    DEFAULT_CARDS
  );
  const [index, setIndex] = useState(0);
  const [importError, setImportError] = useState(null);
  const [lang, setLang, t] = useLanguage();
  const [theme, toggleTheme] = useDarkMode();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    if (!importError) return;
    const timer = setTimeout(() => setImportError(null), 5000);
    return () => clearTimeout(timer);
  }, [importError]);

  if (deck.length === 0 && index !== 0) {
    setIndex(0);
  } else if (deck.length > 0 && index >= deck.length) {
    setIndex(deck.length - 1);
  }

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

  const handleImport = useCallback(
    async (file) => {
      setImportError(null);
      try {
        const imported = await importDeckFromFile(file);
        setDeck(imported);
        setIndex(0);
      } catch (err) {
        setImportError(t[err.message] || err.message);
      }
    },
    [setDeck, t]
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <h1 className="text-xl font-bold text-indigo-700 dark:text-indigo-400">
            Morajaa
          </h1>
          <Toolbar
            onExport={handleExport}
            onImport={handleImport}
            onImportError={setImportError}
            importError={importError}
            disabled={deck.length === 0}
            t={t}
            lang={lang}
            onLangChange={setLang}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        </div>
      </header>

      {deckCorrupted && (
        <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          {t.corruptDeck}
        </div>
      )}
      {storageError && (
        <div className="bg-amber-50 px-4 py-2 text-center text-sm text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
          {t.storageError}
        </div>
      )}

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-8 lg:flex-row">
        <section className="flex flex-1 flex-col items-center gap-6">
          {current && (
            <Flashcard
              key={current.id}
              card={current}
              t={t}
              onNext={goNext}
              onPrev={goPrev}
            />
          )}
          <ProgressBar current={index + 1} total={deck.length} t={t} />
          <StudyControls
            onPrev={goPrev}
            onNext={goNext}
            onShuffle={shuffle}
            disabled={deck.length === 0}
            t={t}
          />
          {deck.length === 0 && (
            <p className="text-sm text-slate-400 dark:text-slate-500">
              {t.emptyDeck}
            </p>
          )}
        </section>

        <DeckManager cards={deck} onAdd={addCard} onDelete={deleteCard} t={t} />
      </main>

      <Footer t={t} />
      <InstallPrompt t={t} />
    </div>
  );
}
