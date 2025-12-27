import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import prerender from "@prerenderer/rollup-plugin";

// Routes to prerender at build time for SEO
const prerenderRoutes = [
  "/",
  "/about",
  "/appraisals",
  "/articles",
  "/market-insights",
  "/trends-analysis",
  "/blogs",
  "/education",
  "/tax-appeals",
  "/faq",
  "/contact",
  "/request",
  "/privacy",
];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    mode === "production" &&
      prerender({
        routes: prerenderRoutes,
        renderer: "@prerenderer/renderer-puppeteer",
        rendererOptions: {
          // App dispatches this event once the route is rendered
          renderAfterDocumentEvent: "prerender-ready",
          headless: true,
        },
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
