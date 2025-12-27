import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import vitePrerender from "vite-plugin-prerender";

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
    // Only prerender in production build
    mode === "production" &&
      vitePrerender({
        staticDir: path.join(__dirname, "dist"),
        routes: prerenderRoutes,
        renderer: new vitePrerender.PuppeteerRenderer({
          // Wait for React to render
          renderAfterTime: 2000,
          headless: true,
        }),
        postProcess(renderedRoute) {
          // Ensure the route is preserved
          renderedRoute.route = renderedRoute.originalRoute;
          return renderedRoute;
        },
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
