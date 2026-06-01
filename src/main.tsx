import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Ignore missing type declarations for CSS imports in this TS file
// @ts-ignore: TS can't find module declarations for CSS files
import "./components/data/app.css";
import App from "./components/data/app";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
