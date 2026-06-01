import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// TypeScript may not recognize CSS module imports in some setups; ignore the type-check for this side-effect import.
// @ts-ignore
import "../../../../../index.css";
// Adjusted import path to correctly resolve the App module from this deep directory
import App from "../../../app";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);