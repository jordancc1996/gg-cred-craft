/**
 * Auto-generate sitemap.xml from all routes
 * 
 * This script dynamically generates the sitemap from the single source of truth,
 * ensuring it stays in sync with the prerender routes.
 * 
 * Usage: node scripts/generate-sitemap.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

// Base URL for the website
const SITE_URL = 'https://www.ggappraisals.com';

// Current date for lastmod
const TODAY = new Date().toISOString().split('T')[0];

// Route configuration with priority and changefreq
const routeConfig = {
  // Main pages
  '/': { priority: '1.0', changefreq: 'weekly' },
  '/about': { priority: '0.8', changefreq: 'monthly' },
  '/appraisals': { priority: '0.9', changefreq: 'monthly' },
  '/articles': { priority: '0.8', changefreq: 'weekly' },
  '/market-insights': { priority: '0.8', changefreq: 'weekly' },
  '/trends-analysis': { priority: '0.8', changefreq: 'weekly' },
  '/blogs': { priority: '0.8', changefreq: 'weekly' },
  '/education': { priority: '0.9', changefreq: 'monthly' },
  '/tools': { priority: '0.8', changefreq: 'monthly' },
  '/tax-appeals': { priority: '0.8', changefreq: 'monthly' },
  '/faq': { priority: '0.7', changefreq: 'monthly' },
  '/contact': { priority: '0.8', changefreq: 'monthly' },
  '/request': { priority: '0.9', changefreq: 'monthly' },
  '/privacy': { priority: '0.3', changefreq: 'yearly' },
};

// Default config for content pages
const defaultConfig = {
  article: { priority: '0.7', changefreq: 'monthly' },
  faq: { priority: '0.6', changefreq: 'monthly' },
  education: { priority: '0.7', changefreq: 'monthly' },
  blog: { priority: '0.7', changefreq: 'monthly' },
};

// All routes - SINGLE SOURCE OF TRUTH
// This should match exactly what's in prerender.js
export const allRoutes = [
  // Main pages (14)
  "/",
  "/about",
  "/appraisals",
  "/articles",
  "/market-insights",
  "/trends-analysis",
  "/blogs",
  "/education",
  "/tools",
  "/tax-appeals",
  "/faq",
  "/contact",
  "/request",
  "/privacy",
  
  // Articles (8)
  "/articles/understanding-property-valuations-in-pennsylvania",
  "/articles/when-do-you-need-a-home-appraisal",
  "/articles/the-appraisal-process-what-to-expect",
  "/articles/common-appraisal-myths-debunked",
  "/articles/preparing-your-home-for-an-appraisal",
  "/articles/how-location-impacts-property-value",
  "/articles/getting-heloc-with-bad-credit",
  "/articles/everything-you-need-to-know-about-property-taxes",
  
  // Investment Blog posts (5) - linked from /blogs page
  "/blog/2",
  "/blog/3",
  "/blog/4",
  "/blog/5",
  "/blog/6",
  
  // FAQ pages (10)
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
  
  // Education pages (15)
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
];

function getRouteConfig(route) {
  // Check for explicit config
  if (routeConfig[route]) {
    return routeConfig[route];
  }
  
  // Determine type and use default
  if (route.startsWith('/articles/')) return defaultConfig.article;
  if (route.startsWith('/faq/')) return defaultConfig.faq;
  if (route.startsWith('/education/')) return defaultConfig.education;
  if (route.startsWith('/blog/')) return defaultConfig.blog;
  
  // Fallback
  return { priority: '0.5', changefreq: 'monthly' };
}

function generateSitemapXml() {
  const urls = allRoutes.map(route => {
    const config = getRouteConfig(route);
    const loc = route === '/' ? SITE_URL + '/' : `${SITE_URL}${route}`;
    
    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${config.changefreq}</changefreq>
    <priority>${config.priority}</priority>
  </url>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Auto-generated sitemap - ${allRoutes.length} total URLs -->
  <!-- Generated on: ${TODAY} -->
  
${urls.join('\n')}
</urlset>`;
}

function generateSitemap() {
  console.log('🗺️  Generating sitemap.xml...\n');
  
  const sitemap = generateSitemapXml();
  const outputPath = path.join(publicDir, 'sitemap.xml');
  
  fs.writeFileSync(outputPath, sitemap);
  
  console.log(`✅ Sitemap generated with ${allRoutes.length} URLs`);
  console.log(`📁 Output: ${outputPath}\n`);
  
  // Print summary
  const mainPages = allRoutes.filter(r => !r.includes('/', 1) || ['/', '/about', '/appraisals', '/articles', '/market-insights', '/trends-analysis', '/blogs', '/education', '/tools', '/tax-appeals', '/faq', '/contact', '/request', '/privacy'].includes(r)).length;
  const articlePages = allRoutes.filter(r => r.startsWith('/articles/')).length;
  const blogPages = allRoutes.filter(r => r.startsWith('/blog/')).length;
  const faqPages = allRoutes.filter(r => r.startsWith('/faq/') && r !== '/faq').length;
  const educationPages = allRoutes.filter(r => r.startsWith('/education/') && r !== '/education').length;
  
  console.log('📊 URL Breakdown:');
  console.log(`   Main pages:     14`);
  console.log(`   Articles:       ${articlePages}`);
  console.log(`   Blog posts:     ${blogPages}`);
  console.log(`   FAQ pages:      ${faqPages}`);
  console.log(`   Education:      ${educationPages}`);
  console.log(`   ─────────────────`);
  console.log(`   Total:          ${allRoutes.length}`);
}

// Run if called directly
generateSitemap();
