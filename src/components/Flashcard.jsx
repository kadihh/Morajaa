import { useMemo, useState } from "react";
import { directionFor } from "../utils/rtl.js";

export default function Flashcard({ card, t }) {
  const [flipped, setFlipped] = useState(false);

  if (!card) return null;

  const frontDir = useMemo(() => directionFor(card.front), [card.front]);
  const backDir = useMemo(() => directionFor(card.back), [card.back]);

  const handleFlip = () => setFlipped((v) => !v);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      e.preventDefault();
      handleFlip();
    }
  };

  return (
    <div className="flip-scene w-full max-w-xl">
      <button
        type="button"
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        aria-label={t.flashcardLabel(card.front)}
        className={`flip-card relative block h-64 w-full cursor-pointer rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
          flipped ? "is-flipped" : ""
        }`}
      >
        <div
          className="flip-face absolute inset-0 flex items-center justify-center rounded-2xl bg-white p-8 dark:bg-slate-800"
          dir={frontDir}
        >
          <span
            className={`text-3xl font-semibold text-slate-800 dark:text-slate-200 ${
              frontDir === "rtl" ? "font-arabic text-right" : ""
            }`}
          >
            {card.front}
          </span>
        </div>
        <div
          className="flip-face flip-back absolute inset-0 flex items-center justify-center rounded-2xl bg-indigo-600 p-8"
          dir={backDir}
        >
          <span
            className={`text-3xl font-semibold text-white ${
              backDir === "rtl" ? "font-arabic text-right" : ""
            }`}
          >
            {card.back}
          </span>
        </div>
      </button>
    </div>
  );
}
