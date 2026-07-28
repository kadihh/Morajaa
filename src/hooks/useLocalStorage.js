import { useState, useEffect } from "react";
import { isValidDeck } from "../utils/io.js";

export function useLocalStorage(key, initialValue, validator = isValidDeck) {
  const [storageError, setStorageError] = useState(false);

  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored === null) return initialValue;
      const parsed = JSON.parse(stored);
      if (validator && !validator(parsed)) return initialValue;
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
      setStorageError(true);
    }
  }, [key, value]);

  return [value, setValue, storageError];
}
