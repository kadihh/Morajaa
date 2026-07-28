import { useState, useEffect } from "react";
import { isValidDeck } from "../utils/io.js";

export function useLocalStorage(key, initialValue) {
  const [storageError, setStorageError] = useState(false);

  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored === null) return initialValue;
      const parsed = JSON.parse(stored);
      // Validate schema — fall back to initialValue if corrupted
      if (!isValidDeck(parsed)) return initialValue;
      return parsed;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setStorageError(false);
    } catch {
      // Signal persistence failure to the UI
      setStorageError(true);
    }
  }, [key, value]);

  return [value, setValue, storageError];
}
