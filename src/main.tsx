import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";
import "./styles/home.css";
import "./styles/site.css";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Pages prérendues : on hydrate le HTML existant ; en développement, rendu simple.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
