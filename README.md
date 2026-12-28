# Muhammad Arsalan Khan — Personal Website

Personal portfolio for **Muhammad Arsalan Khan**, Branch Service Officer at UBL (United Bank Limited).

Live site (GitHub Pages): https://m-arsalan-khan.github.io/
LinkedIn: https://www.linkedin.com/in/muhammad-arsalan-khan-bb4686228/
Project: https://github.com/M-Arsalan-Khan/banking-data-privacy-toolkit

## How to publish this site for free (GitHub Pages)

1. On GitHub, create a NEW **public** repository named exactly:
   `M-Arsalan-Khan.github.io`
2. Do NOT tick "Add a README" / ".gitignore" / license (this project already has its own files).
   Create -> Upload files -> drag ALL files from this folder (including the `images/` folder — drag the parent folder itself, or select everything inside it).
3. Commit message: `Publish personal website` -> Commit changes.
4. Wait 1-2 minutes, then open: https://m-arsalan-khan.github.io/

That exact repo name is what makes GitHub publish it automatically — no Settings step needed.

## Files

- `index.html` — page content + SEO meta + structured data (JSON-LD)
- `styles.css` — all styling (no external fonts/requests, fast)
- `script.js` — mobile menu + footer year
- `images/` — profile photo, icons, favicon, Open Graph image
- `robots.txt`, `sitemap.xml` — for Google indexing
- `site.webmanifest`, `404.html`, `.nojekyll`

## After publishing

1. In Google Search Console (search.google.com/search-console), add the property `m-arsalan-khan.github.io` and submit `sitemap.xml`.
2. Add this website URL to:
   - GitHub profile (Website field / pin this repo)
   - LinkedIn Contact info (Websites) + Featured section
   - Banking Data Privacy Toolkit repo About -> Website
3. Test sharing the link on LinkedIn/WhatsApp — the preview image/title should appear automatically (Open Graph).

## Updating the site

Edit `index.html` text, then re-upload the changed file on GitHub (open file -> pencil -> commit),
or push with Git: `git add . && git commit -m "Update website" && git push`.

Copyright (c) 2026 Muhammad Arsalan Khan
