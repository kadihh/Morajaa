export default function ProgressBar({ current, total, t }) {
  if (total === 0) return null;

  const pct = Math.round((current / total) * 100);

  return (
    <div className="w-full">
      <div className="mb-1 flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <span>{t.cardOf(current, total)}</span>
        <span>{pct}%</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuetext={t.cardOf(current, total)}
        className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700"
      >
        <div
          className="h-full rounded-full bg-indigo-500 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
