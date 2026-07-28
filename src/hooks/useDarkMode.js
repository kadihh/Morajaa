import { useEffect } from "react";
import { useLocalStorage } from "./useLocalStorage.js";

export function useDarkMode() {
  const [theme, setTheme] = useLocalStorage("morajaa.theme", "dark", null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return [theme, toggleTheme];
}
