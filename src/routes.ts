/**
 * Complete list of all routes in the application for prerendering.
 * This is used by the build-time prerender script to generate static HTML.
 */

// Static routes (no dynamic segments)
export const staticRoutes = [
  "/",
  "/about",
  "/appraisals",
  "/articles",
  "/market-insights",
  "/trends-analysis",
  "/blogs",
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
  "/contact",
  "/request",
  "/privacy",
];

// Article slugs (for /articles/:slug routes)
export const articleSlugs = [
  "understanding-property-valuations-in-pennsylvania",
  "when-do-you-need-a-home-appraisal",
  "the-appraisal-process-what-to-expect",
  "common-appraisal-myths-debunked",
  "preparing-your-home-for-an-appraisal",
  "how-location-impacts-property-value",
  "getting-heloc-with-bad-credit",
  "everything-you-need-to-know-about-property-taxes",
];

// FAQ slugs (for /faq/:slug routes)
export const faqSlugs = [
  "how-long-does-residential-appraisal-take",
  "what-areas-do-you-serve",
  "what-types-of-properties-do-you-appraise",
  "how-much-does-appraisal-cost",
  "what-information-needed-for-appraisal",
  "can-you-help-with-property-tax-appeals",
  "do-you-provide-estate-settlement-appraisals",
  "difference-between-appraisal-and-inspection",
  "can-i-be-present-during-appraisal",
  "do-you-offer-renovation-financing-referrals",
];

// Investment blog IDs (for /blog/:id routes)
export const blogIds = ["2", "3", "4", "5", "6"];

// Generate all routes for prerendering
export function getAllRoutes(): string[] {
  const routes: string[] = [...staticRoutes];
  
  // Add article routes
  articleSlugs.forEach((slug) => {
    routes.push(`/articles/${slug}`);
  });
  
  // Add FAQ routes
  faqSlugs.forEach((slug) => {
    routes.push(`/faq/${slug}`);
  });
  
  // Add blog routes
  blogIds.forEach((id) => {
    routes.push(`/blog/${id}`);
  });
  
  return routes;
}

// Export the complete list
export const allRoutes = getAllRoutes();
