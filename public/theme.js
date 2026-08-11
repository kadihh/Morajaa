(function () {
  "use strict";
  try {
    var theme = null;
    try {
      theme =
        localStorage.getItem("lamha.theme") ??
        localStorage.getItem("morajaa.theme");
    } catch {
      // Ignore storage access errors (e.g. private mode).
    }
    var prefersDark = false;
    try {
      prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      // Ignore if matchMedia is unavailable.
    }
    if (theme === "dark" || (!theme && prefersDark)) {
      document.documentElement.classList.add("dark");
    }
  } catch {
    // Never block rendering on theme application.
  }
})();
