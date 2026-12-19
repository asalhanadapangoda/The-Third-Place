/**
 * Reusable Technical SEO, Structured Data (JSON-LD), and Metadata validators.
 * Can be imported in automated tests, CI checks, or CMS publish guards.
 */

export function validateMetadata(meta, routePath = "/") {
  const issues = [];
  if (!meta || typeof meta !== "object") {
    return { valid: false, issues: [`${routePath}: metadata object is missing`] };
  }

  const title =
    typeof meta.title === "string" ? meta.title : meta.title?.default || "";
  if (!title) {
    issues.push(`${routePath}: missing title`);
  } else if (title.length < 15 || title.length > 70) {
    issues.push(
      `${routePath}: title length (${title.length}) should be between 15 and 70 chars`
    );
  }

  const description = String(meta.description || "");
  if (!description) {
    issues.push(`${routePath}: missing meta description`);
  } else if (description.length < 50 || description.length > 170) {
    issues.push(
      `${routePath}: description length (${description.length}) should be between 50 and 170 chars`
    );
  }

  const canonical = meta.alternates?.canonical;
  if (!canonical) {
    issues.push(`${routePath}: missing alternates.canonical`);
  } else if (
    !String(canonical).startsWith("/") &&
    !String(canonical).startsWith("https://") &&
    !String(canonical).startsWith("http://")
  ) {
    issues.push(`${routePath}: invalid canonical URL "${canonical}"`);
  }

  if (!meta.openGraph?.title || !meta.openGraph?.description) {
    issues.push(`${routePath}: incomplete Open Graph metadata`);
  }

  if (!meta.twitter?.card) {
    issues.push(`${routePath}: missing Twitter card metadata`);
  }

  return { valid: issues.length === 0, issues };
}

export function detectDuplicateMetadata(routeEntries = []) {
  const seenTitles = new Map();
  const seenDescriptions = new Map();
  const duplicates = [];

  for (const { path, meta } of routeEntries) {
    const title =
      typeof meta?.title === "string" ? meta.title : meta?.title?.default || "";
    const desc = String(meta?.description || "");

    if (title) {
      if (seenTitles.has(title)) {
        duplicates.push(
          `Duplicate title "${title}" on ${seenTitles.get(title)} and ${path}`
        );
      } else {
        seenTitles.set(title, path);
      }
    }

    if (desc) {
      if (seenDescriptions.has(desc)) {
        duplicates.push(
          `Duplicate description on ${seenDescriptions.get(desc)} and ${path}`
        );
      } else {
        seenDescriptions.set(desc, path);
      }
    }
  }

  return { valid: duplicates.length === 0, duplicates };
}

export function validateJsonLd(schema, label = "schema") {
  const issues = [];
  if (!schema || typeof schema !== "object") {
    return { valid: false, issues: [`${label}: schema is null or not an object`] };
  }

  if (schema["@context"] !== "https://schema.org") {
    issues.push(`${label}: @context must be "https://schema.org"`);
  }

  const nodes = Array.isArray(schema["@graph"]) ? schema["@graph"] : [schema];
  if (nodes.length === 0) {
    issues.push(`${label}: empty @graph`);
  }

  for (const node of nodes) {
    if (!node || typeof node !== "object" || !node["@type"]) {
      issues.push(`${label}: node missing @type`);
    }
  }

  try {
    const serialized = JSON.stringify(schema);
    if (serialized.includes("undefined")) {
      issues.push(`${label}: serialized JSON-LD contains literal "undefined"`);
    }
    if (serialized.includes(".svg")) {
      issues.push(`${label}: references an .svg asset; prefer raster PNG/WebP for rich results`);
    }
  } catch (err) {
    issues.push(`${label}: JSON.stringify failed (${err.message})`);
  }

  return { valid: issues.length === 0, issues };
}

export function validateHeadingOrder(headings = []) {
  const issues = [];
  const h1Count = headings.filter((h) => h === 1).length;
  if (h1Count !== 1) {
    issues.push(`Expected exactly 1 H1, found ${h1Count}`);
  }
  for (let i = 1; i < headings.length; i += 1) {
    if (headings[i] - headings[i - 1] > 1) {
      issues.push(`Skipped heading level: H${headings[i - 1]} -> H${headings[i]}`);
    }
  }
  return { valid: issues.length === 0, issues };
}
