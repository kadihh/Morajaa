import { describe, expect, it, vi } from "vitest";
import {
  exportDeck,
  generateId,
  importDeckFromFile,
  isValidDeck,
  normalizeDeck,
} from "./io.js";

describe("isValidDeck", () => {
  it("accepts an array of cards with string front/back", () => {
    expect(isValidDeck([{ front: "a", back: "b" }])).toBe(true);
    expect(isValidDeck([])).toBe(true);
  });

  it("rejects non-arrays and malformed cards", () => {
    expect(isValidDeck(null)).toBe(false);
    expect(isValidDeck("nope")).toBe(false);
    expect(isValidDeck({ front: "a", back: "b" })).toBe(false);
    expect(isValidDeck([{ front: "a" }])).toBe(false);
    expect(isValidDeck([{ back: "b" }])).toBe(false);
    expect(isValidDeck([{ front: 1, back: "b" }])).toBe(false);
    expect(isValidDeck([null])).toBe(false);
    expect(isValidDeck([{ front: "a", back: "b" }, {}])).toBe(false);
  });
});

describe("generateId", () => {
  it("returns a string id", () => {
    expect(typeof generateId()).toBe("string");
    expect(generateId().length).toBeGreaterThan(0);
  });

  it("falls back when crypto.randomUUID is unavailable", () => {
    vi.stubGlobal("crypto", {});
    try {
      expect(typeof generateId()).toBe("string");
      expect(generateId().length).toBeGreaterThan(0);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe("normalizeDeck", () => {
  it("always assigns fresh unique ids, ignoring imported ids", () => {
    const result = normalizeDeck([
      { id: "dup", front: "a", back: "b" },
      { id: "dup", front: "c", back: "d" },
    ]);
    expect(result).toHaveLength(2);
    expect(result[0].id).not.toBe("dup");
    expect(result[1].id).not.toBe("dup");
    expect(result[0].id).not.toBe(result[1].id);
    expect(result[0]).toEqual({ id: result[0].id, front: "a", back: "b" });
    expect(result[1]).toEqual({ id: result[1].id, front: "c", back: "d" });
  });

  it("preserves card content", () => {
    const [card] = normalizeDeck([{ front: "مرحبا", back: "hello" }]);
    expect(card.front).toBe("مرحبا");
    expect(card.back).toBe("hello");
  });
});

function makeFile(content, name = "deck.json", type = "application/json") {
  return new File([content], name, { type });
}

describe("importDeckFromFile", () => {
  it("resolves a valid deck with fresh ids", async () => {
    const deck = await importDeckFromFile(
      makeFile(JSON.stringify([{ front: "a", back: "b" }]))
    );
    expect(deck).toHaveLength(1);
    expect(deck[0].front).toBe("a");
    expect(typeof deck[0].id).toBe("string");
  });

  it("rejects invalid JSON", async () => {
    await expect(importDeckFromFile(makeFile("{oops"))).rejects.toThrow(
      "errInvalidJson"
    );
  });

  it("rejects a valid JSON value that is not a deck", async () => {
    await expect(
      importDeckFromFile(makeFile(JSON.stringify({ front: "a" })))
    ).rejects.toThrow("errInvalidDeck");
  });

  it("rejects files over the size limit", async () => {
    const big = new Blob([new Uint8Array(5 * 1024 * 1024 + 1)]);
    await expect(importDeckFromFile(big)).rejects.toThrow("errTooLarge");
  });

  it("rejects when the file cannot be read", async () => {
    const realFileReader = globalThis.FileReader;
    vi.stubGlobal(
      "FileReader",
      class {
        onerror = null;
        readAsText() {
          queueMicrotask(() => this.onerror?.(new Error("boom")));
        }
      }
    );
    try {
      await expect(importDeckFromFile(makeFile("abc"))).rejects.toThrow(
        "errRead"
      );
    } finally {
      vi.unstubAllGlobals();
      if (realFileReader) globalThis.FileReader = realFileReader;
    }
  });
});

describe("exportDeck", () => {
  it("triggers a download of the deck as JSON", async () => {
    const createURL = vi.fn(() => "blob:mock");
    const revokeURL = vi.fn();
    vi.stubGlobal("URL", {
      ...URL,
      createObjectURL: createURL,
      revokeObjectURL: revokeURL,
    });
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {});

    vi.useFakeTimers();
    try {
      exportDeck([{ id: "1", front: "a", back: "b" }]);
      expect(createURL).toHaveBeenCalledTimes(1);
      expect(click).toHaveBeenCalledTimes(1);
      vi.advanceTimersByTime(101);
      expect(revokeURL).toHaveBeenCalledWith("blob:mock");
    } finally {
      vi.useRealTimers();
      vi.unstubAllGlobals();
      click.mockRestore();
    }
  });
});
