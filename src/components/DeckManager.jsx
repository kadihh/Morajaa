import { useCallback, useMemo, useState } from "react";
import { directionFor } from "../utils/rtl.js";

export default function DeckManager({ cards, onAdd, onDelete }) {
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [added, setAdded] = useState(false);

  const frontDir = useMemo(() => directionFor(front), [front]);
  const backDir = useMemo(() => directionFor(back), [back]);

  const submit = useCallback(
    (e) => {
      e.preventDefault();
      const f = front.trim();
      const b = back.trim();
      if (!f || !b) return;
      onAdd({ front: f, back: b });
      setFront("");
      setBack("");
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    },
    [front, back, onAdd]
  );

  return (
    <aside className="flex w-full flex-col gap-6 rounded-2xl bg-white p-5 shadow-sm lg:w-80">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-800">Add a card</h2>
        <textarea
          value={front}
          onChange={(e) => setFront(e.target.value)}
          dir={frontDir}
          placeholder="Front (e.g. Hello)"
          rows={2}
          maxLength={2000}
          className={`resize-none rounded-lg border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
            frontDir === "rtl" ? "font-arabic text-right" : ""
          }`}
        />
        <textarea
          value={back}
          onChange={(e) => setBack(e.target.value)}
          dir={backDir}
          placeholder="Back (e.g. مرحباً)"
          rows={2}
          maxLength={2000}
          className={`resize-none rounded-lg border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
            backDir === "rtl" ? "font-arabic text-right" : ""
          }`}
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          {added ? "Added ✓" : "Add card"}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-800">
          Deck ({cards.length})
        </h2>
        <ul className="flex max-h-72 flex-col gap-2 overflow-y-auto">
          {cards.map((card) => {
            const cardFrontDir = directionFor(card.front);
            const cardBackDir = directionFor(card.back);
            return (
              <li
                key={card.id}
                className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 p-2"
              >
                <div className="min-w-0">
                  <p
                    className={`truncate text-sm text-slate-700 ${
                      cardFrontDir === "rtl" ? "font-arabic text-right" : ""
                    }`}
                    dir={cardFrontDir}
                  >
                    {card.front}
                  </p>
                  <p
                    className={`truncate text-xs text-slate-400 ${
                      cardBackDir === "rtl" ? "font-arabic text-right" : ""
                    }`}
                    dir={cardBackDir}
                  >
                    {card.back}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDelete(card.id)}
                  aria-label="Delete card"
                  className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-red-600 transition hover:bg-red-50"
                >
                  Delete
                </button>
              </li>
            );
          })}
          {cards.length === 0 && (
            <li className="text-sm text-slate-400">No cards yet.</li>
          )}
        </ul>
      </div>
    </aside>
  );
}
