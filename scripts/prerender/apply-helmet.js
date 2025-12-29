/**
 * Apply react-helmet-async output (title/meta/link/script) to an HTML template.
 *
 * Goal: ensure every prerendered page has unique, correct head tags (especially canonical),
 * without leaving the homepage template canonical/title on every page.
 */

const HEAD_CLOSE = "</head>";

function insertBeforeHeadClose(html, snippet) {
  if (!snippet) return html;
  if (!html.includes(HEAD_CLOSE)) return html;
  return html.replace(HEAD_CLOSE, `    ${snippet}\n  ${HEAD_CLOSE}`);
}

function upsertTag(html, pattern, replacement) {
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return insertBeforeHeadClose(html, replacement);
}

function stripTags(input, patterns) {
  let out = input;
  for (const p of patterns) out = out.replace(p, "");
  return out.trim();
}

export function applyHelmet(templateHtml, helmet) {
  if (!helmet) return templateHtml;

  let html = templateHtml;

  // 1) Title
  const titleString = helmet.title?.toString?.() ?? "";
  if (titleString && titleString.includes("<title")) {
    html = upsertTag(html, /<title>[\s\S]*?<\/title>/i, titleString);
  }

  // 2) Meta
  const metaString = helmet.meta?.toString?.() ?? "";
  if (metaString) {
    const description = metaString.match(/<meta[^>]*name="description"[^>]*>/i)?.[0];
    if (description) {
      html = upsertTag(html, /<meta[^>]*name="description"[^>]*>/i, description);
    }

    const robots = metaString.match(/<meta[^>]*name="robots"[^>]*>/i)?.[0];
    if (robots) {
      html = upsertTag(html, /<meta[^>]*name="robots"[^>]*>/i, robots);
    }

    // Add remaining metas (OG/Twitter/etc), excluding ones we already upserted.
    const remainingMeta = stripTags(metaString, [
      /<meta[^>]*name="description"[^>]*>\s*/gi,
      /<meta[^>]*name="robots"[^>]*>\s*/gi,
    ]);

    if (remainingMeta) {
      html = insertBeforeHeadClose(html, remainingMeta);
    }
  }

  // 3) Links (canonical is the critical one)
  const linkString = helmet.link?.toString?.() ?? "";
  if (linkString) {
    const canonical = linkString.match(/<link[^>]*rel="canonical"[^>]*>/i)?.[0];
    if (canonical) {
      html = upsertTag(html, /<link[^>]*rel="canonical"[^>]*>/i, canonical);
    }

    // Add remaining link tags, excluding canonical to avoid duplicates.
    const remainingLinks = stripTags(linkString, [
      /<link[^>]*rel="canonical"[^>]*>\s*/gi,
    ]);

    if (remainingLinks) {
      html = insertBeforeHeadClose(html, remainingLinks);
    }
  }

  // 4) Scripts (JSON-LD structured data from SEO component)
  const scriptString = helmet.script?.toString?.() ?? "";
  if (scriptString) {
    html = insertBeforeHeadClose(html, scriptString);
  }

  return html;
}
