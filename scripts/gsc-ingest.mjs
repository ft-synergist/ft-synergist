#!/usr/bin/env node
/**
 * GSC Daily Telemetry Ingest & Categorised Archive Script
 *
 * Reads `docs/gsc_master_daily_scores.csv`, processes all root
 * `ftsynergist.com-Performance-on-Search-*` export folders:
 *   - Daily exports (`Chart.csv` with `Date,...`) -> merged into `docs/gsc_master_daily_scores.csv`
 *     and archived under `_archive/gsc_raw/daily-exports/`.
 *   - Hourly 24h snapshots (`Chart.csv` with `Time (...)`) -> skipped from daily CSV merge
 *     and archived under `_archive/gsc_raw/hourly-24h-snapshots/`.
 *   - Ad-hoc / filtered audits (no `Chart.csv`) -> skipped from CSV merge
 *     and archived under `_archive/gsc_raw/ad-hoc-audits/`.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MASTER_CSV = path.join(ROOT, "docs", "gsc_master_daily_scores.csv");
const ARCHIVE_ROOT = path.join(ROOT, "_archive", "gsc_raw");
const FOLDER_PREFIX = "ftsynergist.com-Performance-on-Search-";
const CSV_HEADER = "Date,Clicks,Impressions,CTR,Avg_Position";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const filterArg = process.argv.find((arg) => arg.startsWith("--filter="));
const filterText = filterArg ? filterArg.slice("--filter=".length) : null;
const forceOverwrite = process.argv.includes("--force");

function parseMasterCsv(filePath) {
  const map = new Map();
  if (!fs.existsSync(filePath)) return map;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].replace(/^\uFEFF/, "").trim();
    if (!line || (idx === 0 && line.startsWith("Date,"))) continue;
    const cols = line.split(",");
    if (cols.length < 5 || !DATE_RE.test(cols[0])) {
      throw new Error(`Invalid row in ${path.relative(ROOT, filePath)}:${idx + 1}: "${line}"`);
    }
    map.set(cols[0], {
      clicks: cols[1],
      impressions: cols[2],
      ctr: cols[3],
      avgPosition: cols[4],
    });
  }
  return map;
}

function windowPriority(folderName) {
  if (/3_months/i.test(folderName)) return 1;
  if (/28_days/i.test(folderName)) return 2;
  if (/7_days|7-days/i.test(folderName)) return 3;
  return 0;
}

function findRootExportFolders() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name.startsWith(FOLDER_PREFIX))
    .map((entry) => entry.name)
    .filter((name) => !filterText || name.includes(filterText))
    .sort((a, b) => {
      const dateA = a.slice(FOLDER_PREFIX.length, FOLDER_PREFIX.length + 10);
      const dateB = b.slice(FOLDER_PREFIX.length, FOLDER_PREFIX.length + 10);
      if (dateA !== dateB) return dateA.localeCompare(dateB);
      const prioDiff = windowPriority(a) - windowPriority(b);
      return prioDiff !== 0 ? prioDiff : a.localeCompare(b);
    });
}

function classifyFolder(folder) {
  const chartPath = path.join(ROOT, folder, "Chart.csv");
  if (!fs.existsSync(chartPath)) {
    return { kind: "ad-hoc", subDir: "ad-hoc-audits", chartPath: null, lines: [] };
  }
  const lines = fs
    .readFileSync(chartPath, "utf8")
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/);
  const header = (lines[0] || "").trim();

  if (header === "Date,Clicks,Impressions,CTR,Position") {
    return { kind: "daily", subDir: "daily-exports", chartPath, lines };
  }
  if (header.startsWith("Time (")) {
    return { kind: "hourly", subDir: "hourly-24h-snapshots", chartPath, lines };
  }
  throw new Error(`Unexpected Chart.csv header in ${folder}: "${header}"`);
}

function findMissingCalendarDays(sortedDates) {
  if (sortedDates.length < 2) return [];
  const dateSet = new Set(sortedDates);
  const missing = [];
  const cur = new Date(`${sortedDates[0]}T00:00:00Z`);
  const end = new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00Z`);
  while (cur <= end) {
    const iso = cur.toISOString().slice(0, 10);
    if (!dateSet.has(iso)) missing.push(iso);
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return missing;
}

function main() {
  const master = parseMasterCsv(MASTER_CSV);
  const rowsBefore = master.size;
  const maxExistingDate =
    rowsBefore > 0 ? Array.from(master.keys()).sort().pop() : null;
  const folders = findRootExportFolders();

  if (folders.length === 0) {
    console.log(
      filterText
        ? `[gsc:ingest] No root folders matched --filter=${filterText}. Nothing to do.`
        : "[gsc:ingest] No root GSC export folders found. Nothing to do."
    );
    return;
  }

  const classified = folders.map((folder) => ({
    folder,
    exportDate: folder.slice(FOLDER_PREFIX.length, FOLDER_PREFIX.length + 10),
    ...classifyFolder(folder),
  }));

  // Ensure archive subfolders exist and fail early on destination collisions
  for (const item of classified) {
    const targetDir = path.join(ARCHIVE_ROOT, item.subDir);
    fs.mkdirSync(targetDir, { recursive: true });
    const dest = path.join(targetDir, item.folder);
    if (fs.existsSync(dest)) {
      throw new Error(
        `Archive destination already exists: ${path.relative(ROOT, dest)}`
      );
    }
  }

  const newlyAddedDates = new Set();
  const updatedDates = new Set();
  const preservedExistingDates = new Set();

  for (const item of classified) {
    if (item.kind === "hourly") {
      console.log(
        `[gsc:ingest] Archiving hourly 24h snapshot without modifying daily CSV: ${item.folder}`
      );
      continue;
    }
    if (item.kind === "ad-hoc") {
      console.log(
        `[gsc:ingest] Archiving filtered/ad-hoc export without modifying daily CSV: ${item.folder}`
      );
      continue;
    }

    const isStaleExport =
      !forceOverwrite &&
      maxExistingDate &&
      DATE_RE.test(item.exportDate) &&
      item.exportDate < maxExistingDate;

    for (let idx = 1; idx < item.lines.length; idx++) {
      const line = item.lines[idx].trim();
      if (!line) continue;
      const cols = line.split(",");
      if (cols.length < 5 || !DATE_RE.test(cols[0])) {
        throw new Error(
          `Invalid row in ${item.folder}/Chart.csv:${idx + 1}: "${line}"`
        );
      }

      const date = cols[0];
      const nextRow = {
        clicks: cols[1],
        impressions: cols[2],
        ctr: cols[3],
        avgPosition: cols[4],
      };

      const existing = master.get(date);
      if (!existing) {
        newlyAddedDates.add(date);
        master.set(date, nextRow);
      } else if (isStaleExport) {
        preservedExistingDates.add(date);
      } else {
        if (
          existing.clicks !== nextRow.clicks ||
          existing.impressions !== nextRow.impressions ||
          existing.ctr !== nextRow.ctr ||
          existing.avgPosition !== nextRow.avgPosition
        ) {
          updatedDates.add(date);
        }
        master.set(date, nextRow);
      }
    }
  }

  const sortedDates = Array.from(master.keys()).sort();
  const outLines = [
    CSV_HEADER,
    ...sortedDates.map((d) => {
      const r = master.get(d);
      return `${d},${r.clicks},${r.impressions},${r.ctr},${r.avgPosition}`;
    }),
  ];
  fs.writeFileSync(MASTER_CSV, outLines.join("\n") + "\n", "utf8");

  for (const item of classified) {
    fs.renameSync(
      path.join(ROOT, item.folder),
      path.join(ARCHIVE_ROOT, item.subDir, item.folder)
    );
  }

  const missingDays = findMissingCalendarDays(sortedDates);
  console.log(`[gsc:ingest] Processed & archived ${classified.length} folder(s):`);
  for (const item of classified) {
    console.log(
      `  - ${item.folder} -> _archive/gsc_raw/${item.subDir}/${item.folder}`
    );
  }
  console.log(
    `[gsc:ingest] Master CSV: ${rowsBefore} -> ${sortedDates.length} rows (${newlyAddedDates.size} new, ${updatedDates.size} updated, ${preservedExistingDates.size} newer existing preserved).`
  );
  console.log(
    `[gsc:ingest] Date span: ${sortedDates[0]} -> ${sortedDates[sortedDates.length - 1]} | Missing calendar days: ${missingDays.length}`
  );
}

main();
