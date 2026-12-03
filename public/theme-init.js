/* Applique le thème et les réglages d'accessibilité choisis avant le premier
   rendu (script externe : la CSP refuse les scripts en ligne). Garder aligné
   avec src/lib/theme.ts et src/components/AccessibilityToggle.tsx. */
try {
  var root = document.documentElement;
  if (localStorage.getItem("kz-theme") === "dark") root.classList.add("dark");
  var a = JSON.parse(localStorage.getItem("kz-a11y") || "null");
  if (a) {
    root.style.fontSize = ["100%", "112.5%", "125%"][a.fontSize] || "100%";
    if (a.highContrast) root.classList.add("high-contrast");
    if (a.readableFont) root.classList.add("dyslexic-font");
    if (a.reduceMotion) root.classList.add("reduce-motion");
    if (a.underlineLinks) root.classList.add("underline-links");
  }
} catch (e) {}
