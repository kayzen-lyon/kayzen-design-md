import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "kz-theme";

/** Thème clair par défaut, comme kayzen-lyon.com ; le choix est gardé sur l'appareil. */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.classList.contains("dark") ? "dark" : "light"));
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);
  // Rien n'est écrit sur l'appareil tant que le visiteur n'a pas changé de thème lui-même.
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* stockage indisponible : le thème vaut pour la session */
    }
    setTheme(next);
  };
  return { theme, toggle };
};
