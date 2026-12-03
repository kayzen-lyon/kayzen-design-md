import { useEffect, useState } from "react";

type Theme = "light" | "dark";
const KEY = "kz-theme";

/**
 * Thème clair par défaut, comme kayzen-lyon.com. La classe `dark` est posée
 * avant le premier rendu par /theme-init.js ; l'état React la lit après
 * l'hydratation (le HTML prérendu ne connaît pas le choix du visiteur).
 * Rien n'est écrit sur l'appareil tant que le visiteur n'a pas changé de thème.
 */
export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);
  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* stockage indisponible : le thème vaut pour la session */
    }
    setTheme(next);
  };
  return { theme, toggle };
};
