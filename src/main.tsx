import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Remove static fallback content (used for crawlers before JS loads)
const fallback = document.getElementById("fallback-content");
if (fallback) {
  fallback.remove();
}

createRoot(document.getElementById("root")!).render(<App />);
