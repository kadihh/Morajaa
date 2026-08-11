import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useDarkMode } from "./useDarkMode.js";

function setSystemDark(dark) {
  window.matchMedia = vi.fn().mockReturnValue({
    matches: dark,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  setSystemDark(false);
});

describe("useDarkMode", () => {
  it("follows the system preference when no theme is stored", () => {
    setSystemDark(true);
    const { result } = renderHook(() => useDarkMode());
    expect(result.current[0]).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("defaults to light when the system prefers light", () => {
    const { result } = renderHook(() => useDarkMode());
    expect(result.current[0]).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("toggles between explicit themes and persists them", () => {
    const { result } = renderHook(() => useDarkMode());
    act(() => result.current[1]());
    expect(result.current[0]).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(JSON.parse(localStorage.getItem("lamha.theme"))).toBe("dark");

    act(() => result.current[1]());
    expect(result.current[0]).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(JSON.parse(localStorage.getItem("lamha.theme"))).toBe("light");
  });

  it("honors a stored explicit light theme", () => {
    localStorage.setItem("lamha.theme", "light");
    document.documentElement.classList.add("dark");
    const { result } = renderHook(() => useDarkMode());
    expect(result.current[0]).toBe("light");
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
