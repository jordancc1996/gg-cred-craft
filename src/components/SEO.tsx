import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  /** Recommended: 150–160 characters. Will be trimmed if longer. */
  description: string;
  canonical: string;
  ogImage?: string;
  ogImageAlt?: string;
  schema?: object;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  ogType?: "website" | "article";
}

const SITE_ORIGIN = "https://www.ggappraisals.com";
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

const toWwwUrl = (input: string) => {
  try {
    if (input.startsWith("http://") || input.startsWith("https://")) {
      const url = new URL(input);
      url.protocol = "https:";
      url.host = "www.ggappraisals.com";
      return url.toString();
    }
  } catch {
    // ignore
  }

  const path = input.startsWith("/") ? input : `/${input}`;
  return `${SITE_ORIGIN}${path}`;
};

const normalizeMetaDescription = (input: string, maxLen = 160) => {
  const compact = input.replace(/\s+/g, " ").trim();
  if (compact.length <= maxLen) return compact;

  const slice = compact.slice(0, Math.max(0, maxLen - 1));
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = (lastSpace > 80 ? slice.slice(0, lastSpace) : slice).trim();
  return `${trimmed}…`;
};

const SEO = ({
  title,
  description,
  canonical,
  ogImage = "/og/og-home.jpg",
  ogImageAlt,
  schema,
  articlePublishedTime,
  articleModifiedTime,
  ogType = "website",
}: SEOProps) => {
  const fullTitle = `${title} | GG Appraisals`;
  const canonicalUrl = toWwwUrl(canonical);
  const ogImageUrl = toWwwUrl(ogImage);
  const metaDescription = normalizeMetaDescription(description);
  const imageAltText = ogImageAlt || `${title} - GG Appraisals`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content="GG Appraisals" />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content="GG Appraisals" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:secure_url" content={ogImageUrl} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
      <meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
      <meta property="og:image:alt" content={imageAltText} />
      <meta property="og:locale" content="en_US" />

      {/* Article-specific tags */}
      {ogType === "article" && articlePublishedTime && (
        <meta property="article:published_time" content={articlePublishedTime} />
      )}
      {ogType === "article" && articleModifiedTime && (
        <meta property="article:modified_time" content={articleModifiedTime} />
      )}
      {ogType === "article" && (
        <meta property="article:author" content="GG Appraisals" />
      )}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@gg_appraisals" />
      <meta name="twitter:creator" content="@gg_appraisals" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:image:alt" content={imageAltText} />

      {/* Structured Data */}
      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};

export default SEO;
