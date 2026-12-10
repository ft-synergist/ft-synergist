#!/usr/bin/env node
/**
 * 6-Gate SEO, Compliance, SSR Parity & Hermetic Build Verifier for FT Synergist
 *
 * Gate 1: Title & Brand Guard (rendered static HTML + child route sources for dynamic SSR routes)
 * Gate 2: AGENTS.md §6 Protected-Keyword Guard (config/protected-keywords.json vs rendered <title>+<meta description>)
 * Gate 3: AGENTS.md §7 & §9 IPOS & Identity Compliance Guard across ALL rendered routes
 * Gate 4: SSR FAQ <-> FAQPage JSON-LD Parity Ratchet Guard (prevents unmounted FAQ answers)
 * Gate 5: Sunset Redirect-Hop Link Guard (/edg-grant, /mra-grant)
 * Gate 6: Hermetic Font Build Guard (forbids next/font/google imports so builds never fetch Google Fonts CDN)
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const NEXT_APP_DIR = path.join(ROOT, ".next", "server", "app");
const APP_SRC_DIR = path.join(ROOT, "app");
const COMPONENTS_SRC_DIR = path.join(ROOT, "components");
const PROTECTED_KEYWORDS_PATH = path.join(ROOT, "config", "protected-keywords.json");

const BRAND = "ft synergist";
const HARD_MAX_TITLE_LEN = 110;
const SOFT_WARN_TITLE_LEN = 65;

const COMPLIANCE_PATTERNS = [
  {
    name: "IPOS accredited/certified/approved/endorsed",
    re: /ipos[-\s]+(?:accredited|certified|approved|endorsed)/i,
  },
  {
    name: "accredited IP Consultant / service provider",
    re: /accredited\s+(?:ip\s+consultant|service\s+provider)/i,
  },
  {
    name: "Recognised IP Expert",
    re: /recognised\s+ip\s+expert/i,
  },
  {
    name: "Senior Management Consultant",
    re: /senior\s+management\s+consultant/i,
  },
  {
    name: "Unauthorized placeholder contact email",
    re: /(?:advisory|info)@ftsynergist\.com/i,
  },
];

// Explicit baseline ceilings for untouched legacy routes only (ratchet: never increase, must go down to 0 over time)
const LEGACY_FAQ_BACKLOG = {
  "/ai-digitalisation": 8,
  "/business-strategic-planning": 5,
  "/edg-grant": 5,
  "/edge-grant": 10,
  "/franchise-consultant": 6,
  "/insights/edg-grant-eligibility-guide": 3,
  "/insights/edg-mra-psg-vs-edge-comparison": 5,
  "/insights/international-branding-singapore-asean-launchpad": 4,
  "/insights/sme-business-continuity-plan-singapore": 3,
  "/insights/starting-scaling-2027-ip-engine": 2,
  "/insights/what-happens-to-psg-after-september-2026": 4,
  "/internationalisation": 4,
  "/partnership": 4,
  "/strategic-brand-marketing-development": 7,
  "/sustainability": 5,
};

const LEGACY_REDIRECT_LINK_BACKLOG = new Set([
  "/edg-grant",
  "/insights/edg-mra-psg-vs-edge-comparison",
  "/insights/rts-link-singapore-retail-defense",
  "/insights/starting-scaling-2027-ip-engine",
  "/insights/wang-lao-ji-global-expansion-strategy",
  "/insights/what-happens-to-psg-after-september-2026",
]);

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&lsquo;|&rsquo;/g, "'")
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function normalizeText(str) {
  return decodeHtmlEntities(str).replace(/\s+/g, " ").trim();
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
    i++;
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
        }
      }
      continue;
    }

    i++;
  }

  return null;
}

function getRoutePathFromHtmlFile(file) {
  return (
    "/" +
    path
      .relative(NEXT_APP_DIR, file)
      .replace(/\.html$/, "")
      .replace(/^index$/, "")
  );
}

function runAllGates() {
  const errors = [];
  const warnings = [];
  const htmlFiles = walkFiles(NEXT_APP_DIR, (_, name) => name.endsWith(".html"));

  if (htmlFiles.length === 0) {
    errors.push(
      `No built HTML files found under ${path.relative(ROOT, NEXT_APP_DIR)}. Run next build first.`
    );
    return { htmlCount: 0, srcCount: 0, errors, warnings };
  }

  const protectedConfig = JSON.parse(
    fs.readFileSync(PROTECTED_KEYWORDS_PATH, "utf8")
  );
  const seenHtmlByRoute = new Map();

  for (const file of htmlFiles) {
    const routePath = getRoutePathFromHtmlFile(file);
    const html = fs.readFileSync(file, "utf8");
    seenHtmlByRoute.set(routePath, html);

    // Gate 1A: Rendered <title> hygiene
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!titleMatch) {
      errors.push(`[GATE 1 HTML] ${routePath}: missing <title> tag`);
    } else {
      const title = normalizeText(titleMatch[1]);
      if (!title) {
        errors.push(`[GATE 1 HTML] ${routePath}: empty <title> tag`);
      } else {
        if (countOccurrences(title, BRAND) > 1) {
          errors.push(
            `[GATE 1 HTML] ${routePath}: duplicated "${BRAND}" in <title>: "${title}"`
          );
        }
        if (/\|\s*\|/.test(title)) {
          errors.push(`[GATE 1 HTML] ${routePath}: double separator in <title>: "${title}"`);
        }
        if (title.length > HARD_MAX_TITLE_LEN) {
          errors.push(
            `[GATE 1 HTML] ${routePath}: <title> exceeds ${HARD_MAX_TITLE_LEN} chars (${title.length}): "${title}"`
          );
        } else if (title.length > SOFT_WARN_TITLE_LEN && !routePath.startsWith("/_")) {
          warnings.push(
            `[TITLE WARN] ${routePath}: ${title.length} chars (> ${SOFT_WARN_TITLE_LEN}) -> "${title}"`
          );
        }
      }
    }

    // Gate 3: IPOS & Identity Compliance across ALL built routes
    for (const rule of COMPLIANCE_PATTERNS) {
      if (rule.re.test(html)) {
        errors.push(`[GATE 3 COMPLIANCE] ${routePath}: matched disallowed pattern "${rule.name}"`);
      }
    }

    // Gate 4: SSR FAQ <-> FAQPage JSON-LD Parity
    const bodyNoScripts = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ");
    const visibleBodyText = normalizeText(bodyNoScripts.replace(/<[^>]+>/g, " "));
    const ldBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)];

    for (const block of ldBlocks) {
      let parsed;
      try {
        parsed = JSON.parse(block[1]);
      } catch {
        continue;
      }
      const nodes = Array.isArray(parsed)
        ? parsed
        : parsed && Array.isArray(parsed["@graph"])
        ? parsed["@graph"]
        : [parsed];

      for (const node of nodes) {
        if (node && node["@type"] === "FAQPage" && Array.isArray(node.mainEntity)) {
          let missing = 0;
          const missingQuestions = [];
          for (const item of node.mainEntity) {
            const answerText = normalizeText(item?.acceptedAnswer?.text || "");
            const probe = answerText.slice(0, 60);
            if (probe && !visibleBodyText.includes(probe)) {
              missing += 1;
              missingQuestions.push(item?.name || probe);
            }
          }
          if (missing > 0) {
            const allowedBacklog = LEGACY_FAQ_BACKLOG[routePath];
            if (allowedBacklog === undefined) {
              errors.push(
                `[GATE 4 FAQ SSR] ${routePath}: ${missing}/${node.mainEntity.length} FAQ answer(s) missing from SSR HTML body (non-backlog route). First: "${missingQuestions[0]}"`
              );
            } else if (missing > allowedBacklog) {
              errors.push(
                `[GATE 4 FAQ SSR] ${routePath}: regression — ${missing} missing FAQs exceeds backlog ceiling (${allowedBacklog}).`
              );
            } else {
              warnings.push(
                `[FAQ BACKLOG] ${routePath}: ${missing}/${node.mainEntity.length} FAQ answers hidden from initial SSR HTML (ceiling ${allowedBacklog}).`
              );
            }
          }
        }
      }
    }

    // Gate 5: Sunset Redirect-Hop Links (/edg-grant, /mra-grant)
    if (!LEGACY_REDIRECT_LINK_BACKLOG.has(routePath)) {
      if (html.includes('href="/edg-grant"') || html.includes('href="/mra-grant"')) {
        errors.push(
          `[GATE 5 REDIRECT HOP] ${routePath}: contains internal link to sunset /edg-grant or /mra-grant.`
        );
      }
    }
  }

  // Gate 1B: Child route source check (catches dynamic SSR routes like /events without static HTML)
  const sourceFiles = walkFiles(APP_SRC_DIR, (fullPath, name) => {
    if (name !== "layout.tsx" && name !== "page.tsx") return false;
    const rel = path.relative(APP_SRC_DIR, fullPath);
    return rel !== "layout.tsx" && rel !== "page.tsx";
  });

  for (const file of sourceFiles) {
    const src = fs.readFileSync(file, "utf8");
    const topTitle = extractTopLevelMetadataStringTitle(src);
    if (topTitle && countOccurrences(topTitle, BRAND) > 0) {
      errors.push(
        `[GATE 1 SOURCE] ${path.relative(ROOT, file)}: plain-string metadata.title contains "${BRAND}" (will duplicate with root template): "${topTitle}"`
      );
    }
  }

  // Gate 2: Protected Keywords verification (AGENTS.md §6)
  for (const [routePath, keywords] of Object.entries(protectedConfig)) {
    const html = seenHtmlByRoute.get(routePath);
    if (!html) {
      errors.push(`[GATE 2 KEYWORDS] ${routePath}: built HTML not found for protected-keyword check.`);
      continue;
    }
    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const descMatch = html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i);
    const combinedMeta = normalizeText(
      `${titleMatch ? titleMatch[1] : ""} ${descMatch ? descMatch[1] : ""}`
    );

    const missingTerms = keywords.filter((kw) => !combinedMeta.includes(kw));
    if (missingTerms.length > 0) {
      errors.push(
        `[GATE 2 KEYWORDS] ${routePath}: REMOVED protected keyword(s) -> [${missingTerms.join(", ")}]`
      );
    }
  }

  // Gate 6: Hermetic Font Build Guard (forbids network-dependent next/font/google imports)
  const uiCodeFiles = [
    ...walkFiles(APP_SRC_DIR, (_, name) => /\.(?:ts|tsx)$/.test(name)),
    ...walkFiles(COMPONENTS_SRC_DIR, (_, name) => /\.(?:ts|tsx)$/.test(name)),
  ];
  for (const file of uiCodeFiles) {
    const src = fs.readFileSync(file, "utf8");
    if (/from\s+["']next\/font\/google["']/.test(src)) {
      errors.push(
        `[GATE 6 HERMETIC FONTS] ${path.relative(ROOT, file)}: imports next/font/google (use next/font/local with app/fonts/*.woff2 so Vercel builds never depend on Google Fonts CDN).`
      );
    }
  }

  return {
    htmlCount: htmlFiles.length,
    srcCount: sourceFiles.length,
    uiFileCount: uiCodeFiles.length,
    protectedRouteCount: Object.keys(protectedConfig).length,
    errors,
    warnings,
  };
}

const result = runAllGates();

for (const w of result.warnings) {
  console.warn(w);
}

if (result.errors.length > 0) {
  console.error("\n[verify-seo-gates] FAILED:");
  for (const err of result.errors) {
    console.error("  " + err);
  }
  process.exit(1);
}

console.log(
  `[verify-seo-gates] OK: Passed all 6 gates across ${result.htmlCount} static HTML pages, ${result.srcCount} child route sources, ${result.uiFileCount} UI files, and ${result.protectedRouteCount} §6 protected-keyword routes (0 failures).`
);
