# Qazi Hussain Software

Static website, hosted on Cloudflare Pages. No server, no database, no build step.

## Files
- Pages (one HTML file each, served without `.html`, e.g. qazisoft.com/windows):
  `index.html` (home), `windows.html`, `mobile.html` (APK downloads + Google Play),
  `books.html`, `how-to-buy.html` (steps, payment numbers, license help, FAQ),
  `3d-videos.html` (YouTube videos; the player loads only after play is pressed),
  `about.html`, `contact.html`.
- `blog/` – the blog at qazisoft.com/blog/. `blog/index.html` lists the posts, each post
  is a folder with its own `index.html` (e.g. `blog/claude-code-design-skills/`), and
  `blog/feed.xml` is the RSS feed. To add a post: copy a post folder, rename it (lowercase
  words and dashes, this becomes the web address), change the title, description, date and
  text, then add it to the top of `blog/index.html`, to `blog/feed.xml`, to `sitemap.xml`
  and to `SEARCH_PAGES` in `app.js`. Commands in a post use
  `<div class="cmd"><code>…</code><button class="copy-btn" data-copy="…">Copy</button></div>`.
- `styles.css` – design. Dark by default; visitors can switch to light mode.
- `components.js` – shared by all pages: theme switch, phone menu, current-page
  highlight in the menu, copy buttons, card glow, fade-in effects.
- `app.js` – **apps, books and payment details live here, for every page.**
  `CATEGORIES` = apps for sale, `UPCOMING` = apps shown as "Coming soon",
  `BOOKS`, `PAY` (JazzCash / Easypaisa; add Raast or a bank here and it shows on
  How to buy and Home), `SHOWCASE` = the live previews in the home page hero,
  `TESTIMONIALS` = customer quotes on the About page (empty until you add real ones).
  `FAQ` = questions on How to buy. Apps, books, FAQ and pages are all searchable
  from the header search (Ctrl+K or /).
  For a mobile app, `store: "apk"` puts it under APK downloads; `store: "play"` plus
  `playUrl` puts it under Google Play.
- `tools/prerender.mjs` – copies apps, books, payment numbers and FAQ from `app.js` into the
  HTML so search engines and AI tools can read them. After changing those lists, run
  `node tools/prerender.mjs` and commit the changed pages. (Visitors always get the newest
  `app.js`, even if you forget.)
- `fonts/` – the site's fonts, declared at the top of `styles.css`, followed by "stand-in" fonts
  (the visitor's own Roboto or Arial, resized to match) that show until the real ones arrive.
  The home page does not preload fonts, so its text appears sooner. `fonts-ur.css` adds the Urdu
  font on the pages with long Urdu text.
- Note: the security headers block inline `style=""` attributes, so keep styling in `styles.css`.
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
