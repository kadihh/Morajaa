import { useEffect, useState } from "react";

const DISMISS_KEY = "morajaa.installDismissed";

export default function InstallPrompt({ t }) {
  const [deferred, setDeferred] = useState(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(DISMISS_KEY) === "1");
    } catch {
      // Ignore storage access errors (e.g. private mode).
    }
  }, []);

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

  const install = async () => {
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  const dismiss = () => {
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage access errors (e.g. private mode).
    }
    setDismissed(true);
    setDeferred(null);
  };

  if (!deferred || dismissed) return null;

  return (
    <div
      role="dialog"
      aria-label={t.installApp}
      aria-live="polite"
      className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
    >
      <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-xl bg-slate-800 px-4 py-3 text-slate-100 shadow-lg dark:bg-slate-700">
        <span className="text-sm font-medium">{t.installApp}</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={install}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white transition active:scale-95 hover:bg-indigo-500"
          >
            {t.installApp}
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t.notNow}
            className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-300 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {t.notNow}
          </button>
        </div>
      </div>
    </div>
  );
}
