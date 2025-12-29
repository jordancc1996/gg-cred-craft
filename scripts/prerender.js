/**
 * Prerender script for static HTML generation
 * 
 * This script generates static HTML files for all routes at build time.
 * It runs AFTER the client build completes and uses ts-node to directly
 * import and render React components to static HTML.
 * 
 * Usage: node --loader ts-node/esm scripts/prerender.ts
 * Or via Vite: SSR=true npx vite build && node scripts/prerender.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { renderToString } from 'react-dom/server';
import React from 'react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

// All routes to prerender
const allRoutes = [
  // Static pages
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
  // Article pages
  "/articles/understanding-property-valuations-in-pennsylvania",
  "/articles/when-do-you-need-a-home-appraisal",
  "/articles/the-appraisal-process-what-to-expect",
  "/articles/common-appraisal-myths-debunked",
  "/articles/preparing-your-home-for-an-appraisal",
  "/articles/how-location-impacts-property-value",
  "/articles/getting-heloc-with-bad-credit",
  "/articles/everything-you-need-to-know-about-property-taxes",
  // FAQ pages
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
  // Blog pages (investment blog)
  "/blog/2",
  "/blog/3",
  "/blog/4",
  "/blog/5",
  "/blog/6",
];

async function prerender() {
  console.log('🚀 Starting prerender process...\n');
  
  // Import the SSR render function from the server build
  const serverPath = path.join(distDir, 'server', 'entry-server.js');
  
  if (!fs.existsSync(serverPath)) {
    console.error(`❌ Server bundle not found at: ${serverPath}`);
    console.error('   Make sure to run: SSR=true npx vite build');
    process.exit(1);
  }
  
  const { render } = await import(serverPath);
  
  // Read the client HTML template
  const templatePath = path.join(distDir, 'index.html');
  
  if (!fs.existsSync(templatePath)) {
    console.error(`❌ Client template not found at: ${templatePath}`);
    console.error('   Make sure to run: npx vite build');
    process.exit(1);
  }
  
  const template = fs.readFileSync(templatePath, 'utf-8');
  
  console.log(`📋 Found ${allRoutes.length} routes to prerender:\n`);
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const route of allRoutes) {
    try {
      process.stdout.write(`  Rendering: ${route}... `);
      
      // Render the route
      const { html: appHtml, helmet } = render(route);
      
      // Build the complete HTML
      let finalHtml = template;
      
      // Replace the placeholder content in #root with the rendered app
      // Match the div#root and its contents, being careful with the structure
      finalHtml = finalHtml.replace(
        /(<div id="root">)[\s\S]*?(<\/div>\s*<script)/,
        `$1${appHtml}$2`
      );
      
      // Inject helmet head tags
      if (helmet) {
        // Replace title
        if (helmet.title) {
          const titleString = helmet.title.toString();
          if (titleString) {
            finalHtml = finalHtml.replace(/<title>.*?<\/title>/, titleString);
          }
        }
        
        // Inject meta tags before </head>
        const metaTags = helmet.meta?.toString() || '';
        const linkTags = helmet.link?.toString() || '';
        
        if (metaTags || linkTags) {
          const headTags = [metaTags, linkTags].filter(Boolean).join('\n    ');
          finalHtml = finalHtml.replace('</head>', `    ${headTags}\n  </head>`);
        }
      }
      
      // Determine file path
      const fileName = route === '/' ? 'index.html' : `${route}/index.html`;
      const filePath = path.join(distDir, fileName);
      
      // Create directory if needed
      const dir = path.dirname(filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      
      // Write the file
      fs.writeFileSync(filePath, finalHtml);
      console.log(`✓`);
      successCount++;
      
    } catch (error) {
      console.log(`✗`);
      console.error(`    Error: ${error.message}`);
      errorCount++;
    }
  }
  
  console.log(`\n📊 Prerender complete!`);
  console.log(`   ✓ Success: ${successCount} pages`);
  if (errorCount > 0) {
    console.log(`   ✗ Errors: ${errorCount} pages`);
    process.exit(1);
  }
  console.log(`\n📁 Output: ${distDir}`);
  
  // List created files
  console.log('\n📄 Created files:');
  allRoutes.forEach(route => {
    const fileName = route === '/' ? 'index.html' : `${route}/index.html`;
    console.log(`   - ${fileName}`);
  });
}

prerender().catch((error) => {
  console.error('Fatal error during prerender:', error);
  process.exit(1);
});
