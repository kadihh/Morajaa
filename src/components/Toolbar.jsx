export default function Toolbar({
  onExport,
  onImport,
  importError,
  disabled,
  t,
  lang,
  onLangChange,
  theme,
  onToggleTheme,
}) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.name.endsWith(".json") && file.type !== "application/json") {
        onImport(Promise.reject(new Error("Please select a JSON file.")));
      } else {
        onImport(file);
      }
    }
    e.target.value = "";
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="rounded-lg border border-slate-300 p-2 text-slate-700 transition active:scale-95 active:transition-transform active:duration-100 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
      >
        {theme === "dark" ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path d="M10 2a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm4.22 1.78a1 1 0 0 1 1.41 0l.71.71a1 1 0 0 1-1.41 1.41l-.71-.71a1 1 0 0 1 0-1.41ZM18 10a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4.22 4.22a1 1 0 0 1 1.41 0l.71.71a1 1 0 0 1-1.41 1.41l-.71-.71a1 1 0 0 1 0-1.41Zm11.04 11.04a1 1 0 0 1 0 1.41l-.71.71a1 1 0 0 1-1.41-1.41l.71-.71a1 1 0 0 1 1.41 0ZM3 10a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1Zm2.04 5.04a1 1 0 0 1 0-1.41l.71-.71a1 1 0 0 1 1.41 1.41l-.71.71a1 1 0 0 1-1.41 0ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path fillRule="evenodd" d="M7.455 2.004a.75.75 0 0 1 .26.77 7 7 0 0 0 9.958 7.967.75.75 0 0 1 1.067.853A8.5 8.5 0 1 1 6.647 1.921a.75.75 0 0 1 .808.083Z" clipRule="evenodd" />
          </svg>
        )}
      </button>

      <button
        type="button"
        onClick={() => onLangChange(lang === "ar" ? "en" : "ar")}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition active:scale-95 active:transition-transform active:duration-100 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700"
      >
        {lang === "ar" ? "English" : "العربية"}
      </button>

      <button
        type="button"
        onClick={onExport}
        disabled={disabled}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition active:scale-95 active:transition-transform active:duration-100 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {t.exportJson}
      </button>
      <label className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition active:scale-95 active:transition-transform active:duration-100 hover:bg-slate-50 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-700">
        {t.importJson}
        <input
          type="file"
          accept="application/json,.json"
          onChange={handleFile}
          className="hidden"
        />
      </label>
      {importError && (
        <span className="text-sm font-medium text-red-600 dark:text-red-400">
          {importError}
        </span>
      )}
    </div>
  );
}
