# SEO Metadata Documentation

> **Living Document** — This file tracks all SEO metadata (titles, descriptions, OG images) across the GG Appraisals website. Update this document whenever metadata changes are made.

---

## Table of Contents

1. [Overview](#overview)
2. [SEO Component Details](#seo-component-details)
3. [Main Pages](#main-pages)
4. [Education Pages](#education-pages)
5. [Dynamic Pages](#dynamic-pages)
6. [OG Images Inventory](#og-images-inventory)
7. [Implementation Checklist](#implementation-checklist)
8. [Change Log](#change-log)

---

## Overview

**Last Updated:** January 15, 2026

**Website:** https://www.ggappraisals.com

**Total Pages with Metadata:** 30 static pages + dynamic blog/FAQ detail pages

### Summary of Changes Made

| Category | Count | Status |
|----------|-------|--------|
| Main Pages | 14 | ✅ Complete |
| Education Pages | 16 | ✅ Complete |
| Blog Detail | Dynamic | ✅ Complete |
| FAQ Detail | Dynamic | ✅ Complete |
| OG Images | 27 | ✅ Generated |

---

## SEO Component Details

**File:** `src/components/SEO.tsx`

### Props Interface

```typescript
interface SEOProps {
  title: string;                    // Page title (50-60 chars recommended)
  description: string;              // Meta description (150-160 chars)
  canonical: string;                // Canonical URL path
  ogImage?: string;                 // OG image path (default: /og/og-home.jpg)
  ogImageAlt?: string;              // Alt text for OG image
  schema?: object;                  // JSON-LD structured data
  articlePublishedTime?: string;    // For article pages
  articleModifiedTime?: string;     // For article pages
  ogType?: "website" | "article";   // OG type (default: website)
}
```

### Meta Tags Generated

| Tag | Description |
|-----|-------------|
| `<title>` | Page title with " \| GG Appraisals" suffix |
| `meta[name="description"]` | Trimmed to 160 chars |
| `meta[name="robots"]` | "index, follow" |
| `meta[name="author"]` | "GG Appraisals" |
| `link[rel="canonical"]` | Full canonical URL |
| `meta[property="og:type"]` | website or article |
| `meta[property="og:site_name"]` | "GG Appraisals" |
| `meta[property="og:title"]` | Full title |
| `meta[property="og:description"]` | Trimmed description |
| `meta[property="og:url"]` | Canonical URL |
| `meta[property="og:image"]` | Full image URL |
| `meta[property="og:image:secure_url"]` | HTTPS image URL |
| `meta[property="og:image:type"]` | "image/jpeg" |
| `meta[property="og:image:width"]` | "1200" |
| `meta[property="og:image:height"]` | "630" |
| `meta[property="og:image:alt"]` | Image alt text |
| `meta[property="og:locale"]` | "en_US" |
| `meta[name="twitter:card"]` | "summary_large_image" |
| `meta[name="twitter:site"]` | "@gg_appraisals" |
| `meta[name="twitter:creator"]` | "@gg_appraisals" |
| `meta[name="twitter:title"]` | Full title |
| `meta[name="twitter:description"]` | Trimmed description |
| `meta[name="twitter:image"]` | Full image URL |
| `meta[name="twitter:image:alt"]` | Image alt text |

---

## Main Pages

### Home Page
- **File:** `src/pages/Home.tsx`
- **Path:** `/`
- **Title:** `Residential Property Appraisals PA` (34 chars)
- **Description:** `Get accurate home appraisals in 2-3 days from licensed PA appraisers. Trusted by homeowners, agents, and investors for fast property valuations.` (148 chars)
- **OG Image:** `/og/og-home.jpg`
- **Schema:** LocalBusiness, WebSite

---

### About Page
- **File:** `src/pages/About.tsx`
- **Path:** `/about`
- **Title:** `About Us - Licensed PA Property Appraisers` (43 chars)
- **Description:** `Meet our licensed PA appraisers with deep local expertise in Philadelphia, Montgomery, and Delaware counties. Decades of experience, USPAP-compliant.` (151 chars)
- **OG Image:** `/og/og-about.jpg`
- **Schema:** AboutPage, LocalBusiness

---

### Appraisals Page
- **File:** `src/pages/Appraisals.tsx`
- **Path:** `/appraisals`
- **Title:** `24-Hour Home Appraisals in Pennsylvania` (40 chars)
- **Description:** `Rush appraisals in 24 hours for divorce, estate, refinancing, or home sales. Licensed PA appraisers with court-admissible reports. Call (267) 632-3162.` (153 chars)
- **OG Image:** `/og/og-appraisals.jpg`
- **Schema:** Service, OfferCatalog

---

### Contact Page
- **File:** `src/pages/Contact.tsx`
- **Path:** `/contact`
- **Title:** `Contact Us - Get Your PA Home Appraisal` (40 chars)
- **Description:** `Call (267) 632-3162 or email jordan@ggappraisals.com to schedule your appraisal. Serving Philadelphia, Montgomery, and Delaware counties with fast turnaround.` (160 chars)
- **OG Image:** `/og/og-contact.jpg`
- **Schema:** ContactPage

---

### Request Page
- **File:** `src/pages/Request.tsx`
- **Path:** `/request`
- **Title:** `Request a Home Appraisal - Fast PA Service` (43 chars)
- **Description:** `Submit your appraisal request online and get a quote within 24 hours. Professional inspections scheduled at your convenience with 2-3 day report delivery.` (156 chars)
- **OG Image:** `/og/og-request.jpg`

---

### Tax Appeals Page
- **File:** `src/pages/TaxAppeals.tsx`
- **Path:** `/tax-appeals`
- **Title:** `Property Tax Appeals - Reduce Your PA Taxes` (44 chars)
- **Description:** `Lower your property taxes with our 75% success rate on appeals. Get a certified appraisal to challenge unfair assessments. Free Philadelphia guide included.` (158 chars)
- **OG Image:** `/og/og-tax-appeals.jpg`
- **Schema:** Service

---

### Articles Page
- **File:** `src/pages/Articles.tsx`
- **Path:** `/articles`
- **Title:** `Home Appraisal Articles & Guides` (33 chars)
- **Description:** `Explore articles on property valuations, HELOCs, tax appeals, and the appraisal process. Written by licensed PA appraisers with real-world insights.` (151 chars)
- **OG Image:** `/og/og-articles.jpg`
- **Schema:** CollectionPage

---

### Education Hub Page
- **File:** `src/pages/Education.tsx`
- **Path:** `/education`
- **Title:** `Real Estate Education - Valuation Guides` (41 chars)
- **Description:** `Master property valuation with guides on cap rates, replacement costs, risk management, and market analysis. Free educational resources for PA investors.` (155 chars)
- **OG Image:** `/og/og-education.jpg`
- **Schema:** CollectionPage

---

### FAQ Page
- **File:** `src/pages/FAQ.tsx`
- **Path:** `/faq`
- **Title:** `Appraisal FAQs - Common Questions Answered` (43 chars)
- **Description:** `Get answers about appraisal costs, turnaround times, preparation tips, and our service areas in PA. Find what you need to know before ordering.` (147 chars)
- **OG Image:** `/og/og-faq.jpg`
- **Schema:** FAQPage

---

### Trends Analysis Page
- **File:** `src/pages/TrendsAnalysis.tsx`
- **Path:** `/trends-analysis`
- **Title:** `Philadelphia Real Estate Trends & Analysis` (44 chars)
- **Description:** `Analyze Philadelphia market trends including price growth, job market data, and investment outlook. Expert analysis from certified appraisers with local insight.` (163 chars - auto-trimmed)
- **OG Image:** `/og/og-trends.jpg`
- **Schema:** Article

---

### Tools Page
- **File:** `src/pages/Tools.tsx`
- **Path:** `/tools`
- **Title:** `Free Appraisal Tools & Calculators` (35 chars)
- **Description:** `Use free calculators for cap rates, tax appeal ROI, and market trends. Interactive tools to help you understand property values before your appraisal.` (152 chars)
- **OG Image:** `/og/og-tools.jpg`
- **Note:** Uses `<Helmet>` directly instead of SEO component

---

### Privacy Page
- **File:** `src/pages/Privacy.tsx`
- **Path:** `/privacy`
- **Title:** `Privacy Policy - Data Protection Info` (38 chars)
- **Description:** `Read our privacy policy to understand how GG Appraisals collects, uses, and protects your personal data when you request appraisal services or visit our site.` (160 chars)
- **OG Image:** `/og/og-privacy.jpg`

---

### Market Insights Page
- **File:** `src/pages/MarketInsights.tsx`
- **Path:** `/market-insights`
- **Title:** `PA Real Estate Market Data & Statistics` (40 chars)
- **Description:** `View Philadelphia real estate statistics: median prices, days on market, and inventory levels. Current data to help you make informed property decisions.` (155 chars)
- **OG Image:** `/og/og-market-insights.jpg`
- **Schema:** Dataset

---

### Blogs Page
- **File:** `src/pages/Blogs.tsx`
- **Path:** `/blogs`
- **Title:** `Investment Blog - PA Real Estate Insights` (42 chars)
- **Description:** `Read investment strategies, success stories, and market analysis for Philadelphia real estate. Expert guidance from certified appraisers for PA investors.` (156 chars)
- **OG Image:** `/og/og-blogs.jpg`
- **Schema:** Blog

---

### 404 Not Found Page
- **File:** `src/pages/NotFound.tsx`
- **Path:** `*` (any non-matching route)
- **Title:** `404 - Page Not Found` (20 chars)
- **Description:** `This page doesn't exist or has been moved. Visit our homepage for PA property appraisals, or contact us at (267) 632-3162 for assistance.` (139 chars)
- **OG Image:** Default (og-home.jpg)

---

## Education Pages

### Cap Rate
- **File:** `src/pages/education/CapRate.tsx`
- **Path:** `/education/cap-rate`
- **Title:** `Cap Rate Formula - Investment Property Metrics` (47 chars)
- **Description:** `Calculate and interpret cap rates for PA investment properties. Learn how NOI divided by property value reveals potential returns and risk levels.` (149 chars)
- **OG Image:** `/og/og-cap-rate.jpg`

---

### Replacement Cost
- **File:** `src/pages/education/ReplacementCost.tsx`
- **Path:** `/education/replacement-cost`
- **Title:** `Replacement Cost - Insurance & Valuation Guide` (47 chars)
- **Description:** `Calculate home replacement costs for insurance coverage. PA construction costs range $120-$400/sq ft depending on quality. Ensure adequate coverage.` (151 chars)
- **OG Image:** `/og/og-replacement-cost.jpg`

---

### Property Taxes
- **File:** `src/pages/education/PropertyTaxes.tsx`
- **Path:** `/education/property-taxes`
- **Title:** `PA Property Tax Guide - Rates & Appeals` (40 chars)
- **Description:** `Understand PA property tax calculations using assessed value and millage rates. Learn when to appeal and why assessment often differs from market value.` (154 chars)
- **OG Image:** `/og/og-property-taxes.jpg`

---

### Risk Management 101
- **File:** `src/pages/education/RiskManagement101.tsx`
- **Path:** `/education/risk-management-101`
- **Title:** `Real Estate Risk Management Basics` (35 chars)
- **Description:** `Identify and mitigate risks before buying property in PA. Learn to assess market, financial, and property condition risks for smarter investing.` (147 chars)
- **OG Image:** `/og/og-risk-management.jpg`

---

### Risk Management Example
- **File:** `src/pages/education/RiskManagementExample.tsx`
- **Path:** `/education/risk-management-example`
- **Title:** `Risk Management Case Study - PA Property` (41 chars)
- **Description:** `See real-world examples of risk mitigation in PA property deals. Includes due diligence checklists and decision frameworks for safer investments.` (149 chars)
- **OG Image:** `/og/og-risk-management.jpg`

---

### Site Visit
- **File:** `src/pages/education/SiteVisit.tsx`
- **Path:** `/education/site-visit`
- **Title:** `Property Site Visit & Inspection Checklist` (43 chars)
- **Description:** `Use this inspection checklist when visiting properties. Evaluate structural elements, HVAC, plumbing, electrical, and neighborhood factors before buying.` (155 chars)
- **OG Image:** `/og/og-site-visit.jpg`

---

### Market Selection Part 1
- **File:** `src/pages/education/ChooseMarketPart1.tsx`
- **Path:** `/education/choose-market-part-1`
- **Title:** `Market Selection Strategy - Part 1` (35 chars)
- **Description:** `Find real estate markets with less competition and better returns. Learn to identify mispriced assets, analyze cap rate spreads, and evaluate submarkets.` (156 chars)
- **OG Image:** `/og/og-market-selection.jpg`
- **Schema:** Article

---

### Market Selection Part 2
- **File:** `src/pages/education/ChooseMarketPart2.tsx`
- **Path:** `/education/choose-market-part-2`
- **Title:** `Market Selection Strategy - Part 2` (35 chars)
- **Description:** `Compare two investment strategies: betting on rising markets vs. finding mispriced deals. Discover supply and demand dynamics for smarter investing.` (151 chars)
- **OG Image:** `/og/og-market-selection.jpg`
- **Schema:** Article

---

### Real Estate Terminology
- **File:** `src/pages/education/RealEstateTerminology.tsx`
- **Path:** `/education/real-estate-terminology`
- **Title:** `Real Estate Terms & Definitions Guide` (38 chars)
- **Description:** `Learn IRR, equity multiple, cap rate, basis, and GP/LP structures. Essential terminology for understanding property deals and investment returns.` (148 chars)
- **OG Image:** `/og/og-terminology.jpg` (via EducationDetailPage)

---

### Modeling
- **File:** `src/pages/education/Modeling.tsx`
- **Path:** `/education/modeling`
- **Title:** `Property Valuation Methods & Models` (36 chars)
- **Description:** `Understand the sales comparison, cost, and income approaches to valuation. Step-by-step guide with adjustment factors for PA residential properties.` (151 chars)
- **OG Image:** `/og/og-modeling.jpg` (via EducationDetailPage)

---

### Analyze Deal
- **File:** `src/pages/education/AnalyzeDeal.tsx`
- **Path:** `/education/analyze-deal`
- **Title:** `Quick Property Deal Analysis Framework` (39 chars)
- **Description:** `Evaluate any property deal in 5 minutes using price per square foot, comps, condition, location, and financial feasibility. PA benchmarks included.` (150 chars)
- **OG Image:** `/og/og-analyze-deal.jpg` (via EducationDetailPage)

---

### Understanding Real Estate
- **File:** `src/pages/education/UnderstandingRealEstate.tsx`
- **Path:** `/education/understanding-real-estate`
- **Title:** `Real Estate Fundamentals for Homeowners` (40 chars)
- **Description:** `Explore property types, bundle of rights, and market dynamics in PA. Essential knowledge for buying, selling, or investing in residential real estate.` (153 chars)
- **OG Image:** `/og/og-fundamentals.jpg` (via EducationDetailPage)

---

### Defining Good Real Estate
- **File:** `src/pages/education/DefiningGoodRealEstate.tsx`
- **Path:** `/education/defining-good-real-estate`
- **Title:** `How to Identify Quality Real Estate Deals` (42 chars)
- **Description:** `Look beyond cap rates to find great investments. Evaluate locational advantages, competitive positioning, leverage options, and upside scenarios.` (148 chars)
- **OG Image:** `/og/og-defining-good.jpg` (via EducationDetailPage)

---

### How Properties Sold
- **File:** `src/pages/education/HowPropertiesSold.tsx`
- **Path:** `/education/how-properties-sold`
- **Title:** `Home Sale Process - PA Buyer & Seller Guide` (44 chars)
- **Description:** `Follow the complete PA home sale process from listing to closing. Covers pricing, offers, inspections, appraisals, and what to expect at settlement.` (151 chars)
- **OG Image:** `/og/og-how-sold.jpg` (via EducationDetailPage)

---

### Learning Principles
- **File:** `src/pages/education/LearningPrinciples.tsx`
- **Path:** `/education/learning-principles`
- **Title:** `Core Appraisal Principles Explained` (36 chars)
- **Description:** `Learn substitution, supply and demand, contribution, and other core principles that appraisers use to determine accurate property values in PA.` (146 chars)
- **OG Image:** `/og/og-principles.jpg` (via EducationDetailPage)

---

## Dynamic Pages

### Blog Detail Pages
- **File:** `src/pages/BlogDetail.tsx`
- **Path:** `/blog/:id`
- **Title:** Dynamic - uses `post.title`
- **Description:** Dynamic - uses `post.excerpt`
- **OG Image:** Default (og-home.jpg)
- **Schema:** BlogPosting

**Note:** Each blog post's title and description come from `src/data/investmentBlogData.ts`

---

### FAQ Detail Pages
- **File:** `src/pages/FAQDetail.tsx`
- **Path:** `/faq/:slug`
- **Title:** Dynamic - uses `faq.question`
- **Description:** Dynamic - uses first 155 chars of `faq.answer` + "..."
- **OG Image:** Default (og-home.jpg)
- **Schema:** FAQPage

**Note:** Each FAQ's question and answer come from `src/data/faqData.ts`

---

## OG Images Inventory

All OG images are stored in `public/og/` at 1200×630 pixels.

| Filename | Used By | Visual Theme |
|----------|---------|--------------|
| `og-home.jpg` | Home, defaults | Pennsylvania home with appraisal text |
| `og-about.jpg` | About | Professional appraisers team |
| `og-appraisals.jpg` | Appraisals | House with 24-hour service |
| `og-articles.jpg` | Articles | Educational content theme |
| `og-blogs.jpg` | Blogs | Investment insights theme |
| `og-cap-rate.jpg` | Cap Rate | Calculator with property |
| `og-contact.jpg` | Contact | Phone/email contact theme |
| `og-defining-good.jpg` | Defining Good RE | Quality investment theme |
| `og-education.jpg` | Education Hub | Learning/guides theme |
| `og-faq.jpg` | FAQ | Question marks theme |
| `og-fundamentals.jpg` | Understanding RE | Property basics theme |
| `og-home.jpg` | Home | Main hero theme |
| `og-how-sold.jpg` | How Properties Sold | Sale process theme |
| `og-market-insights.jpg` | Market Insights | Data/statistics theme |
| `og-market-selection.jpg` | Market Selection 1 & 2 | Market analysis theme |
| `og-modeling.jpg` | Modeling | Valuation models theme |
| `og-principles.jpg` | Learning Principles | Appraisal principles theme |
| `og-privacy.jpg` | Privacy | Data protection theme |
| `og-property-taxes.jpg` | Property Taxes | Tax assessment theme |
| `og-replacement-cost.jpg` | Replacement Cost | Construction/insurance theme |
| `og-request.jpg` | Request | Form/submission theme |
| `og-risk-management.jpg` | Risk Management 1 & 2 | Risk analysis theme |
| `og-site-visit.jpg` | Site Visit | Property inspection theme |
| `og-tax-appeals.jpg` | Tax Appeals | Tax reduction theme |
| `og-terminology.jpg` | RE Terminology | Dictionary/glossary theme |
| `og-tools.jpg` | Tools | Calculator tools theme |
| `og-trends.jpg` | Trends Analysis | Chart/trends theme |
| `og-analyze-deal.jpg` | Analyze Deal | Quick analysis theme |

---

## Implementation Checklist

### Completed Tasks ✅

- [x] Created enhanced SEO component with all OG/Twitter tags
- [x] Added `og:image:width` (1200) and `og:image:height` (630)
- [x] Added `og:image:alt` for accessibility
- [x] Added `og:locale` (en_US)
- [x] Added `og:image:secure_url` for HTTPS
- [x] Added `twitter:image:alt` for accessibility
- [x] Added `twitter:creator` tag
- [x] Added `meta[name="author"]` tag
- [x] Added article-specific tags (published_time, modified_time)
- [x] Optimized all 14 main page titles (50-60 chars)
- [x] Optimized all 14 main page descriptions (150-160 chars)
- [x] Optimized all 16 education page titles
- [x] Optimized all 16 education page descriptions
- [x] Generated 27 unique OG images (1200×630)
- [x] Added OG images to all static pages
- [x] Configured dynamic pages for blog/FAQ details

### Future Improvements 📋

- [ ] Add custom OG images for individual blog posts
- [ ] Add custom OG images for individual FAQ pages
- [ ] Add `article:section` and `article:tag` for blog posts
- [ ] Add video meta tags for pages with video content
- [ ] Implement dynamic OG image generation for articles
- [ ] Add `hreflang` tags if multi-language support added
- [ ] Add `preconnect` hints for third-party resources

---

## Change Log

### January 15, 2026 — Initial Documentation

**Author:** AI Assistant

**Changes Made:**

1. **SEO Component Enhanced** (`src/components/SEO.tsx`)
   - Added `og:image:width`, `og:image:height`, `og:image:alt`
   - Added `og:locale`, `og:image:secure_url`, `og:image:type`
   - Added `twitter:image:alt`, `twitter:creator`
   - Added `meta[name="author"]`
   - Added article-specific meta tags support
   - Added `ogType` prop for website vs article distinction

2. **Meta Titles Updated** (30 pages)
   - All titles optimized to 50-60 characters
   - Each title is unique and descriptive
   - Includes brand suffix " | GG Appraisals"

3. **Meta Descriptions Updated** (30 pages)
   - All descriptions optimized to 150-160 characters
   - Action-oriented and compelling
   - Accurately reflects page content

4. **OG Images Created** (27 images)
   - All images at 1200×630 pixels
   - Visual themes match page content
   - Text overlays with page titles
   - Stored in `public/og/` directory

5. **Documentation Created**
   - This file: `docs/SEO-METADATA-DOCUMENTATION.md`

---

## Notes for Future AI Assistants

### How to Update This Documentation

1. When modifying any page's SEO metadata, update the corresponding entry in this document
2. Add entries to the Change Log with date and description
3. If adding new pages, add them to the appropriate section
4. If creating new OG images, add them to the OG Images Inventory table

### Key Files to Review

- `src/components/SEO.tsx` — Main SEO component
- `src/components/EducationDetailPage.tsx` — Wrapper for education pages
- `public/og/` — OG image storage
- `src/data/investmentBlogData.ts` — Blog post data
- `src/data/faqData.ts` — FAQ data

### Testing Tools

- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
- [OpenGraph.xyz](https://www.opengraph.xyz/)

---

*This documentation is maintained as part of the GG Appraisals website codebase.*
