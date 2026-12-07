# Qazi Hussain Software

Static website, hosted on Cloudflare Pages. No server, no database, no build step.

## Files
- `index.html` – home page: intro, links to every section, how to buy, FAQ and contact
- `about/`, `windows/`, `mobile/`, `books/` – one page each. The Mobile page has two
  sections: **APK downloads** and **Google Play**.
- `styles.css` – design (light and dark mode)
- `site.js` – shared by all pages: dark mode button, phone menu, fade-in effects
- `app.js` – **your apps, books and payment details live here.** Edit the `CATEGORIES` list to add apps, `BOOKS` for books, and the `PAY` list for JazzCash / Easypaisa / bank details.
  For a mobile app, `store: "apk"` puts it under APK downloads; `store: "play"` plus
  `playUrl: "https://play.google.com/store/apps/details?id=..."` puts it under Google Play.
- `_headers` – security headers Cloudflare adds to every page
- `404.html`, `robots.txt`, `favicon.svg`

## Cloudflare Pages settings
- Framework preset: None
- Build command: (leave empty)
- Build output directory: `/`

Every change pushed to the `main` branch on GitHub goes live in about a minute.

## Book download counter
`functions/` holds a small Cloudflare Pages Function that counts book downloads
(one per visitor per book per day; only a hash is stored, never IP addresses)
and serves the totals at `/api/downloads`. It needs a free D1 database:
1. Cloudflare dashboard > Storage & Databases > D1 > Create, name it `qh-downloads`.
2. Workers & Pages > this Pages project > Settings > Bindings > Add > D1 database,
   variable name `DB`, database `qh-downloads`. Save, then redeploy.
Without the binding the site still works and the counts are simply hidden.

## Contact form messages
The contact form posts to `/api/contact` (`functions/api/contact.js`), which saves
each message in the same D1 database (`DB`), in a `messages` table. Spam guard:
a hidden field bots fill in, and at most 5 messages per visitor per day.
To read messages, open https://qazisoft.com/inbox and enter the inbox key.
Set the key once: Workers & Pages > this Pages project > Settings >
Variables and Secrets > Add, type Secret, name `INBOX_KEY`, any long password.
Then redeploy.

## Big downloads (R2: downloads.qazisoft.com)
Cloudflare Pages refuses files over 25 MiB, so large builds (Pip & The Whispering
Woods for Windows and Android) live in the R2 bucket `qh-soft-downloads`, connected
to the custom domain `downloads.qazisoft.com`.

Site links keep the form `/downloads/<file>`. `functions/downloads/[file].js`
counts the download, then serves the file from this repo if it is here
(e.g. `tailors-android.apk`) or redirects to `https://downloads.qazisoft.com/<file>`.
File names must be lowercase letters, digits and dashes, ending in `.apk`, `.zip` or `.exe`.

Pip release files in the bucket (uploaded by the pip-whispering-woods CI on a `v*` tag):
- `pip-whispering-woods-windows.zip`
- `pip-whispering-woods-android.apk`
