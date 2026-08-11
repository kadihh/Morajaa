import { beforeEach, describe, expect, it } from "vitest";
import { migrateLegacyKeys } from "./migrate.js";

beforeEach(() => localStorage.clear());

describe("migrateLegacyKeys", () => {
  it("copies legacy keys to new keys and removes the originals", () => {
    const deck = JSON.stringify([{ id: "1", front: "a", back: "b" }]);
    localStorage.setItem("morajaa.deck", deck);
    localStorage.setItem("morajaa.theme", "dark");
    localStorage.setItem("morajaa.installDismissed", "1");

    migrateLegacyKeys();

    expect(localStorage.getItem("lamha.deck")).toBe(deck);
    expect(localStorage.getItem("lamha.theme")).toBe("dark");
    expect(localStorage.getItem("lamha.installDismissed")).toBe("1");
    expect(localStorage.getItem("morajaa.deck")).toBeNull();
    expect(localStorage.getItem("morajaa.theme")).toBeNull();
    expect(localStorage.getItem("morajaa.installDismissed")).toBeNull();
  });

  it("does not overwrite existing new keys", () => {
    localStorage.setItem("morajaa.theme", "dark");
    localStorage.setItem("lamha.theme", "light");

    migrateLegacyKeys();

    expect(localStorage.getItem("lamha.theme")).toBe("light");
    expect(localStorage.getItem("morajaa.theme")).toBe("dark");
  });

  it("is a no-op when nothing needs migrating", () => {
    localStorage.setItem("lamha.theme", "dark");
    migrateLegacyKeys();
    expect(localStorage.getItem("lamha.theme")).toBe("dark");
    expect(localStorage.getItem("morajaa.theme")).toBeNull();
  });
});
