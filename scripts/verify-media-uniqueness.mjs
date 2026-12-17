import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");
const manifestPath = path.join(dataDir, "media-manifest.json");

if (!fs.existsSync(manifestPath)) {
  console.error("Missing src/data/media-manifest.json");
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf-8"));
const videoAssets = new Map();
const imageAssets = new Map();

for (const [slot, meta] of Object.entries(manifest.videos || {})) {
  const fullPath = path.join(root, "public", meta.src.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing video file for slot ${slot}: ${fullPath}`);
    process.exit(1);
  }
  if (videoAssets.has(meta.sha256)) {
    console.error(`Duplicate video hash for ${slot} and ${videoAssets.get(meta.sha256)}`);
    process.exit(1);
  }
  videoAssets.set(meta.sha256, slot);
}

for (const [slot, meta] of Object.entries(manifest.images || {})) {
  const fullPath = path.join(root, "public", meta.src.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    console.error(`Missing image file for slot ${slot}: ${fullPath}`);
    process.exit(1);
  }
  if (imageAssets.has(meta.sha256)) {
    console.error(`Duplicate image hash for ${slot} and ${imageAssets.get(meta.sha256)}`);
    process.exit(1);
  }
  imageAssets.set(meta.sha256, slot);
}

// Verify all references in src/app and src/data never share a single video/image slot across routes
const seenSlotsAcrossApp = new Map();
function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) scanDir(p);
    else if (/\.(ts|tsx)$/.test(entry.name)) {
      const content = fs.readFileSync(p, "utf-8");
      const matches = content.matchAll(/["'`](\/media\/(?:videos|images)\/[a-zA-Z0-9._-]+)["'`]/g);
      for (const m of matches) {
        const assetPath = m[1];
        if (!seenSlotsAcrossApp.has(assetPath)) {
          seenSlotsAcrossApp.set(assetPath, new Set());
        }
        seenSlotsAcrossApp.get(assetPath).add(path.relative(root, p));
      }
    }
  }
}

scanDir(path.join(root, "src"));
let duplicates = 0;
for (const [asset, files] of seenSlotsAcrossApp.entries()) {
  if (files.size > 1) {
    console.error(`Media asset reused across multiple files: ${asset} -> ${[...files].join(", ")}`);
    duplicates++;
  }
}

if (duplicates > 0) {
  process.exit(1);
}

console.log(
  `Verified ${videoAssets.size} unique videos and ${imageAssets.size} unique images. Zero cross-page asset reuse.`
);
