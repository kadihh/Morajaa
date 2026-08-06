const LINK_CLASS =
  "transition hover:text-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-400 rounded dark:hover:text-indigo-400";

export default function Footer({ t }) {
  return (
    <footer className="border-t border-slate-200 bg-white py-6 dark:border-slate-700 dark:bg-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} Morajaa · {t.footerRights}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${t.contactEmail}`}
            className={LINK_CLASS}
            rel="noopener noreferrer"
          >
            {t.contactEmail}
          </a>
          <a
            href="https://github.com/zine-codes"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {t.otherProjects}
          </a>
          <a
            href="https://github.com/zine-codes/daftari"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {t.linkDaftari}
          </a>
          <a
            href="https://github.com/zine-codes/murih"
            target="_blank"
            rel="noopener noreferrer"
            className={LINK_CLASS}
          >
            {t.linkMurih}
          </a>
        </div>
      </div>
    </footer>
  );
}
