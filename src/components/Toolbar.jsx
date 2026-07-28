export default function Toolbar({ onExport, onImport, importError, disabled }) {
  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      // Belt-and-suspenders: accept attribute is advisory only,
      // validate extension as defense-in-depth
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
        onClick={onExport}
        disabled={disabled}
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Export JSON
      </button>
      <label className="cursor-pointer rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
        Import JSON
        <input
          type="file"
          accept="application/json,.json"
          onChange={handleFile}
          className="hidden"
        />
      </label>
      {importError && (
        <span className="text-sm font-medium text-red-600">{importError}</span>
      )}
    </div>
  );
}
