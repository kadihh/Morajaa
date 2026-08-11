import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { directionFor } from "../utils/rtl.js";

export default function DeckManager({
  cards,
  onAdd,
  onDelete,
  onSelect,
  currentIndex,
  t,
}) {
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [added, setAdded] = useState(false);
  const addedTimer = useRef(null);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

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
      if (addedTimer.current) clearTimeout(addedTimer.current);
      addedTimer.current = setTimeout(() => {
        addedTimer.current = null;
        setAdded(false);
      }, 1500);
    },
    [front, back, onAdd]
  );

  return (
    <aside className="flex w-full flex-col gap-6 rounded-2xl bg-white p-5 shadow-sm dark:bg-slate-800 dark:shadow-slate-900/50 lg:w-80">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          {t.addCard}
        </h2>
        <textarea
          value={front}
          onChange={(e) => setFront(e.target.value)}
          dir={frontDir}
          placeholder={t.frontPlaceholder}
          aria-label={t.frontLabel}
          rows={2}
          maxLength={2000}
          className={`resize-none rounded-lg border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 ${
            frontDir === "rtl" ? "font-arabic text-right" : ""
          }`}
        />
        <textarea
          value={back}
          onChange={(e) => setBack(e.target.value)}
          dir={backDir}
          placeholder={t.backPlaceholder}
          aria-label={t.backLabel}
          rows={2}
          maxLength={2000}
          className={`resize-none rounded-lg border border-slate-300 p-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200 ${
            backDir === "rtl" ? "font-arabic text-right" : ""
          }`}
        />
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition active:scale-95 active:transition-transform active:duration-100 hover:bg-indigo-700 dark:hover:bg-indigo-500"
        >
          {added ? t.addedBtn : t.addBtn}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
          {t.deckTitle} ({cards.length})
        </h2>
        <ul className="no-scrollbar flex max-h-72 flex-col gap-2 overflow-y-auto">
          {cards.map((card, i) => {
            const cardFrontDir = directionFor(card.front);
            const isCurrent = i === currentIndex;
            return (
              <li
                key={card.id}
                className="animate-fade-in-up flex items-center gap-2 rounded-lg border border-slate-200 p-1.5 dark:border-slate-700"
                style={{ animationDelay: `${Math.min(i * 30, 300)}ms` }}
              >
                <button
                  type="button"
                  onClick={() => onSelect?.(i)}
                  dir={cardFrontDir}
                  className={`min-w-0 flex-1 truncate rounded-md p-1.5 text-start text-sm transition focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                    isCurrent
                      ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
                  } ${cardFrontDir === "rtl" ? "font-arabic" : ""}`}
                >
                  {card.front}
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(card.id)}
                  aria-label={t.delete}
                  className="shrink-0 rounded-md px-2 py-1 text-xs font-medium text-red-600 transition active:scale-95 active:transition-transform active:duration-100 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  {t.delete}
                </button>
              </li>
            );
          })}
          {cards.length === 0 && (
            <li className="text-sm text-slate-400 dark:text-slate-500">
              {t.noCards}
            </li>
          )}
        </ul>
      </div>
    </aside>
  );
}
