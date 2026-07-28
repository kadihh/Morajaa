export const STORAGE_KEY = "morajaa.deck";

export function isValidDeck(data) {
  if (!Array.isArray(data)) return false;
  return data.every(
    (card) =>
      card &&
      typeof card === "object" &&
      typeof card.front === "string" &&
      typeof card.back === "string"
  );
}

// Fallback for environments where crypto.randomUUID() is unavailable
// (older browsers, non-secure contexts)
export function generateId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function normalizeDeck(data) {
  return data.map((card) => ({
    id: typeof card.id === "string" ? card.id : generateId(),
    front: card.front,
    back: card.back,
  }));
}

export function exportDeck(deck, filename = "morajaa-deck.json") {
  const blob = new Blob([JSON.stringify(deck, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Delay revocation to avoid race condition where browser hasn't
  // started the download before the URL is invalidated
  setTimeout(() => URL.revokeObjectURL(url), 100);
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function importDeckFromFile(file) {
  return new Promise((resolve, reject) => {
    if (file.size > MAX_FILE_SIZE) {
      reject(new Error("File is too large (max 5 MB)."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!isValidDeck(parsed)) {
          reject(
            new Error(
              "Invalid deck: expected an array of objects with string 'front' and 'back'."
            )
          );
          return;
        }
        resolve(normalizeDeck(parsed));
      } catch {
        reject(new Error("Invalid JSON file."));
      }
    };
    reader.readAsText(file);
  });
}
