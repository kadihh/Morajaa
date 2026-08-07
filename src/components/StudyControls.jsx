const BASE =
  "rounded-lg px-4 py-2 text-sm font-medium transition active:scale-95 active:transition-transform active:duration-100 disabled:cursor-not-allowed disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-indigo-400";

export default function StudyControls({
  onPrev,
  onNext,
  onShuffle,
  disabled,
  t,
}) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        disabled={disabled}
        className={`${BASE} bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600`}
      >
        {t.previous}
      </button>
      <button
        type="button"
        onClick={onShuffle}
        disabled={disabled}
        className={`${BASE} bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-300 dark:hover:bg-amber-800/40`}
      >
        {t.shuffle}
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className={`${BASE} bg-indigo-600 text-white hover:bg-indigo-700 dark:hover:bg-indigo-500`}
      >
        {t.next}
      </button>
    </div>
  );
}
