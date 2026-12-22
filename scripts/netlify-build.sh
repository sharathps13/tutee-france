#!/bin/sh
# Netlify build step for this static site (netlify.toml: [build] command).
#
# Netlify runs this on its own copy of the repository just before publishing,
# so nothing here changes the files in Git. It does five things:
#
#   0. Builds the UAE version of the page, ae.html (served at /ae), from index.html with
#      scripts/build-regions.mjs (the UAE wording is in scripts/region-ae.mjs).
#      netlify.toml sends visitors in the UAE to /ae; everyone else gets
#      index.html, the India version, at /.
#   1. Fills in absolute URLs. The canonical link, og:url, og:image and the
#      JSON-LD need the site's full address, which the repository doesn't know.
#      In the HTML those tags sit inside comments that start with "seo:abs"
#      and use the placeholder {{SITE}}. This script turns each comment into the
#      real tag. The address comes from SITE_URL if it is set in Netlify's
#      environment variables, otherwise from Netlify's own URL (the primary
#      custom domain, or the .netlify.app address if there is none).
#   2. Writes sitemap.xml and adds its address to robots.txt.
#   3. Marks deploy previews and branch deploys noindex, so test copies never
#      compete with the live page in search results.
#   4. Removes working folders that aren't part of the site from the publish
#      folder.
#
# It never fails a deploy. If the address is missing or malformed it logs a
# warning and leaves the commented-out tags as they are, which is harmless.

set -u

# Pages that get the absolute URLs and the preview noindex. ae.html is the UAE
# version of the page (/ae); it shares the India page's canonical, so it is not in the sitemap.
PAGES="index.html ae.html"
# Public paths for sitemap.xml.
PATHS="/"

log() { echo "[seo] $*"; }

SITE="${SITE_URL:-${URL:-}}"
SITE="${SITE%/}"
CTX="${CONTEXT:-production}"
log "context=$CTX site=${SITE:-<not set>}"

# 4. Working folders (names with spaces can't be blocked with a redirect rule).
for d in "Claude outputs" "assets/img/photos/Claude outputs" "Start Local Server.command"; do
  if [ -e "$d" ]; then rm -rf "$d" && log "removed from publish folder: $d"; fi
done

# 0. The UAE version. If Node is missing or the script fails, a copy of the India
# page stands in, so visitors in the UAE never get a 404.
if node scripts/build-regions.mjs; then :; else
  cp index.html ae.html && log "WARNING: UAE page not built; ae.html is a copy of index.html"
fi

# 3. Non-production deploys: noindex every page.
if [ "$CTX" != "production" ]; then
  for f in $PAGES 404.html; do
    [ -f "$f" ] && sed -i 's|<meta name="robots" content="[^"]*">|<meta name="robots" content="noindex,nofollow">|' "$f"
  done
  log "non-production deploy: pages set to noindex"
fi

# Only an https origin with no path, query or special characters is accepted.
if ! printf '%s' "$SITE" | grep -Eq '^https://[A-Za-z0-9.-]+(:[0-9]+)?$'; then
  log "WARNING: no usable site address (set SITE_URL, e.g. https://france.example.com)."
  log "canonical, og:url, og:image, JSON-LD and sitemap were left out."
  exit 0
fi

# 1. Activate the absolute-URL tags.
for f in $PAGES; do
  [ -f "$f" ] || continue
  sed -i -e 's|<!--seo:abs \(.*\) -->|\1|' -e "s|{{SITE}}|$SITE|g" "$f"
  log "absolute URLs filled in: $f"
done

# 2. sitemap.xml (production only) and its robots.txt line.
if [ "$CTX" = "production" ]; then
  {
    echo '<?xml version="1.0" encoding="UTF-8"?>'
    echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    for p in $PATHS; do echo "  <url><loc>$SITE$p</loc></url>"; done
    echo '</urlset>'
  } > sitemap.xml
  log "sitemap.xml written"
  if [ -f robots.txt ] && ! grep -q '^Sitemap:' robots.txt; then
    printf '\nSitemap: %s/sitemap.xml\n' "$SITE" >> robots.txt
    log "robots.txt: Sitemap line added"
  fi
fi

exit 0
