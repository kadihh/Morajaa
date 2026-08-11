// One-time migration from the old `morajaa.*` keys to the `lamha.*` keys.
// Runs before the app renders so users upgrading from the previous brand
// keep their deck, theme, and install-prompt dismissal. Idempotent: after
// the first successful run the legacy keys are gone and this is a no-op.

const LEGACY_TO_NEW = {
  "morajaa.deck": "lamha.deck",
  "morajaa.theme": "lamha.theme",
  "morajaa.installDismissed": "lamha.installDismissed",
};

export function migrateLegacyKeys() {
  for (const [legacyKey, newKey] of Object.entries(LEGACY_TO_NEW)) {
    try {
      if (localStorage.getItem(newKey) !== null) continue;
      const value = localStorage.getItem(legacyKey);
      if (value === null) continue;
      localStorage.setItem(newKey, value);
      localStorage.removeItem(legacyKey);
    } catch {
      // Ignore storage errors (private mode, quota). The new key stays
      // empty and the app falls back to its defaults.
    }
  }
}
