# 2026 Family Travel Companion (Encrypted)

This GitHub Pages site (`https://jasmah.github.io/christmas_market_2026/`) is protected with a client-side **AES-256-GCM** encrypted login gate (`PBKDF2-SHA256`, 250,000 iterations).

## Updating the Encrypted Site Locally

Editable source files live locally in `private_src/` (ignored by `.gitignore` and never committed to GitHub):

1. Edit `private_src/index.html` or `private_src/app.js`.
2. Validate the unencrypted source:
   ```bash
   python3 scripts/travel_review/validate.py --root private_src
   ```
3. Re-encrypt `encrypted_payload.json` with your family credentials:
   ```bash
   SITE_USER='YourUsername' SITE_PASS='YourPassword' node scripts/encrypt_site.mjs
   ```
4. Commit and push `encrypted_payload.json` (and any changes to `styles.css` or `auth.js`) to `main`.
