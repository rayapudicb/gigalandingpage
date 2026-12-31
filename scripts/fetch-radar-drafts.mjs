#!/usr/bin/env node
/**
 * Pulls candidate Industry Radar links from curated public RSS/Atom feeds
 * into `src/data/radar-drafts.json` for human review.
 *
 * Nothing fetched here goes live automatically — review each draft, write
 * `whyItMatters` + `gigaopsAngle`, and promote approved entries into
 * `src/data/radarData.ts`.
 *
 * Usage: npm run radar:fetch
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const FEEDS_PATH = path.join(ROOT, "src/data/radar-feeds.json");
const RADAR_DATA_PATH = path.join(ROOT, "src/data/radarData.ts");
const DRAFTS_OUT_PATH = path.join(ROOT, "src/data/radar-drafts.json");

function decodeEntities(str) {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .trim();
}

function stripTags(str) {
  return decodeEntities(str).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function extractTag(block, tag) {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, "i");
  const m = block.match(re);
  return m ? decodeEntities(m[1]) : "";
}

function extractLink(block) {
  const atomHref = block.match(/<link[^>]+href=["']([^"']+)["'][^>]*\/?>/i);
  if (atomHref) return decodeEntities(atomHref[1]);
  return extractTag(block, "link");
}

function parseEntries(xml) {
  const items = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/gi) || [];
  const entryMatches = xml.match(/<entry[\s\S]*?<\/entry>/gi) || [];
  for (const block of [...itemMatches, ...entryMatches]) {
    const title = stripTags(extractTag(block, "title"));
    const url = extractLink(block);
    const published =
      extractTag(block, "pubDate") ||
      extractTag(block, "published") ||
      extractTag(block, "updated");
    const summary = stripTags(
      extractTag(block, "description") ||
        extractTag(block, "media:description") ||
        extractTag(block, "summary")
    ).slice(0, 260);
    if (title && url) {
      items.push({ title, url, published, summary });
    }
  }
  return items;
}

function getExistingUrls() {
  const src = fs.readFileSync(RADAR_DATA_PATH, "utf8");
  const urls = new Set();
  for (const m of src.matchAll(/url:\s*"([^"]+)"/g)) {
    urls.add(m[1]);
  }
  return urls;
}

function matchesKeywords(entry, keywords) {
  const haystack = `${entry.title} ${entry.summary}`.toLowerCase();
  return keywords.some((kw) => haystack.includes(kw.toLowerCase()));
}

async function main() {
  const config = JSON.parse(fs.readFileSync(FEEDS_PATH, "utf8"));
  const existingUrls = getExistingUrls();
  const drafts = [];
  const seen = new Set(existingUrls);

  for (const feed of config.feeds) {
    try {
      const res = await fetch(feed.url, {
        headers: { "User-Agent": "GigaSysRadarCollector/1.0" },
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.warn(`[skip] ${feed.name}: HTTP ${res.status}`);
        continue;
      }
      const xml = await res.text();
      const entries = parseEntries(xml);
      let added = 0;
      for (const entry of entries) {
        if (seen.has(entry.url)) continue;
        if (!matchesKeywords(entry, config.keywords)) continue;
        const ytMatch = entry.url.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
        drafts.push({
          status: "draft",
          sector: feed.sector,
          formatGroup: feed.formatGroup,
          source: feed.name,
          title: entry.title,
          url: entry.url,
          ...(ytMatch ? { youtubeId: ytMatch[1] } : {}),
          published: entry.published || null,
          sourceSnippet: entry.summary,
          whyItMatters: "",
          gigaopsAngle: "",
        });
        seen.add(entry.url);
        added++;
        if (added >= 5) break;
      }
      console.log(`[ok] ${feed.name}: ${added} draft(s)`);
    } catch (err) {
      console.warn(`[err] ${feed.name}: ${err.message}`);
    }
  }

  fs.writeFileSync(
    DRAFTS_OUT_PATH,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        note: "Drafts only — review, fill whyItMatters/gigaopsAngle, and move approved entries to src/data/radarData.ts.",
        drafts,
      },
      null,
      2
    ) + "\n"
  );
  console.log(`\nWrote ${drafts.length} draft item(s) to src/data/radar-drafts.json`);
}

main();
