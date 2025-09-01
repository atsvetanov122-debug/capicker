# AutoParts Picker — Cloudflare Pages (No CLI)

This repo is ready to deploy **without any CLI** using **Cloudflare Pages + Functions**.
It serves a static frontend and proxies eBay's Finding API through a serverless function
so your API key stays hidden.

## Deploy (no CLI)

1. Create a **new GitHub repo** (empty).
2. Upload the files in this folder (drag & drop). The `functions/` directory must be in the repo root.
3. In **Cloudflare Dashboard → Pages → Create a project → Connect to Git**, pick your repo.
   - Framework preset: **None**
   - Build command: *(leave empty)*
   - Build output dir: `/` *(root)*
4. After the first build finishes, open your Pages project → **Settings → Environment Variables** and add:
   - `EBAY_APP_ID` = your production eBay App ID (keep it secret).
   Save for both Production and Preview.
5. Open **Functions** tab and confirm `functions/api.js` was detected.
6. Visit your site at `https://<project>.pages.dev` (or add a **custom domain** in the Custom Domains tab).

## Local file map

- `index.html` – Category grid + quick search.
- `listing.html` – Result list with filters.
- `listing.js` – Frontend calls `/api` on the same origin.
- `styles.css` – Minimal styling.
- `functions/api.js` – Cloudflare Pages Function proxy to eBay's Finding API.
