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
  "/articles/understanding-property-valuations-in-pennsylvania",
  "/articles/when-do-you-need-a-home-appraisal",
  "/articles/the-appraisal-process-what-to-expect",
  "/articles/common-appraisal-myths-debunked",
  "/articles/preparing-your-home-for-an-appraisal",
  "/articles/how-location-impacts-property-value",
  "/articles/getting-heloc-with-bad-credit",
  "/articles/everything-you-need-to-know-about-property-taxes",
  "/market-insights",
  "/trends-analysis",
  "/blogs",
  "/blog/2",
  "/blog/3",
  "/blog/4",
  "/blog/5",
  "/blog/6",
  "/education",
  "/education/real-estate-terminology",
  "/education/understanding-real-estate",
  "/education/defining-good-real-estate",
  "/education/modeling",
  "/education/analyze-deal",
  "/education/how-properties-sold",
  "/education/learning-principles",
  "/education/cap-rate",
  "/education/replacement-cost",
  "/education/property-taxes",
  "/education/risk-management-101",
  "/education/risk-management-example",
  "/education/choose-market-part-1",
  "/education/choose-market-part-2",
  "/education/site-visit",
  "/tax-appeals",
  "/faq",
  "/faq/how-long-does-residential-appraisal-take",
  "/faq/what-areas-do-you-serve",
  "/faq/what-types-of-properties-do-you-appraise",
  "/faq/how-much-does-appraisal-cost",
  "/faq/what-information-needed-for-appraisal",
  "/faq/can-you-help-with-property-tax-appeals",
  "/faq/do-you-provide-estate-settlement-appraisals",
  "/faq/difference-between-appraisal-and-inspection",
  "/faq/can-i-be-present-during-appraisal",
  "/faq/do-you-offer-renovation-financing-referrals",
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
