// Uploads every .mp4 in public/videos to Cloudinary and writes data/videoUrls.json.
// Usage: node --env-file=.env.local scripts/upload-videos.mjs
import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const { CLOUDINARY_CLOUD_NAME: cloud, CLOUDINARY_API_KEY: key, CLOUDINARY_API_SECRET: secret } = process.env;
if (!cloud || !key || !secret) throw new Error("Set CLOUDINARY_* in .env.local");

const root = "public/videos";
const files = (dir) =>
  readdirSync(dir).flatMap((n) => {
    const p = path.join(dir, n);
    return statSync(p).isDirectory() ? files(p) : p.endsWith(".mp4") ? [p] : [];
  });

const urls = {};
for (const file of files(root)) {
  const rel = "/" + file.split(path.sep).join("/").replace(/^public\//, ""); // e.g. /videos/home-hero.mp4
  const publicId = "mirissa" + rel.replace(/\.mp4$/, "");
  const timestamp = Math.floor(Date.now() / 1000);
  const toSign = `overwrite=true&public_id=${publicId}&timestamp=${timestamp}`;
  const signature = createHash("sha1").update(toSign + secret).digest("hex");
  const form = new FormData();
  form.set("file", new Blob([readFileSync(file)]), path.basename(file));
  form.set("api_key", key);
  form.set("timestamp", String(timestamp));
  form.set("public_id", publicId);
  form.set("overwrite", "true");
  form.set("signature", signature);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/video/upload`, { method: "POST", body: form });
  const json = await res.json();
  if (!res.ok) throw new Error(`${file}: ${json.error?.message ?? res.status}`);
  urls[rel] = json.secure_url;
  console.log("uploaded", rel, "→", json.secure_url);
}
writeFileSync("data/videoUrls.json", JSON.stringify(urls, null, 2) + "\n");
console.log(`\n${Object.keys(urls).length} videos uploaded; URLs saved to data/videoUrls.json`);
