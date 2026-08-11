import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useLocalStorage } from "./useLocalStorage.js";

beforeEach(() => localStorage.clear());

const CARD = { id: "1", front: "a", back: "b" };
const deck = (cards) => JSON.stringify(cards);

describe("useLocalStorage", () => {
  it("initializes from stored data", () => {
    localStorage.setItem("k", deck([CARD]));
    const { result } = renderHook(() => useLocalStorage("k", []));
    expect(result.current[0]).toEqual([CARD]);
    expect(result.current[3]).toBe(false);
  });

  it("uses the initial value when nothing is stored", () => {
    const { result } = renderHook(() => useLocalStorage("k", [CARD]));
    expect(result.current[0]).toEqual([CARD]);
    expect(result.current[3]).toBe(false);
  });

  it("falls back to initial and flags corruption on invalid stored data", () => {
    localStorage.setItem("k", JSON.stringify({ not: "a deck" }));
    const { result } = renderHook(() => useLocalStorage("k", []));
    expect(result.current[0]).toEqual([]);
    expect(result.current[3]).toBe(true);
  });

  it("persists updates to localStorage", () => {
    const { result } = renderHook(() => useLocalStorage("k", []));
    act(() => result.current[1]([CARD]));
    expect(JSON.parse(localStorage.getItem("k"))).toEqual([CARD]);
    expect(result.current[2]).toBe(false);
  });

  it("supports functional updates", () => {
    localStorage.setItem("k", deck([CARD]));
    const { result } = renderHook(() => useLocalStorage("k", []));
    act(() =>
      result.current[1]((current) => [
        ...current,
        { id: "2", front: "c", back: "d" },
      ])
    );
    expect(result.current[0]).toHaveLength(2);
  });

  it("does not persist null values", () => {
    const validator = (v) => v === null || v === "a" || v === "b";
    const { result } = renderHook(() => useLocalStorage("k", null, validator));
    act(() => result.current[1]("a"));
    expect(localStorage.getItem("k")).toBe(JSON.stringify("a"));
    act(() => result.current[1](null));
    expect(result.current[0]).toBeNull();
    expect(localStorage.getItem("k")).toBe(JSON.stringify("a"));
  });

  it("sets storageError when writes fail", () => {
    const spy = vi
      .spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("quota");
      });
    try {
      const { result } = renderHook(() => useLocalStorage("k", []));
      expect(result.current[2]).toBe(true);
    } finally {
      spy.mockRestore();
    }
  });

  it("adopts values written by other tabs", () => {
    const { result } = renderHook(() => useLocalStorage("k", []));
    const event = new Event("storage");
    event.key = "k";
    event.newValue = deck([CARD]);
    act(() => window.dispatchEvent(event));
    expect(result.current[0]).toEqual([CARD]);
  });

  it("ignores corrupt writes from other tabs", () => {
    const { result } = renderHook(() => useLocalStorage("k", [CARD]));
    const event = new Event("storage");
    event.key = "k";
    event.newValue = "not-json";
    act(() => window.dispatchEvent(event));
    expect(result.current[0]).toEqual([CARD]);
  });
});
