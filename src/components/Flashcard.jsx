import { useState } from "react";
import { directionFor, isArabic } from "../utils/rtl.js";

export default function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);

  if (!card) return null;

  const frontDir = directionFor(card.front);
  const backDir = directionFor(card.back);

  return (
    <div className="flip-scene w-full max-w-xl">
      <button
        type="button"
        onClick={() => setFlipped((v) => !v)}
        aria-label="Flip card"
        className={`flip-card relative block h-64 w-full cursor-pointer rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
          flipped ? "is-flipped" : ""
        }`}
      >
        <div
          className="flip-face absolute inset-0 flex items-center justify-center rounded-2xl bg-white p-8"
          dir={frontDir}
        >
          <span
            className={`text-3xl font-semibold text-slate-800 ${
              isArabic(card.front) ? "font-arabic text-right" : ""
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
              isArabic(card.back) ? "font-arabic text-right" : ""
            }`}
          >
            {card.back}
          </span>
        </div>
      </button>
    </div>
  );
}
