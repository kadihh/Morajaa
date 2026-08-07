import { useState, useEffect, useCallback, useRef } from "react";
import { isValidDeck } from "../utils/io.js";

export function useLocalStorage(key, initialValue, validator = isValidDeck) {
  const [storageError, setStorageError] = useState(false);

  const valueRef = useRef(initialValue);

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
  valueRef.current = value;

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

  // Keep multiple open tabs in sync: when another tab writes to this key,
  // adopt its value so stale tabs can't silently overwrite newer data.
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        const parsed = JSON.parse(e.newValue);
        if (validator && !validator(parsed)) {
          // Another tab cleared this key: rewrite our in-memory value so
          // memory and storage can't diverge. Corrupt non-null writes are
          // left untouched (preserved until the user acts, matching the
          // behavior of the persistence effect above).
          if (parsed === null && valueRef.current !== null) {
            localStorage.setItem(key, JSON.stringify(valueRef.current));
          }
          return;
        }
        setInvalidStored(false);
        setValue(parsed);
      } catch {
        // Ignore malformed writes from other tabs.
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [key, validator]);

  return [value, setValueSafe, storageError, invalidStored];
}
