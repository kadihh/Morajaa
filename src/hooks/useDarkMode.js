import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage.js";

function systemDark() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
  );
}

const isThemeValue = (v) => v === "dark" || v === "light";

export function useDarkMode() {
  const [theme, setTheme] = useLocalStorage(
    "morajaa.theme",
    null,
    isThemeValue
  );

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === "dark" || (theme === null && systemDark());
    root.classList.toggle("dark", isDark);

    if (theme !== null) return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => root.classList.toggle("dark", mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => {
      const effective = prev === "dark" || (prev === null && systemDark());
      return effective ? "light" : "dark";
    });

  const effective =
    theme === "dark" || (theme === null && systemDark()) ? "dark" : "light";

  return [effective, toggleTheme];
}
