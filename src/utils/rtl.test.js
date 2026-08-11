import { describe, expect, it } from "vitest";
import { directionFor, isArabic } from "./rtl.js";

describe("isArabic", () => {
  it("detects Arabic text across Unicode ranges", () => {
    expect(isArabic("مرحباً")).toBe(true);
    expect(isArabic("كلمة")).toBe(true);
    expect(isArabic("Hello مرحبا")).toBe(true);
  });

  it("returns false for non-Arabic text", () => {
    expect(isArabic("hello")).toBe(false);
    expect(isArabic("")).toBe(false);
    expect(isArabic("123")).toBe(false);
  });

  it("handles non-string input", () => {
    expect(isArabic(null)).toBe(false);
    expect(isArabic(undefined)).toBe(false);
    expect(isArabic(42)).toBe(false);
  });
});

describe("directionFor", () => {
  it("returns rtl for Arabic and ltr otherwise", () => {
    expect(directionFor("كلمة")).toBe("rtl");
    expect(directionFor("hello")).toBe("ltr");
    expect(directionFor("")).toBe("ltr");
  });
});
