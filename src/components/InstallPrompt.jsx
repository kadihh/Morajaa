import { useEffect, useState } from "react";

export default function InstallPrompt({ t }) {
  const [deferred, setDeferred] = useState(null);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => setDeferred(null);
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (!deferred) return null;

  const install = async () => {
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-xl bg-slate-800 px-4 py-3 text-slate-100 shadow-lg dark:bg-slate-700">
        <span className="text-sm font-medium">{t.installApp}</span>
        <button
          type="button"
          onClick={install}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition active:scale-95 hover:bg-indigo-500"
        >
          {t.installApp}
        </button>
      </div>
    </div>
  );
}
