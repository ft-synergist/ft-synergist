# FT Synergist — SEO & Routing Change Log

## 2026-11-30 — Single-Hop Permanent Redirect `/edg-grant` → `/edge-grant`

- **Scope:**
  - Added permanent redirect `/edg-grant` → `/edge-grant` in `next.config.mjs`.
  - Re-pointed legacy `/expertise/services/team-alignment-and-strategy` and `/services/team-alignment-and-strategy` redirects directly to `/edge-grant` (single hop, no chains).
  - Removed `/edg-grant` from `app/sitemap.ts`.
  - Updated `scripts/seo-agent.mjs`, `scripts/cwv-report.mjs`, and `scripts/gsc-report.mjs` to reference `/edge-grant` and `EDGE Grant Consultant Singapore`.
  - Updated Pillar 1 mapping in `AGENTS.md`, `.agents/rules/competitive-intelligence.md`, and `docs/competitive-intelligence-framework.md` to `EDGE Grant Consultant Singapore` → `/edge-grant`.
- **Pre-Change Baseline (GSC 28-Day Window: `2026-10-31` to `2026-11-27`):**
  - `/edge-grant`: **23 clicks** | **3,370 impressions** | **Avg Pos 10.54**
  - `/edg-grant`: **4 clicks** | **308 impressions** | **Avg Pos 13.53**
- **Post-Deploy Verification Checklist (User-Run):**
  - `curl -sI https://www.ftsynergist.com/edg-grant` → single-hop `308`/`301` to `/edge-grant`
  - `curl -sI https://www.ftsynergist.com/expertise/services/team-alignment-and-strategy` → single-hop to `/edge-grant`
  - `curl -sI https://www.ftsynergist.com/services/team-alignment-and-strategy` → single-hop to `/edge-grant`
  - `curl -sI https://www.ftsynergist.com/edge-grant` → `200 OK`
  - `https://www.ftsynergist.com/sitemap.xml` → no longer lists `/edg-grant`
