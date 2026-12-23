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
assets/js/fr-boot.js           runs first: theme, hero photo, explorer-tab state, India/UAE switch cookie
scripts/region-ae.mjs          the UAE version's wording (see "India and UAE versions")
assets/js/fr-main.js           page interactions, university explorer, lead form
assets/js/fr-ai.js             Tutee AI (local knowledge engine)
assets/js/fr-news.js           live news bar + "All updates" panel
assets/js/fr-leave.js          the "Wait! Are you sure you want to go?" card
assets/fonts/                  Fraunces and Quicksand (self-hosted, so no request to Google Fonts)
netlify/functions/enquiry.mjs  POST /api/enquiry → Apps Script (Sheets + email)
netlify/functions/reviews.mjs  GET /api/reviews → Google Places API (New) reviews
netlify.toml                   publish settings, 404 rules, security headers
apps-script/Code.gs            the Website Leads Apps Script, with France added
apps-script/README.md          lead setup, step by step
```

Every script is a same-origin file, because the Content-Security-Policy in `netlify.toml` allows no inline scripts. Keep it that way: an inline `<script>` added to `index.html` will be blocked on Netlify.

## India and UAE versions

There are two versions of the page, with the same scheme as the Ireland site (irelandtutee.netlify.app):

- **`/`** is the India version (`index.html`). India and every other country see it.
- **`/ae`** is the UAE version (`ae.html`). Visitors in the UAE who open `/` are sent to `/ae`; nobody is sent away from `/ae`.


- **How it works:** on every deploy, `scripts/netlify-build.sh` runs `scripts/build-regions.mjs`, which copies `index.html` to `ae.html` and swaps in the UAE wording from `scripts/region-ae.mjs`. Rules in `netlify.toml` send visitors whose IP address is in the UAE (`Country = ["AE"]`) from `/` to `/ae`. The old address `/index-ae.html` redirects to `/ae`.
- **Manual switch (since v83):** the footer (every screen size) and the phone menu show "In the UAE? See our UAE page" on the India page and "Not in the UAE? See our India page" on the UAE page. `[data-region-only]` decides which line shows.
  - A click remembers the choice for 180 days in a cookie, `tc_uae` or `tc_india`, set by `assets/js/fr-boot.js`.
  - The `netlify.toml` rules read the cookie before the country, so a visitor in the UAE who picks the India page stays on it, and anyone who picked the UAE page is sent to `/ae` when they open `/`.
- **What changes for the UAE:**
  - Dubai office, number and WhatsApp first.
  - Campus France UAE deadlines and steps, ending with the visa at VFS Global Abu Dhabi.
  - No Charpak (it is for students in India).
  - Loans described for UAE residents.
  - Stay-back rules by passport.
  - The form starts at +971 and the journey card at Dubai.
- **Scripts:** the scripts read `data-region="ae"` on `<html>` for their own UAE text, in `fr-main.js` (steps, FAQ chat, phone code, WhatsApp), `fr-ai.js` (Tutee AI) and `fr-news.js` (no India-only news).
- **Editing:** when you change a sentence that has a UAE version, change it in `scripts/region-ae.mjs` too. The Netlify build log lists any India text it could no longer find (`[region] UAE: India text not found…`). Nothing breaks if it can't: that sentence simply stays in its India wording.
- **Preview the UAE page:** open `/ae` on the live site, or run `node scripts/build-regions.mjs` locally and open `ae.html`.

## Performance (v76)

The page is tuned for fast loading and smooth scrolling. Keep these in mind when editing:

- **Fonts** are self-hosted in `assets/fonts/`. The three files the first screen needs are preloaded in `<head>`.
- **Photos** come in several widths (`img/hero-day-800/1200/1600/2048/3155.webp` and so on). Each `srcset` lets phones download a small file. The night photo loads only after the page has loaded, or when someone switches to dark mode.
- **Section background photos** (Why France, What we do, footer) start loading after the page has loaded. `fr-boot.js` adds the `lzbg` class and `fr-main.js` adds `bgr` to each section.
- **Below-the-fold widgets** start through `lazyRun()` in `fr-main.js`, one widget per task. Each one starts shortly before its section scrolls into view, or when the page is idle.
  - A widget that sets its section's height is started straight away, so anchor links (`#faq`, `#enquire`) land in the right place.
  - The passport's first stage is written into the HTML for the same reason.
- **Off-screen sections pause their animations** (`.off0` and `.is-off`).
- **Unused CSS was removed** in v76. If you bring back an old component, bring back its CSS too.

## Phone layout (v78)

The client chose the phone layout per section in December 2026. These rules apply only up to 700 px wide; the bottom bar and menu up to 767 px. Desktop and tablet are unchanged. The CSS is the "v78 phone layouts" block at the end of the main `<style>` in `index.html`.

- **Header:** logo and menu only. Dark mode is a button in the menu.
- **Bottom bar:** WhatsApp and "France profile review". Tutee AI is in the menu. Since v82 the "France profile review" button uses the logo's red (#8C0304, darker #6F1010 when pressed) with white text.
- **Hero (since v85, a minimal version modelled on the Ireland page):** the photo shows at the top and the text sits at the bottom over a dark fade. It has the intake line in gold, the headline, one short sentence (`.intro-m`), one full-width button, and three short facts in a row (`.trust-m`: Free profile review, 1,700+ English-taught degrees, 26 top universities). The longer intro, the rotating "Your degree in Paris…" line, the "Explore 26 Top Universities" link, the "Bienvenue!" word and the longer facts (`.trust`) are hidden on phones and stay on larger screens. The CSS is the "v84/v85 phones" block.
- **How it works:** one boarding pass at a time. Swipe it, or use the dots and arrows under it.
- **What we do:** three stage tabs, each listing its services. There's no auto-advance on phones.
- **Funding:** three short stacked cards. The `.fc-sum` sentences are shown only on phones.
- **Pathway (since v81):** five numbered steps in a row and one stage card under them (`.pw-m` in `index.html`). Tap a step, use the arrows, or swipe the card. The card keeps the height of the longest stage, so nothing below it moves. It runs on radio buttons and labels, so it works before `fr-main.js` loads; the script adds swipe and stops the page jumping on a tap. The passport, its photos and the floating documents are hidden on phones and keep working on tablet and desktop. The stage text is written twice, so if a stage changes, update both the `ST` list in `fr-main.js` and `.pw-tl`. (v80 used a full timeline, which the client found too long.)
- **At a glance:** four key facts (`.gl-tiles`) and a "See all 11 facts" button that opens the table.
- **FAQ:** topics with their questions. The quick answers open from "Show 9 more questions".
- **Unchanged:** Why France, Universities, Loan partners, Family, Reviews, Let's begin and the footer keep the November (v59) phone layout.
- **Since v79, on every screen:**
  - Loan partners comes before Funding support.
  - The "All 5 steps / stages in text" and "Family rules … in text" boxes are gone.
- **Since v79, on phones:** section intros are never cut off.
- **Since v80, on every screen:**
  - The review card beside the form in Let's begin is gone.
  - The "Wait! Are you sure you want to go?" card (`fr-leave.js`) shows only when a desktop mouse leaves the page through the top edge, towards the tabs or the close button. It never shows on phones or tablets, or when you switch tabs. Browsers don't tell a page that it's being closed, so this is the closest signal there is.
- **Since v86, on phones:**
  - Sections sit closer together. The cross-fade between sections (`--seam`) is 40 px instead of 72 px, and the lead-in above each section's content is 12 px instead of 24 px (the seam code in `fr-main.js`). The phone page is about 500 px shorter.
- **Since v86, the explorer tab (on every screen):**
  - It opens faster. It no longer loads the hero photo, and the rest of the page stays hidden (`display:none`) until you leave the explorer. Its entrance fade is shorter.
  - On leaving the explorer (Back, Escape, or a card's enquiry button), `endSolo()` shows the page and loads Tutee AI, the news bar and the exit card. Before v86, leaving through Escape or a card's button left a blank page.
  - The small blue dot at the bottom was the empty compare bar (`.tray`) showing through, and it's fixed.
- **Since v87, on phones:**
  - **University postcards:** they're bigger and open out from a narrow fan into a wide spread across the screen when you scroll to them, with one card in front.
    - Swipe sideways, tap a side card or tap a dot to bring another card to the front. Tapping the front card opens it in the explorer.
    - The code is the `.ut-spread` CSS and the v87 block in the fan code in `fr-main.js`, which sets `--fx/--fy/--fr/--fs` on each card. Taps are handled on `touchend` with the card that is really under the finger.
  - **Student stories:** the review wheel is 300 px wide (it was zoomed down to about 190 px), and the page scrolls normally when you touch it. Swiping left or right on the wheel or the review card moves to the next or previous review.
  - **Family baggage carousel:** it's laid out for the phone at full size instead of a 600 px design shrunk to 56–74%. The bags, tags and belt are resized together, and the text is 10–17 px instead of 7–9 px.

- **Since v88:**
  - The "1,700+" Why France card is titled "Courses taught in English" (every screen).
  - On phones, tapping a Why France card (it shows a + badge) opens a popup with its full text (`.wc-pop`, in `fr-main.js`). Close it with ×, a tap outside or Esc.
  - On phones the footer continues the dark "Bienvenue en France" panel in light and dark mode, with no dividing line. The CSS is the "v88 phones" block.

- **Since v89 (every screen):** the footer continues the dark "Bienvenue en France" panel as one section, with no visible join, in light and dark mode. The "Time to find work" card shows "24 months" and the new wording (the UAE page shows "12–24 months").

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
