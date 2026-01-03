/**
 * Prerender script for static HTML generation
 * 
 * This script generates static HTML files for all routes at build time.
 * It runs AFTER both client and SSR builds complete.
 * 
 * Usage: node scripts/prerender.js
 * Run after: npm run build && SSR=true npm run build
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { applyHelmet } from './prerender/apply-helmet.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

// All 47 routes to prerender (matching sitemap.xml exactly)
const allRoutes = [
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

async function prerender() {
  console.log('🚀 Starting prerender process...\n');
  
  // Import the SSR render function from the server build
  const serverPath = path.join(distDir, 'server', 'entry-server.js');
  
  if (!fs.existsSync(serverPath)) {
    console.error(`❌ Server bundle not found at: ${serverPath}`);
    console.error('   Make sure to run: SSR=true npm run build');
    process.exit(1);
  }
  
  const { render } = await import(serverPath);
  
  // Read the client HTML template
  const templatePath = path.join(distDir, 'index.html');
  
  if (!fs.existsSync(templatePath)) {
    console.error(`❌ Client template not found at: ${templatePath}`);
    console.error('   Make sure to run: npm run build');
    process.exit(1);
  }
  
  const template = fs.readFileSync(templatePath, 'utf-8');
  
  console.log(`📋 Prerendering ${allRoutes.length} routes:\n`);
  
  let successCount = 0;
  let errorCount = 0;
  const errors = [];
  
  for (const route of allRoutes) {
    try {
      process.stdout.write(`  ${route}... `);
      
      // Render the route
      const { html: appHtml, helmet } = render(route);
      
      // Build the complete HTML
      let finalHtml = template;
      
      // Replace the static fallback content in #root with the prerendered app
      // The regex matches: <div id="root">...anything...</div> followed by whitespace and <script
      finalHtml = finalHtml.replace(
        /(<div id="root">)[\s\S]*?(<\/div>\s*<script)/,
        `$1${appHtml}$2`
      );
      
      // Inject helmet head tags if available (title, meta, canonical, JSON-LD, etc.)
      finalHtml = applyHelmet(finalHtml, helmet);
      
      // Determine output file path
      // For cleanUrls compatibility, output /about.html instead of /about/index.html
      // But keep /articles/slug/index.html for nested routes
      let fileName;
      if (route === '/') {
        fileName = 'index.html';
      } else {
        // Count path segments - if more than 1, use directory structure
        const segments = route.split('/').filter(Boolean);
        if (segments.length > 1) {
          // Nested route like /articles/my-article -> /articles/my-article.html
          fileName = `${route}.html`;
        } else {
          // Top-level route like /about -> /about.html
          fileName = `${route}.html`;
        }
      }
      const filePath = path.join(distDir, fileName);
      
      // Create directory if needed
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      // Write the prerendered HTML file
      fs.writeFileSync(filePath, finalHtml);
      console.log('✓');
      successCount++;
      
    } catch (error) {
      console.log('✗');
      errors.push({ route, error: error.message });
      errorCount++;
    }
  }
  
  // Summary
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`📊 Prerender Summary`);
  console.log(`${'─'.repeat(50)}`);
  console.log(`   ✓ Success: ${successCount} pages`);
  
  if (errorCount > 0) {
    console.log(`   ✗ Errors:  ${errorCount} pages`);
    console.log(`\n❌ Failed routes:`);
    errors.forEach(({ route, error }) => {
      console.log(`   ${route}: ${error}`);
    });
    process.exit(1);
  }
  
  console.log(`\n📁 Output directory: ${distDir}`);
  console.log(`\n✅ All ${successCount} pages prerendered successfully!`);
  console.log(`\n📝 Verify with: cat dist/about/index.html | head -100`);
}

prerender().catch((error) => {
  console.error('\n❌ Fatal error during prerender:', error);
  process.exit(1);
});
