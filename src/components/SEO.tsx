import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  /** Recommended: 150–160 characters. Will be trimmed if longer. */
  description: string;
  canonical: string;
  ogImage?: string;
  schema?: object;
}

const SITE_ORIGIN = "https://www.ggappraisals.com";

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

const SEO = ({ title, description, canonical, ogImage = "/og-image.png", schema }: SEOProps) => {
  const fullTitle = `${title} | GG Appraisals`;
  const canonicalUrl = toWwwUrl(canonical);
  const ogImageUrl = toWwwUrl(ogImage);
  const metaDescription = normalizeMetaDescription(description);

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="GG Appraisals" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@gg_appraisals" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={ogImageUrl} />

      {schema && <script type="application/ld+json">{JSON.stringify(schema)}</script>}
    </Helmet>
  );
};

export default SEO;
