#!/usr/bin/env node
/**
 * GSC Daily Telemetry Ingest & Archive Script
 *
 * Reads `docs/gsc_master_daily_scores.csv`, folds daily rows from root
 * `ftsynergist.com-Performance-on-Search-*` export folders (`Chart.csv`),
 * writes the sorted master CSV back, and moves processed folders into
 * `_archive/gsc_raw/`.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MASTER_CSV = path.join(ROOT, "docs", "gsc_master_daily_scores.csv");
const ARCHIVE_DIR = path.join(ROOT, "_archive", "gsc_raw");
const FOLDER_PREFIX = "ftsynergist.com-Performance-on-Search-";
const CSV_HEADER = "Date,Clicks,Impressions,CTR,Avg_Position";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const filterArg = process.argv.find((arg) => arg.startsWith("--filter="));
const filterText = filterArg ? filterArg.slice("--filter=".length) : null;

function parseMasterCsv(filePath) {
  const map = new Map();
  if (!fs.existsSync(filePath)) return map;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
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
  if (/7_days/i.test(folderName)) return 3;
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
  const folders = findRootExportFolders();

  if (folders.length === 0) {
    console.log(
      filterText
        ? `[gsc:ingest] No root folders matched --filter=${filterText}. Nothing to do.`
        : "[gsc:ingest] No root GSC export folders found. Nothing to do."
    );
    return;
  }

  fs.mkdirSync(ARCHIVE_DIR, { recursive: true });

  // Validate destination archive collisions upfront before mutating anything
  for (const folder of folders) {
    const dest = path.join(ARCHIVE_DIR, folder);
    if (fs.existsSync(dest)) {
      throw new Error(
        `Archive destination already exists: ${path.relative(ROOT, dest)}`
      );
    }
  }

  const newlyAddedDates = new Set();
  const updatedDates = new Set();
  const batchSeen = new Map();

  for (const folder of folders) {
    const folderPath = path.join(ROOT, folder);
    const chartPath = path.join(folderPath, "Chart.csv");

    if (!fs.existsSync(chartPath)) {
      console.log(`[gsc:ingest] Skipping CSV merge for ${folder} (no Chart.csv); archiving.`);
      continue;
    }

    const lines = fs.readFileSync(chartPath, "utf8").split(/\r?\n/);
    const header = (lines[0] || "").trim();
    if (header !== "Date,Clicks,Impressions,CTR,Position") {
      throw new Error(`Unexpected Chart.csv header in ${folder}: "${header}"`);
    }

    for (let idx = 1; idx < lines.length; idx++) {
      const line = lines[idx].trim();
      if (!line) continue;
      const cols = line.split(",");
      if (cols.length < 5 || !DATE_RE.test(cols[0])) {
        throw new Error(`Invalid row in ${folder}/Chart.csv:${idx + 1}: "${line}"`);
      }

      const date = cols[0];
      const nextRow = {
        clicks: cols[1],
        impressions: cols[2],
        ctr: cols[3],
        avgPosition: cols[4],
      };

      const prevInBatch = batchSeen.get(date);
      if (
        prevInBatch &&
        (prevInBatch.row.clicks !== nextRow.clicks ||
          prevInBatch.row.impressions !== nextRow.impressions ||
          prevInBatch.row.ctr !== nextRow.ctr ||
          prevInBatch.row.avgPosition !== nextRow.avgPosition)
      ) {
        console.warn(
          `[gsc:ingest] Metric variance within batch for ${date}: ${prevInBatch.folder} (${JSON.stringify(prevInBatch.row)}) -> ${folder} (${JSON.stringify(nextRow)})`
        );
      }
      batchSeen.set(date, { folder, row: nextRow });

      const existing = master.get(date);
      if (!existing) {
        newlyAddedDates.add(date);
      } else if (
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

  const sortedDates = Array.from(master.keys()).sort();
  const outLines = [
    CSV_HEADER,
    ...sortedDates.map((d) => {
      const r = master.get(d);
      return `${d},${r.clicks},${r.impressions},${r.ctr},${r.avgPosition}`;
    }),
  ];
  fs.writeFileSync(MASTER_CSV, outLines.join("\n") + "\n", "utf8");

  for (const folder of folders) {
    fs.renameSync(path.join(ROOT, folder), path.join(ARCHIVE_DIR, folder));
  }

  const missingDays = findMissingCalendarDays(sortedDates);
  console.log(`[gsc:ingest] Processed & archived ${folders.length} folder(s):`);
  for (const f of folders) console.log(`  - ${f} -> _archive/gsc_raw/${f}`);
  console.log(
    `[gsc:ingest] Master CSV: ${rowsBefore} -> ${sortedDates.length} rows (${newlyAddedDates.size} new dates added, ${updatedDates.size} existing dates updated).`
  );
  console.log(
    `[gsc:ingest] Date span: ${sortedDates[0]} -> ${sortedDates[sortedDates.length - 1]} | Missing calendar days: ${missingDays.length}`
  );
  if (missingDays.length > 0) {
    console.log(`[gsc:ingest] Missing dates: ${missingDays.join(", ")}`);
  }
}

main();
