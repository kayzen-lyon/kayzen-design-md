/* Applique le thème choisi avant le premier rendu (script externe : la CSP refuse les scripts en ligne). */
try {
  if (localStorage.getItem("kz-theme") === "dark") document.documentElement.classList.add("dark");
} catch (e) {}
