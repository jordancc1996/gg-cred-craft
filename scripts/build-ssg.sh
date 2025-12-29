#!/bin/bash
# Build script for static site generation
# This script:
# 1. Builds the client-side app
# 2. Builds the SSR server bundle
# 3. Runs the prerender script to generate static HTML

set -e

echo "🏗️  Building client app..."
npx vite build

echo "🖥️  Building SSR server bundle..."
SSR=true npx vite build

echo "📄 Generating static HTML for all routes..."
node scripts/prerender.js

echo "✅ SSG build complete!"
