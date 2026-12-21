# Tutee Connect — France landing page

The redesigned France page (v62, November 2026), with:

- **Tutee AI**: answers from the page's own facts, offline and instant.
- **Live news bar**: France study news.
- **Glass header** and a phone-first layout with a bottom action bar (Tutee AI, Free consultation, WhatsApp).
- **Lead form**: saves to the **France Leads** tab of the Website Leads Google Sheet and emails business@tuteeconnect.com.

## Files

```
index.html                     the landing page (plain HTML, no build step)
img/                           hero photos, section photos, header logo
assets/js/fr-boot.js           runs first: theme, hero photo, explorer-tab state
assets/js/fr-main.js           page interactions, university explorer, lead form
assets/js/fr-ai.js             Tutee AI (local knowledge engine)
assets/js/fr-news.js           live news bar + "All updates" panel
netlify/functions/enquiry.mjs  POST /api/enquiry → Apps Script (Sheets + email)
netlify/functions/reviews.mjs  GET /api/reviews → Google Places API (New) reviews
netlify.toml                   publish settings, 404 rules, security headers
apps-script/Code.gs            the Website Leads Apps Script, with France added
apps-script/README.md          lead setup, step by step
```

Every script is a same-origin file, because the Content-Security-Policy in `netlify.toml` allows no inline scripts. Keep it that way: an inline `<script>` added to `index.html` will be blocked on Netlify.

## How a lead travels

```
form (index.html) → POST /api/enquiry (Netlify function, adds the France token)
  → Apps Script web app → row in "France Leads" + email to business@tuteeconnect.com
```

The browser never sees the Apps Script URL or the token. They are Netlify environment variables:

| Variable | Value |
|---|---|
| `APPS_SCRIPT_URL` | The Website Leads web-app URL ending in `/exec` |
| `APPS_SCRIPT_TOKEN` | The France token saved with `setFranceToken()` |
| `ALLOWED_ORIGINS` | Optional: the site's own address |

Open `https://<your-site>/api/enquiry` in a browser to check them. It reports whether each variable is set, never its value.

## Google reviews (Student stories)

The Student stories section shows the Google rating, review count and up to five
reviews of **Tutee Connect, Virugambakkam, Chennai** (place ID
`ChIJOxwotmdnUjoR06L5SokJzKc`), fetched live from Places API (New) by
`netlify/functions/reviews.mjs` once per page visit. Nothing is stored or cached, as
Google's Places policies require, and the reply is checked against the business name
and Chennai 600092 address before anything is shown.

| Variable | Value |
|---|---|
| `GOOGLE_PLACES_API_KEY` | A Google Cloud API key restricted to **Places API (New)** |

Without the key, or if Google is unavailable, the section shows only a link to the
Google Maps listing: no sample reviews and no hardcoded rating. Check the key with
`https://<your-site>/api/reviews?check=1` (it says `set` or `missing`, never the value).

## Search, social and security setup

- **Absolute URLs are filled in at deploy time.** The canonical link, `og:url`, `og:image`,
  `twitter:image` and the JSON-LD block sit in `index.html` inside `<!--seo:abs … -->`
  comments with a `{{SITE}}` placeholder. `scripts/netlify-build.sh` (the Netlify build
  command) turns them into real tags using `SITE_URL` if you set it in Netlify, otherwise
  Netlify's `URL` (the primary domain). It also writes `sitemap.xml`, adds the `Sitemap:`
  line to `robots.txt`, and sets deploy previews and branch deploys to `noindex`. If no
  address is available it leaves the comments alone and the deploy still succeeds.
- **Set `SITE_URL`** (for example `https://france.tuteeconnect.com`, no trailing slash) once
  the final domain is decided, so the canonical never points at the `.netlify.app` address.
- **Social image:** `img/og-study-in-france.jpg` (1200×630, from the CC0 night hero).
- **Internal files are hidden:** `netlify.toml` returns 404 for `README.md`, `apps-script/`,
  `netlify/`, `scripts/`, `serve.py` and the dotfiles, which Netlify would otherwise publish.
- **Rate limit:** the function declares `/api/enquiry` itself (`export const config` in
  `enquiry.mjs`) with a limit of 10 requests a minute per visitor (Netlify returns 429
  above that). The committed version had no limit, and the function also answered at
  `/.netlify/functions/enquiry`; with its own path it no longer does. Don't add an
  `/api/enquiry` rewrite back: a forced rule would point at that removed address and every
  enquiry would 404. Ship `netlify.toml` and `enquiry.mjs` in the same commit. Any other
  spelling of the path (`/API/enquiry`, `/api/enquiry/`) gets a 404 from the function
  itself, so it can't be used to get around the limit. Check the 429 and that 404 on a
  Deploy Preview.
- **Legacy page:** `/universities.html` is served with `X-Robots-Tag: noindex, follow`.
- **404 page:** `404.html`, served by Netlify with a 404 status for any missing path.
- **Runtime and URLs:** `netlify.toml` pins Node 24 for the build and the function (Node 20
  reached end-of-life in April 2026, Node 22 does in April 2027) and turns Pretty URLs off,
  so Netlify serves links exactly as written (`.html`), matching the canonical URLs and the
  sitemap.
- **CSP:** `connect-src` is `'self'` only. The Supabase project the legacy `universities.html`
  used to read no longer exists (its address doesn't resolve), so the page shows its bundled
  list and no longer loads `supabase-config.js` or `supabase-data.js`.

## Local preview

Run `python3 serve.py`, or double-click **Start Local Server.command**. The page works locally, but the form needs the Netlify function. To test the whole lead path on your machine, run `netlify dev` with the variables in a local `.env` file. Don't commit that file.

## Older files

`universities.html`, `assets/css/*`, `assets/js/main.js`, `enhance.js`, `services-data.js`, `universities-data.js` and the `supabase-*` files come from the previous version of this site. The new `index.html` doesn't use or link to them. `universities.html` is still published at `/universities.html` until you remove it.

The previous enquiry function (Resend email plus Supabase) was replaced by the Apps Script version. It is still in Git history if you need it back.

## Google reviews ("What students say about Tutee Connect")

The reviews section shows real Google reviews of **Tutee Connect, Virugambakkam, Chennai** (Place ID `ChIJOxwotmdnUjoR06L5SokJzKc`). They are fetched at run time, one request per page view, so new reviews appear without a rebuild.

Shared files, identical in every country repository (France, Mauritius, Australia, Malaysia). Change one, then copy it to the others:

- `netlify/functions/reviews.mjs`: serves `GET /api/reviews`.
  - Calls Google Places API (New) Place Details server-side.
  - Checks the business name and address before anything is shown.
  - Returns the rating, the total review count and up to five reviews in Google's order (relevance).
  - Every response is `Cache-Control: no-store`, so nothing is stored. `?place=<Place ID>` picks the listing; only IDs in `PLACES` are served.
  - `GET /api/reviews?check=1` reports whether the key is set, never its value.
- `assets/js/tc-reviews.js` and `assets/css/tc-reviews.css`: the shared component.
  - It loads the data and draws the rating summary, the "Sorted by relevance" line and the "Read all reviews on Google Maps" link.
  - It draws the stars, dates, author photo and profile link, the review links and "Read more".
  - If the API is unavailable, it shows a plain Google Maps link instead.
  - The page's own script draws the cards in its own design.

The section is marked with `data-tc-reviews`, once per page. Its `data-place-id` attribute chooses the listing. For a branch page, add the branch's Place ID and expected name and address to `PLACES` in `reviews.mjs`, then set it on that page.

**Setup (Netlify):**

1. In Google Cloud, enable **Places API (New)** with billing on.
2. Create an API key restricted to Places API (New).
3. In Netlify, open **Site configuration → Environment variables** and add `GOOGLE_PLACES_API_KEY`. Alternatively, add it once at team level and share it with these sites.
4. Redeploy.

Never put the key in the repository or in browser code.
