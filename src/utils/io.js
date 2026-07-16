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

let idCounter = 0;
function makeId() {
  idCounter += 1;
  return `card-${Date.now()}-${idCounter}`;
}

export function normalizeDeck(data) {
  return data.map((card) => ({
    id: typeof card.id === "string" ? card.id : makeId(),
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
  URL.revokeObjectURL(url);
}

export function importDeckFromFile(file) {
  return new Promise((resolve, reject) => {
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
