#!/usr/bin/env node
/**
 * Encrypts private_src/index.html + private_src/app.js into encrypted_payload.json
 * using PBKDF2-SHA256 (250,000 iterations) + AES-256-GCM (Web Crypto compatible).
 *
 * Usage:
 *   SITE_USER="YourUsername" SITE_PASS="YourPassword" node scripts/encrypt_site.mjs
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const srcHtmlPath = path.join(rootDir, "private_src", "index.html");
const srcAppPath = path.join(rootDir, "private_src", "app.js");
const outPath = path.join(rootDir, "encrypted_payload.json");

const username = (process.env.SITE_USER || "").trim().toLowerCase();
const password = process.env.SITE_PASS || "";

if (!username || !password) {
  console.error("Error: Provide SITE_USER and SITE_PASS environment variables.");
  console.error('Example: SITE_USER="YourUsername" SITE_PASS="YourPassword" node scripts/encrypt_site.mjs');
  process.exit(1);
}

const fullHtml = fs.readFileSync(srcHtmlPath, "utf8");
const appScript = fs.readFileSync(srcAppPath, "utf8");

const titleMatch = fullHtml.match(/<title>([\s\S]*?)<\/title>/i);
const title = titleMatch ? titleMatch[1].trim() : "2026 Family Christmas Markets Guide";

const bodyMatch = fullHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (!bodyMatch) {
  console.error("Error: Could not find <body>...</body> in private_src/index.html");
  process.exit(1);
}

// Strip external Leaflet & app.js script tags from bodyHtml (shell loads Leaflet, auth.js runs appScript)
const bodyHtml = bodyMatch[1]
  .replace(/<script\s+src="https:\/\/unpkg\.com\/leaflet[^>]*><\/script>\s*/gi, "")
  .replace(/<script\s+src="app\.js"[^>]*><\/script>\s*/gi, "")
  .trim();

const plaintext = Buffer.from(
  JSON.stringify({
    version: 1,
    title,
    bodyHtml,
    appScript
  }),
  "utf8"
);

const iterations = 250000;
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const secretMaterial = `${username}:${password}`;
const key = crypto.pbkdf2Sync(secretMaterial, salt, iterations, 32, "sha256");

const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
const encrypted = Buffer.concat([cipher.update(plaintext), cipher.final()]);
const authTag = cipher.getAuthTag();
// Web Crypto AES-GCM expects ciphertext || authTag (last 16 bytes)
const combinedCiphertext = Buffer.concat([encrypted, authTag]);

// Round-trip self-check
const decipher = crypto.createDecipheriv("aes-256-gcm", key, iv);
decipher.setAuthTag(authTag);
const roundTrip = Buffer.concat([decipher.update(encrypted), decipher.final()]);
if (!roundTrip.equals(plaintext)) {
  throw new Error("Round-trip encryption verification failed!");
}

const output = {
  v: 1,
  kdf: "PBKDF2-SHA256",
  iterations,
  cipher: "AES-256-GCM",
  salt: salt.toString("base64"),
  iv: iv.toString("base64"),
  data: combinedCiphertext.toString("base64"),
  updatedAt: new Date().toISOString()
};

fs.writeFileSync(outPath, JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`PASS: Encrypted ${plaintext.length} bytes into ${path.relative(rootDir, outPath)} (${combinedCiphertext.length} bytes ciphertext, ${iterations} PBKDF2 iterations).`);
