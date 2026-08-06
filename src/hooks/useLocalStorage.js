import { useState, useEffect, useCallback } from "react";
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

  const [invalidStored, setInvalidStored] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored === null) return false;
      const parsed = JSON.parse(stored);
      return Boolean(validator && !validator(parsed));
    } catch {
      return false;
    }
  });

  // Skip persisting `null` (means "no explicit value", e.g. theme that
  // should follow the system preference) and never silently overwrite
  // corrupt stored data — keep it until the user acts.
  useEffect(() => {
    if (value === null || invalidStored) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }, [key, value, invalidStored]);

  const setValueSafe = useCallback((next) => {
    setInvalidStored(false);
    setValue(next);
  }, []);

  return [value, setValueSafe, storageError, invalidStored];
}
