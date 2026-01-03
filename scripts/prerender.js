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
