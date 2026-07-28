const BASE =
  "rounded-lg px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40";

export default function StudyControls({ onPrev, onNext, onShuffle, disabled }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={onPrev}
        disabled={disabled}
        className={`${BASE} bg-slate-100 text-slate-700 hover:bg-slate-200`}
      >
        Previous
      </button>
      <button
        type="button"
        onClick={onShuffle}
        disabled={disabled}
        className={`${BASE} bg-amber-100 text-amber-800 hover:bg-amber-200`}
      >
        Shuffle
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={disabled}
        className={`${BASE} bg-indigo-600 text-white hover:bg-indigo-700`}
      >
        Next
      </button>
    </div>
  );
}
