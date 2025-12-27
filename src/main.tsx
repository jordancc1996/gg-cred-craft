import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Hide static SEO content when React hydrates
const staticContent = document.getElementById("static-content");
if (staticContent) {
  staticContent.classList.add("hydrated");
}

createRoot(document.getElementById("root")!).render(<App />);
