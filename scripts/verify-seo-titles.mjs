#!/usr/bin/env node
/**
 * Build-time SEO Title Guardrail for FT Synergist (Next.js App Router)
 *
 * Check A: Scans rendered static HTML pages under `.next/server/app` for
 * duplicated brand suffixes, double separators, empty titles, or extreme length.
 *
 * Check B: Scans child route source files (`app/(...)/(layout|page).tsx`) so
 * dynamic routes without static HTML (e.g. `/events`) cannot ship plain-string
 * `metadata.title` values containing "FT Synergist" (which `app/layout.tsx`
 * `title.template` would duplicate at runtime).
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const NEXT_APP_DIR = path.join(ROOT, ".next", "server", "app");
const APP_SRC_DIR = path.join(ROOT, "app");
const BRAND = "ft synergist";
const HARD_MAX_LENGTH = 110;
const SOFT_WARN_LENGTH = 65;

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function walkFiles(dir, predicate, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, predicate, results);
    } else if (predicate(full, entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function countOccurrences(haystack, needle) {
  const lowerH = haystack.toLowerCase();
  const lowerN = needle.toLowerCase();
  let count = 0;
  let pos = 0;
  while ((pos = lowerH.indexOf(lowerN, pos)) !== -1) {
    count += 1;
    pos += lowerN.length;
  }
  return count;
}

function checkRenderedHtml() {
  const errors = [];
  const warnings = [];
  const htmlFiles = walkFiles(NEXT_APP_DIR, (_, name) => name.endsWith(".html"));

  if (htmlFiles.length === 0) {
    errors.push(
      `No built HTML files found under ${path.relative(ROOT, NEXT_APP_DIR)}. Run next build first.`
    );
    return { count: 0, errors, warnings };
  }

  for (const file of htmlFiles) {
    const routePath =
      "/" +
      path
        .relative(NEXT_APP_DIR, file)
        .replace(/\.html$/, "")
        .replace(/^index$/, "");
    const html = fs.readFileSync(file, "utf8");
    const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);

    if (!match) {
      errors.push(`[HTML] ${routePath}: missing <title> tag`);
      continue;
    }

    const title = decodeHtmlEntities(match[1]);
    if (!title) {
      errors.push(`[HTML] ${routePath}: empty <title> tag`);
      continue;
    }

    if (countOccurrences(title, BRAND) > 1) {
      errors.push(
        `[HTML] ${routePath}: duplicated "${BRAND}" in <title>: "${title}"`
      );
    }

    if (/\|\s*\|/.test(title)) {
      errors.push(`[HTML] ${routePath}: double separator in <title>: "${title}"`);
    }

    if (title.length > HARD_MAX_LENGTH) {
      errors.push(
        `[HTML] ${routePath}: <title> exceeds ${HARD_MAX_LENGTH} chars (${title.length}): "${title}"`
      );
    } else if (title.length > SOFT_WARN_LENGTH && !routePath.startsWith("/_")) {
      warnings.push(
        `[HTML WARN] ${routePath}: ${title.length} chars (> ${SOFT_WARN_LENGTH}) -> "${title}"`
      );
    }
  }

  return { count: htmlFiles.length, errors, warnings };
}

/**
 * Extracts the top-level string value of `title` inside `export const metadata`,
 * skipping nested objects (openGraph, twitter, title: { absolute }) and comments.
 */
function extractTopLevelMetadataStringTitle(source) {
  const exportMatch = source.match(
    /export\s+const\s+metadata(?:\s*:\s*Metadata)?\s*=\s*\{/
  );
  if (!exportMatch) return null;

  let i = exportMatch.index + exportMatch[0].length;
  let depth = 1;
  const len = source.length;

  function skipWsAndComments() {
    while (i < len) {
      if (/\s/.test(source[i])) {
        i++;
      } else if (source[i] === "/" && source[i + 1] === "/") {
        i += 2;
        while (i < len && source[i] !== "\n") i++;
      } else if (source[i] === "/" && source[i + 1] === "*") {
        i += 2;
        while (i < len && !(source[i] === "*" && source[i + 1] === "/")) i++;
        i += 2;
      } else {
        break;
      }
    }
  }

  function readString(quoteChar) {
    i++; // skip opening quote
    let out = "";
    while (i < len) {
      const ch = source[i];
      if (ch === "\\") {
        out += source[i + 1] ?? "";
        i += 2;
        continue;
      }
      if (ch === quoteChar) {
        i++;
        return out;
      }
      out += ch;
      i++;
    }
    return out;
  }

  while (i < len && depth > 0) {
    skipWsAndComments();
    if (i >= len) break;

    const ch = source[i];
    if (ch === "{" || ch === "[") {
      depth++;
      i++;
      continue;
    }
    if (ch === "}" || ch === "]") {
      depth--;
      i++;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      readString(ch);
      continue;
    }

    if (depth === 1 && /[A-Za-z_$]/.test(ch)) {
      const start = i;
      while (i < len && /[A-Za-z0-9_$]/.test(source[i])) i++;
      const ident = source.slice(start, i);

      if (ident === "title") {
        skipWsAndComments();
        if (source[i] === ":") {
          i++;
          skipWsAndComments();
          const valStart = source[i];
          if (valStart === "'" || valStart === '"' || valStart === "`") {
            return readString(valStart);
          }
          // `title: { absolute: ... }` or template object — safe, keep scanning
        }
      }
      continue;
    }

    i++;
  }

  return null;
}

function checkChildRouteSources() {
  const errors = [];
  const sourceFiles = walkFiles(APP_SRC_DIR, (fullPath, name) => {
    if (name !== "layout.tsx" && name !== "page.tsx") return false;
    const rel = path.relative(APP_SRC_DIR, fullPath);
    // Exclude root segment (app/layout.tsx defines the template; app/page.tsx does not inherit child template wrapping)
    if (rel === "layout.tsx" || rel === "page.tsx") return false;
    return true;
  });

  for (const file of sourceFiles) {
    const src = fs.readFileSync(file, "utf8");
    const topTitle = extractTopLevelMetadataStringTitle(src);
    if (topTitle && countOccurrences(topTitle, BRAND) > 0) {
      const rel = path.relative(ROOT, file);
      errors.push(
        `[SOURCE] ${rel}: plain-string metadata.title contains "${BRAND}" (will duplicate with root template): "${topTitle}"`
      );
    }
  }

  return { count: sourceFiles.length, errors };
}

const htmlResult = checkRenderedHtml();
const srcResult = checkChildRouteSources();
const allErrors = [...htmlResult.errors, ...srcResult.errors];

for (const w of htmlResult.warnings) {
  console.warn(w);
}

if (allErrors.length > 0) {
  console.error("\nSEO title verification FAILED:");
  for (const err of allErrors) {
    console.error("  " + err);
  }
  process.exit(1);
}

console.log(
  `[verify-seo-titles] OK: Checked ${htmlResult.count} static HTML pages and ${srcResult.count} child route source files — 0 title duplication errors.`
);
