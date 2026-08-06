import { useMemo, useRef, useState } from "react";
import { directionFor } from "../utils/rtl.js";

export default function Flashcard({ card, t, onNext, onPrev }) {
  const [flipped, setFlipped] = useState(false);
  const touchRef = useRef(null);

  const frontDir = useMemo(() => directionFor(card?.front), [card?.front]);
  const backDir = useMemo(() => directionFor(card?.back), [card?.back]);

  if (!card) return null;

  const handleFlip = () => setFlipped((v) => !v);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
      e.preventDefault();
      handleFlip();
    }
  };

  const onTouchStart = (e) => {
    const touch = e.touches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e) => {
    if (!touchRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchRef.current.x;
    const dy = touch.clientY - touchRef.current.y;
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);

    if (absDx < 50 && absDy < 50) return;

    if (absDx > absDy) {
      if (absDx > 50 && absDy < 40) {
        if (dx < 0) onNext?.();
        else onPrev?.();
      }
    } else {
      if (absDy > 50 && absDx < 40) {
        handleFlip();
      }
    }
  };

  return (
    <div className="flip-scene w-full max-w-xl animate-fade-in-up">
      <button
        type="button"
        onClick={handleFlip}
        onKeyDown={handleKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label={t.flashcardLabel(card.front)}
        aria-pressed={flipped}
        className={`flip-card relative block h-64 w-full cursor-pointer rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
          flipped ? "is-flipped" : ""
        }`}
      >
        <div
          aria-hidden={flipped}
          className="flip-face absolute inset-0 flex items-center justify-center overflow-y-auto rounded-2xl bg-white p-8 dark:bg-slate-800"
          dir={frontDir}
        >
          <span
            className={`break-words whitespace-pre-wrap text-3xl font-semibold text-slate-800 dark:text-slate-200 ${
              frontDir === "rtl" ? "font-arabic text-right" : ""
            }`}
          >
            {card.front}
          </span>
        </div>
        <div
          aria-hidden={!flipped}
          className="flip-face flip-back absolute inset-0 flex items-center justify-center overflow-y-auto rounded-2xl bg-indigo-600 p-8"
          dir={backDir}
        >
          <span
            className={`break-words whitespace-pre-wrap text-3xl font-semibold text-white ${
              backDir === "rtl" ? "font-arabic text-right" : ""
            }`}
          >
            {card.back}
          </span>
        </div>
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {flipped ? card.back : card.front}
      </span>
    </div>
  );
}
