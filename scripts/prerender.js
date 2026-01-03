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
import { allRoutes } from './generate-sitemap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');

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

      // Render the route (support both sync + async render functions)
      const rendered = await Promise.resolve(render(route));
      const { html: appHtml, helmet } = rendered;

      // Build the complete HTML
      let finalHtml = template;

      // Replace the static fallback content in #root with the prerendered app
      // (Don't rely on where the <script> tag is located.)
      finalHtml = finalHtml.replace(
        /<div\s+id="root">[\s\S]*?<\/div>/i,
        `<div id="root">${appHtml}</div>`
      );

      // Inject helmet head tags if available (title, meta, canonical, JSON-LD, etc.)
      finalHtml = applyHelmet(finalHtml, helmet);

      // Validate that we actually replaced the fallback.
      // If the fallback remains, this page will look like the homepage in "View Source".
      if (finalHtml.includes('Static fallback for crawlers')) {
        throw new Error('Prerender output still contains the static fallback (root replacement failed)');
      }

      // Determine output file path (cleanUrls compatibility)
      // Examples:
      //  - /about -> dist/about.html
      //  - /articles/slug -> dist/articles/slug.html
      let fileName;
      if (route === '/') {
        fileName = 'index.html';
      } else {
        const normalized = route.replace(/^\/+/, ''); // IMPORTANT: keep it relative so it lands in dist/
        fileName = `${normalized}.html`;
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
  console.log(`\n📝 Verify with: cat dist/about.html | head -100`);
}

prerender().catch((error) => {
  console.error('\n❌ Fatal error during prerender:', error);
  process.exit(1);
});
