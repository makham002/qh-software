/* ---------------------------------------------------------------
   ADD OR EDIT PRODUCTS HERE. Every page reads this file, so a change
   here shows up everywhere (Home, Windows, Mobile, How to buy).
   "windows" apps appear on /windows, "mobile" apps on /mobile (under
   APK downloads, or Google Play with  store: "play"  and a playUrl).
   filters: the filter buttons on the Windows page.
   trial: link to a free trial installer, if there is one.
   Apps still being built go in UPCOMING further down.
---------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "windows", name: "Windows software", short: "Windows",
    blurb: "Desktop software for Windows 10 and 11. Pay once for lifetime access.",
    products: [
      { name: "Tailors", icon: "/img/tailors-icon.svg", filters: ["Business"], price: 10000, priceNote: "Lifetime access", monthly: 500, bundle: 15000,
        addon: { name: "AI photo + voice fill", price: 200, per: "month", note: "optional" },
        review: "https://g.page/r/CXBnrS7RdWSeEBM/review",
        // Newest installer is published automatically by GitHub to the update server (/download/pc)
        download: { href: "/download/pc", id: "tailors-windows", label: "Download for Windows" },
        tags: ["Windows desktop", "Works fully offline", "Urdu interface"],
        desc: "Complete shop management for tailors, in Urdu. Keep every customer's measurements, track each order from booking to delivery, pay your karegars every Thursday and know who still owes you money.",
        features: [
          "Customer management: add, search and track all customers",
          "Order tracking: order number, karegar, delivery date and status (pending, ready, delivered)",
          "Full suit measurements with tabs for Qameez/Shalwar, Coat and Waistcoat",
          "Measurements by voice: speak while you measure (Urdu, Punjabi, Pashto or English) and the form fills itself",
          "AI measurement scan: photograph a handwritten slip and the measurements fill in automatically",
          "Karegar and cutter hisaab: suits made each week, advances, Thursday payment and a receipt on WhatsApp",
          "Udhaar khata: who owes you money, part payments and polite WhatsApp reminders",
          "WhatsApp notifications: tell customers their order is ready in one click",
          "New look (Dec 2026): shop green and brass, clean Urdu writing, line icons, dark mode and 6 colour themes",
          "Dashboard with both dates, deliveries due today, ready orders and a board showing which suit is with which karegar",
          "Cloth photo and QR tag for every cloth, and a cutting slip for the karegar with every measurement",
          "Printable receipt (thermal 80/58 mm or A5/A6), optionally with the customer's measurements",
          "App lock with a PIN",
          "Crash-proof: if anything goes wrong the app keeps running and keeps an error log; safe saving so data can't be damaged",
          "Weekly cloud backup to QH Soft, plus a backup on your own computer",
          "Type Urdu with a normal English keyboard, with clear Nastaliq writing",
          "Switching from old software? Your old customers and measurements can be moved over",
          "Syncs with the Tailors Android app, so your phone has the same customers and orders",
          "Offline license, locked to your computer"
        ],
        shots: [
          { src: "/img/tailors-dashboard-v2.webp", caption: "New dashboard: due today, ready to collect, this week vs last week" },
          { src: "/img/tailors-measurements.webp", caption: "Measurements: a drawing for each box, and a warning if a number looks wrong" },
          { src: "/img/tailors-extras.webp", caption: "Extra measurements as tiles: tap to choose, see everything chosen at the top" },
          { src: "/img/tailors-customer.webp", caption: "Customer page: photo, both names, totals and one-tap actions" },
          { src: "/img/tailors-orders.webp", caption: "All orders with cloth photos, karegar, dates, status and balance" },
          { src: "/img/tailors-receipt.webp", caption: "Customer receipt, optionally with the measurements" },
          { src: "/img/tailors-tags.webp", caption: "Cloth tags with a QR code for each cloth" },
          { src: "/img/tailors-dashboard-dark.webp", caption: "Dark mode" },
          { src: "/img/tailors-karegar.webp", caption: "Karegar hisaab: suits this week, advance and Thursday payment" },
          { src: "/img/tailors-udhaar.webp", caption: "Udhaar khata with WhatsApp reminders" },
          { src: "/img/tailors-voice.webp", caption: "Speak the measurements: the boxes fill in by themselves (yellow = filled by voice)" }
        ] }
      ,
      { name: "UDrop Desktop", slug: "udrop-desktop", iconName: "udrop", colors: ["#34D399", "#0E7490"], filters: ["Utilities"],
        site: "https://udrop-site.makham002.workers.dev",
        tags: ["Windows 10 · 11", "Works on your Wi-Fi", "End-to-end encrypted"],
        desc: "Copy on your phone, paste on your PC. Clipboard sync and instant file drop between Windows and Android, straight over your own Wi-Fi.",
        features: [
          "Clipboard sync: copy text on one device and paste it on the other",
          "Instant file drop between your phone and PC, even large files",
          "Finds your phone on the same Wi-Fi by itself, no cloud needed",
          "Pair once by scanning a QR code",
          "End-to-end encrypted (AES-256-GCM); keys stay on your devices",
          "Lives in the system tray, with a keyboard shortcut",
          "Optional cloud relay when you're not on the same Wi-Fi; it only ever sees encrypted data"
        ] }
    ]
  },
  {
    id: "mobile", name: "Mobile software", short: "Mobile",
    blurb: "Android apps. Download the app here; your license key arrives on WhatsApp after payment.",
    products: [
      { name: "Tailors for Android", icon: "/img/tailors-android-icon.svg", price: 10000, priceNote: "Lifetime access", monthly: 500, bundle: 15000,
        addon: { name: "AI photo + voice fill", price: 200, per: "month", note: "optional" },
        phone: true,
        store: "apk",   // "apk" = APK downloads section, "play" = Google Play section (also add playUrl)
        // Newest APK is published automatically by GitHub to the update server (/download/apk)
        download: { href: "/download/apk", id: "tailors-android", label: "Download app (APK)" },
        tags: ["Android phone", "Urdu interface", "Syncs with Tailors for Windows"],
        desc: "The Tailors shop app on your phone, in Urdu. Speak the measurements while you measure, check an order from anywhere, pay your karegars and send receipts on WhatsApp.",
        features: [
          "Customers with photos, search by name or mobile number",
          "Orders from booking to delivery: karegar, dates, status and balance",
          "Full suit measurements for Qameez/Shalwar, Coat and Waistcoat",
          "Measurements by voice: speak while you measure and the form fills itself (part of the AI pack)",
          "AI photo-fill: photograph a handwritten slip and the measurements fill in (part of the AI pack)",
          "Karegar and cutter hisaab: weekly suits, advances, Thursday payment and a receipt picture on WhatsApp",
          "Udhaar khata: who owes you money, part payments and WhatsApp reminders",
          "New look (Dec 2026): orders as cards, big buttons, a round + for a new customer, dark mode",
          "Scan a cloth tag or cutting slip with the camera: the order opens at once, with Mark ready, Deliver and WhatsApp",
          "Cloth photo and QR tag for every cloth; cutting slip for the karegar",
          "Receipt sent as a picture on WhatsApp, optionally with the customer's measurements",
          "App lock with a PIN or your fingerprint",
          "Links to your shop's Windows PC: customers, orders, karegars and udhaar stay the same on both",
          "Use it on its own too, with an automatic weekly cloud backup",
          "License locked to your phone"
        ],
        shots: [
          { src: "/img/tailors-android-dashboard-v2.webp", caption: "New dashboard: due today, ready to collect, this week vs last week" },
          { src: "/img/tailors-android-menu.webp", caption: "Tap +: new customer, new order for an old customer, or scan" },
          { src: "/img/tailors-android-measurements.webp", caption: "Measurements on the phone, with a drawing for each box" },
          { src: "/img/tailors-android-extras.webp", caption: "Extra measurements: tap a tile to choose" },
          { src: "/img/tailors-android-orders.webp", caption: "Orders as cards with cloth photos, status and balance" },
          { src: "/img/tailors-android-scan.webp", caption: "Scan a cloth tag: the order opens with the next step" },
          { src: "/img/tailors-android-customer.webp", caption: "Customer page with totals and one-tap actions" },
          { src: "/img/tailors-android-receipt.webp", caption: "Receipt picture for WhatsApp, with measurements" },
          { src: "/img/tailors-android-voice.webp", caption: "Speak the measurements: the boxes fill in by themselves" },
          { src: "/img/tailors-android-karegar.webp", caption: "Karegar hisaab: suits, advance and Thursday payment" },
          { src: "/img/tailors-android-udhaar.webp", caption: "Udhaar khata with WhatsApp reminders" }
        ] }
      ,
      { name: "UDrop Android", slug: "udrop-android", iconName: "udrop", colors: ["#34D399", "#0E7490"], platform: "mobile",
        store: "play",  // add playUrl once it is live on Google Play
        site: "https://udrop-site.makham002.workers.dev",
        tags: ["Android 8+", "Pairs with UDrop Desktop", "End-to-end encrypted"],
        desc: "The phone side of UDrop: send text and files to your PC from the Share menu or a Quick Settings tile.",
        features: [
          "Share any text, photo or file to your PC from Android's Share menu",
          "Quick Settings tile sends what you just copied in one tap",
          "Files from your PC arrive straight on your phone",
          "Pair with your PC by scanning a QR code",
          "Works on your own Wi-Fi, end-to-end encrypted"
        ] }
    ]
  }
];

/* ---------------------------------------------------------------
   BOOKS. To add a book, put the PDF in /books and a cover
   image in /img, then add one entry here.
---------------------------------------------------------------- */
const BOOKS = [
  { title: "Agentic AI", subtitle: "A Complete Beginner's Guide",
    desc: "What AI and AI agents are and how to use them, from school to career. Written for Class 8 to 12 students.",
    cover: "/img/book-agentic-ai.webp", file: "/books/agentic-ai-beginners-guide.pdf",
    tags: ["English + Urdu", "42 pages", "PDF · 3.0 MB"] },
  { title: "AI Projects Lab", subtitle: "10 Hands-On Projects",
    desc: "Book 2: build ten real AI projects step by step, from a study assistant to your own chatbot, with free tools.",
    cover: "/img/book-ai-projects-lab.webp", file: "/books/ai-projects-lab.pdf",
    tags: ["English + Urdu", "54 pages", "PDF · 2.6 MB"] },
  { title: "Reading the Candles", subtitle: "Crypto technical analysis · Volume One",
    desc: "Learn to read a crypto price chart: candlesticks, patterns, support and resistance. Education only, not financial advice.",
    cover: "/img/book-reading-the-candles.webp", file: "/books/reading-the-candles.pdf",
    tags: ["English + Urdu", "184 pages", "PDF · 4.0 MB"] }
];

const CONTACT = { whatsapp: "0326 9195680", email: "support@qazisoft.com" };

const PAY = [
  { id:"jazzcash", name:"JazzCash", logo:"/img/pay/jazzcash.svg", note:"Mobile wallet transfer", to:"JazzCash · 0326 9195680" },
  { id:"easypaisa", name:"Easypaisa", logo:"/img/pay/easypaisa.svg", note:"Mobile wallet transfer", to:"Easypaisa · 0313 9228002" }
];

const GLOGO = `<svg class="g-logo" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 2.9-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>`;
const rs = n => "Rs " + n.toLocaleString("en-PK");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------------------------------------------------------------
   APPS IN DEVELOPMENT. Shown as "Coming soon" cards (no price, no
   download). When one is ready, move it into CATEGORIES above with its
   price, features and download.
   platform: "windows" or "mobile". icon: a name from ICONS below.
---------------------------------------------------------------- */
const UPCOMING = [
  /* status: replaces the "Coming soon" badge; img: a picture icon; link: a button */
  { name: "Tailors for Android", slug: "tailors-android-play", platform: "mobile", img: "/img/tailors-android-icon.svg", store: "play",
    status: "Closed testing", chip: "On Google Play soon",
    desc: "Tailors is on Google Play in closed testing and opens to everyone soon. You can use it today with the APK download above.",
    link: { href: "#app-tailors-for-android", label: "Get the APK now" } },
  { name: "BillBook Lite", platform: "windows", icon: "bill", colors: ["#60A5FA", "#1D4ED8"], filters: ["Business"],
    desc: "Bills and invoices for small shops." },
  { name: "PC Tune-Up Kit", platform: "windows", icon: "tune", colors: ["#F472B6", "#BE185D"], filters: ["Utilities"],
    desc: "Tools to keep a Windows PC clean and quick." },
  { name: "Student Record Manager", platform: "windows", icon: "student", colors: ["#A78BFA", "#6D28D9"], filters: ["Education"],
    desc: "Student records for schools, academies and tutors." },
  { name: "Kharcha: Expense Tracker", platform: "mobile", icon: "wallet", colors: ["#FCD34D", "#B45309"], store: "play",
    desc: "Keep track of daily spending." },
  { name: "Dukaan Orders", platform: "mobile", icon: "store", colors: ["#FB923C", "#C2410C"], store: "play",
    desc: "Orders for small shops, on your phone." }
];

/* Line icons used on cards, menus and the home page */
const ICONS = {
  windows: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>',
  mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  udrop: '<rect x="2" y="5" width="11" height="8" rx="1.5"/><rect x="16" y="9" width="6" height="11" rx="1.5"/><path d="M5 17h6M14 7h3a2 2 0 0 1 2 2"/>',
  bill: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  tune: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  student: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2"/>',
  store: '<path d="M3 9l1.5-5h15L21 9"/><path d="M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M5 13v8h14v-8"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  play: '<path d="M5 3.5v17l15-8.5z"/>',
  check: '<path d="m5 12 5 5 9-10"/>'
};
const icon = (name, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

/* Home page app switcher: the live previews on the right of the hero.
   rows: [text, detail, done?]. Rows animate in one after another. */
const SHOWCASE = [
  { id: "tailors-pc", tab: "Tailors", sub: "Windows", icon: "windows", kind: "desktop", title: "Tailors · Al-Noor Tailors",
    link: { href: "/windows", text: "See Tailors for Windows" },
    rows: [["Lifetime access activated", "JazzCash · Rs 10,000", 1], ["Measurements saved by voice", "Customer #142", 1], ["Order booked: 2 suits", "Advance Rs 3,000", 1], ["Delivery due", "DUE_DATE", 0]] },
  { id: "tailors-phone", tab: "Tailors", sub: "Android", icon: "mobile", kind: "phone", title: "Tailors",
    link: { href: "/mobile", text: "See Tailors for Android" },
    rows: [["Cloth tag scanned", "Order #1042", 1], ["Marked ready", "2 suits", 1], ["WhatsApp sent", "Customer told", 1], ["Udhaar left", "Rs 2,000", 0]] },
  { id: "udrop", tab: "UDrop", sub: "PC + Android", icon: "udrop", kind: "split", title: "UDrop", soon: false,
    link: { href: "https://udrop-site.makham002.workers.dev", text: "UDrop: copy on phone, paste on PC" },
    rows: [["Copied on phone", "text · 2 KB", 1], ["Pasted on PC", "Ctrl + V", 1], ["Photo dropped to PC", "4.1 MB", 1], ["Encrypted on your Wi-Fi", "no cloud", 1]] }
];

/* About page: real customer words go here, e.g.
   { quote: "…", name: "Shop name", place: "City" } */
const TESTIMONIALS = [];

/* How to buy page: common questions (also searchable with Ctrl+K). Answers may hold links. */
const FAQ = [
  { q: "What does lifetime access mean?",
    a: "You pay once and keep using the app for as long as you like. Tailors: Rs 10,000 for the Windows app or the mobile app, or Rs 15,000 for both. Or pay Rs 500 a month for both. AI voice and photo fill is optional: Rs 200 a month per shop, with any plan." },
  { q: "Is the app in Urdu?",
    a: "Yes. Tailors is fully in Urdu, so you and your staff can use it without any trouble. <a href=\"/tailor-software/\">More about the tailor shop software</a> · <a href=\"/ur/darzi-software/\" lang=\"ur\">اردو میں پڑھیں</a>" },
  { q: "Does it need internet?",
    a: "No. Tailors works fully offline on your computer, and your data stays with you. Features that connect to outside services, such as the AI measurement scan and WhatsApp messages, may need an internet connection." },
  { q: "Is there a free trial or demo?",
    a: "No. Look through the screenshots on the <a href=\"/windows\">Windows</a> and <a href=\"/mobile\">Mobile</a> pages, and message me on WhatsApp with any questions before you buy. After payment you receive the installer and your license." },
  { q: "What if I need help setting it up?",
    a: "Message me after buying and I'll help you install it and get started." },
  { q: "Will my antivirus or Windows warn me when installing?",
    a: "New apps sometimes show a Windows SmartScreen notice. Click <b>More info</b>, then <b>Run anyway</b>. Every installer is scanned before upload." },
  { q: "Do you make custom software?",
    a: "Yes. Use the <a href=\"/contact\">contact form</a> and describe what you need. Custom work is quoted separately." }
];

/* The site's security policy blocks style="" in HTML, so colours and
   animation order are set from data-* attributes here instead. */
const applyVars = scope => {
  scope.querySelectorAll("[data-c1]").forEach(el => { el.style.setProperty("--c1", el.dataset.c1); el.style.setProperty("--c2", el.dataset.c2); });
  scope.querySelectorAll("[data-i]").forEach(el => el.style.setProperty("--i", el.dataset.i));
};
const slugify = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const appId = p => "app-" + (p.slug || slugify(p.name));
const storeOf = p => (p.store === "play" ? "play" : "apk");
const waLink = `https://wa.me/92${CONTACT.whatsapp.replace(/\D/g, "").replace(/^0/, "")}`;
const dueText = () => new Date(Date.now() + 4 * 864e5).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
const FEATURES_SHOWN = 5;

const storeBadges = p => p.phone || p.platform === "mobile" ? `<div class="stores">${storeOf(p) === "play"
  ? `<span class="store play">${icon("play")}<span><small>Get it on</small><b>Google Play</b></span></span>`
  : `<span class="store">${icon("download")}<span><small>Direct</small><b>APK download</b></span></span>`}</div>` : "";

const appCard = (p, ci, pi) => `
      <article class="card reveal${p.shots ? " wide" : ""}" id="${appId(p)}" data-filters="${esc((p.filters || []).join("|"))}">
        ${p.shots && p.phone ? `<div class="shots phone-shots">
          <div class="phone-row">${p.shots.map((s, si) => `<button type="button" data-shot="${ci}:${pi}:${si}" aria-label="${esc(s.caption)}"><img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy"></button>`).join("")}</div>
          <p class="tiny-muted">Tap a screenshot to enlarge.</p>
        </div>` : p.shots ? `<div class="shots">
          <button class="shot-main" type="button" data-shot="${ci}:${pi}:0" aria-label="View screenshots of ${esc(p.name)}"><img src="${esc(p.shots[0].src)}" alt="${esc(p.shots[0].caption)}"></button>
          <div class="thumbs">${p.shots.map((s, si) => `<button type="button" data-shot="${ci}:${pi}:${si}" aria-label="${esc(s.caption)}"><img src="${esc(s.src)}" alt="" loading="lazy"></button>`).join("")}</div>
          <p class="tiny-muted">Tap a screenshot to enlarge. Customer details are blurred.</p>
        </div>` : ""}
        <div class="card-info">
        <div class="card-top"><div class="app-icon${p.icon ? " img" : ""}"${p.colors ? ` data-c1="${esc(p.colors[0])}" data-c2="${esc(p.colors[1])}"` : ""}>${p.icon ? `<img src="${esc(p.icon)}" width="52" height="52" alt="">` : icon(p.iconName || "windows")}</div>${p.price ? `<span class="price">${rs(p.price)}</span>` : `<span class="badge green">New</span>`}</div>${p.priceNote ? `<span class="label">${esc(p.priceNote)}</span>` : ""}${p.monthly ? `<span class="addon">or ${rs(p.monthly)} a month</span>` : ""}${p.addon ? `<span class="addon">+ ${esc(p.addon.name)}: ${rs(p.addon.price)} a ${esc(p.addon.per)}${p.addon.note ? ` (${esc(p.addon.note)})` : ""}</span>` : ""}
        <div><h3>${esc(p.name)}</h3><p class="desc">${esc(p.desc)}</p></div>
        ${storeBadges(p)}
        <ul class="feats">${p.features.slice(0, FEATURES_SHOWN).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        ${p.features.length > FEATURES_SHOWN ? `<details class="acc"><summary>All ${p.features.length} features</summary><ul class="feats">${p.features.slice(FEATURES_SHOWN).map(f => `<li>${esc(f)}</li>`).join("")}</ul></details>` : ""}
        <div class="meta">${[...(p.tags || []), p.version, p.size].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="actions">
          ${p.price ? `<button class="btn" type="button" data-buy="${ci}:${pi}">Buy now</button>` : ""}
          ${p.site ? `<a class="btn${p.price ? " ghost" : ""}" href="${esc(p.site)}" target="_blank" rel="noopener">Get ${esc(p.name.split(" ")[0])}</a>` : ""}
          ${p.download ? `<a class="btn ghost" href="${esc(p.download.href)}" download>${esc(p.download.label)}</a>` : ""}
          ${p.playUrl ? `<a class="btn ghost" href="${esc(p.playUrl)}" target="_blank" rel="noopener">Get it on Google Play</a>` : ""}
          ${p.trial ? `<a class="btn ghost" href="${esc(p.trial)}" download>Free trial</a>` : ""}
          <a class="btn ghost" href="${waLink}" target="_blank" rel="noopener">Ask a question</a>
        </div>
        ${p.download ? `<p class="tiny-muted">${p.phone ? "Install the app, then enter the license key you receive after payment. Android may ask you to allow installing from your browser: tap Settings, allow it, and go back." : "Install the app, then enter the license key you receive after payment. If Windows shows \u201cWindows protected your PC\u201d, click More info \u2192 Run anyway. The app updates itself after that."}</p>
        <p class="dl-count" data-book="${esc(p.download.id)}" data-label="app" hidden></p>` : ""}
        ${p.review ? `<a class="g-review" href="${esc(p.review)}" target="_blank" rel="noopener">${GLOGO}<span>Using ${esc(p.name)}? <b>Review us on Google</b></span></a>` : ""}
        </div>
      </article>`;
const soonApp = u => `
      <article class="card soon-app reveal" id="${appId(u)}" data-filters="${esc(["Coming soon", ...(u.filters || [])].join("|"))}">
        <div class="soon-top">${u.img ? `<div class="app-icon img"><img src="${esc(u.img)}" width="52" height="52" alt=""></div>` : `<div class="app-icon" data-c1="${esc(u.colors[0])}" data-c2="${esc(u.colors[1])}">${icon(u.icon)}</div>`}<span class="badge">${esc(u.status || "Coming soon")}</span></div>
        <div><h3>${esc(u.name)}</h3><p>${esc(u.desc)}</p></div>
        ${u.platform === "mobile" ? storeBadges(u) : ""}
        <div class="meta"><span class="chip">${esc(u.chip || "In development")}</span>${(u.filters || []).map(f => `<span class="chip">${esc(f)}</span>`).join("")}</div>
        ${u.link ? `<div class="actions"><a class="btn" href="${esc(u.link.href)}">${esc(u.link.label)}</a></div>` : ""}
      </article>`;
const bookCard = b => `
      <article class="card book reveal" id="book-${slugify(b.title)}">
        <img class="cover" src="${esc(b.cover)}" width="440" height="625" alt="Cover of ${esc(b.title)}" loading="lazy">
        <div class="card-info">
          <div><h3>${esc(b.title)}</h3><span class="label">${esc(b.subtitle)}</span><p class="desc">${esc(b.desc)}</p></div>
          <div class="meta">${b.tags.map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
          <div class="actions"><a class="btn" href="${esc(b.file)}" download>Download PDF</a></div>
          <p class="dl-count" data-book="${esc(b.file.split("/").pop().replace(/\.pdf$/, ""))}" hidden></p>
        </div>
      </article>`;
function shelfItems(key){
  const [catId, store] = key.split(":");
  const ci = CATEGORIES.findIndex(c => c.id === catId);
  if (ci < 0) return [];
  return CATEGORIES[ci].products.map((p, pi) => ({ p, ci, pi })).filter(x => !store || storeOf(x.p) === store);
}
const upcomingFor = key => {
  const [plat, store] = key.split(":");
  return UPCOMING.filter(u => u.platform === plat && (!store || storeOf(u) === store));
};

/* Each page has empty boxes marked data-shelf="windows", "mobile:apk",
   "mobile:play" or "books"; the matching apps or books are drawn into them. */
function render(){
  document.querySelectorAll("[data-shelf]").forEach(box => {
    const key = box.dataset.shelf;
    if (key === "books"){ box.innerHTML = BOOKS.map(bookCard).join(""); return; }
    /* upcoming entries with a status (e.g. Tailors in closed testing) come first */
    const up = upcomingFor(key);
    box.innerHTML = up.filter(u => u.status).map(soonApp).join("") + shelfItems(key).map(x => appCard(x.p, x.ci, x.pi)).join("") + up.filter(u => !u.status).map(soonApp).join("");
  });
  /* filter chips on the Windows page */
  document.querySelectorAll("[data-filter-for]").forEach(bar => {
    const box = document.querySelector(`[data-shelf="${bar.dataset.filterFor}"]`);
    if (!box) return;
    const cards = [...box.querySelectorAll("[data-filters]")];
    const tags = [...new Set(cards.flatMap(c => c.dataset.filters.split("|").filter(Boolean)))].filter(t => t !== "Coming soon");
    const all = ["All", ...tags, "Available now", "Coming soon"];
    bar.innerHTML = all.map((t, i) => `<button type="button" aria-pressed="${i === 0}">${esc(t)}</button>`).join("");
    const count = document.querySelector(`[data-filter-count="${bar.dataset.filterFor}"]`);
    const apply = t => {
      let n = 0;
      cards.forEach(c => {
        const f = c.dataset.filters.split("|"), soon = c.classList.contains("soon-app");
        const show = t === "All" || (t === "Available now" ? !soon : t === "Coming soon" ? soon : f.includes(t));
        c.classList.toggle("is-hidden", !show); if (show) n++;
      });
      if (count) count.textContent = n + (n === 1 ? " app" : " apps");
    };
    bar.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      bar.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      apply(b.textContent);
    });
    apply("All");
  });
  /* payment numbers (How to buy page) and payment chips (home) */
  document.querySelectorAll("[data-paycards]").forEach(box => {
    box.innerHTML = PAY.map(m => {
      const num = m.to.split("·").pop().trim();
      return `<div class="lum paycard reveal"><div class="top">${m.logo ? `<img class="brand-logo" src="${esc(m.logo)}" alt="${esc(m.name)} logo" width="100" height="60">` : `<span class="logo other">${esc(m.name.slice(0, 2))}</span>`}<div><h3>${esc(m.name)}</h3><span class="tiny-muted">${esc(m.note)}</span></div></div>
        <div class="num"><span>${esc(num)}</span><button class="copy-btn" type="button" data-copy="${esc(num.replace(/\s/g, ""))}">Copy</button></div>
        <span class="tiny-muted">Name on account: Qazi Hussain Shah</span></div>`;
    }).join("");
  });
  document.querySelectorAll("[data-paychips]").forEach(box => { box.innerHTML = PAY.map(m => `<span>${esc(m.name)}</span>`).join(""); });
  document.querySelectorAll("[data-faq]").forEach(box => {
    box.innerHTML = FAQ.map((f, i) => `<details id="faq-${i + 1}"${i === 0 ? " open" : ""}><summary>${esc(f.q)}</summary><p>${f.a}</p></details>`).join("");
  });
  /* testimonials (About page) */
  document.querySelectorAll("[data-testimonials]").forEach(box => {
    if (!TESTIMONIALS.length){ box.hidden = true; return; }
    box.innerHTML = TESTIMONIALS.map(t => `<figure class="lum reveal"><blockquote>${esc(t.quote)}</blockquote><figcaption class="who"><b>${esc(t.name)}</b>${t.place ? " · " + esc(t.place) : ""}</figcaption></figure>`).join("");
  });
  /* numbers */
  const apps = CATEGORIES.reduce((n, c) => n + c.products.length, 0);
  const counts = { apps, books: BOOKS.length, soon: UPCOMING.length,
    "mobile:apk": shelfItems("mobile:apk").length + upcomingFor("mobile:apk").length,
    "mobile:play": shelfItems("mobile:play").length + upcomingFor("mobile:play").length };
  document.querySelectorAll("[data-count]").forEach(el => { el.textContent = counts[el.dataset.count] ?? 0; });
  applyVars(document);
  if (window.qhReveal) window.qhReveal();
}
render();

/* home page: app switcher with animated previews */
const sw = document.querySelector("[data-switcher]");
if (sw){
  const rowsHtml = s => s.rows.map((r, i) => `<div class="mock-row${r[2] ? " ok" : ""}" data-i="${i}"><span>${r[2] ? '<i class="dot"></i>' : ""}${esc(r[0])}</span><span class="mono">${esc(r[1] === "DUE_DATE" ? dueText() : r[1])}</span></div>`).join("");
  const win = s => `<div class="mock"><div class="mock-bar"><i></i><i></i><i></i>${esc(s.title)}${s.soon ? '<span class="tag">Coming soon</span>' : ""}</div><div class="mock-body">${rowsHtml(s)}</div></div>`;
  const phone = s => `<div class="mock-phone"><div class="mock"><div class="mock-bar">${esc(s.title)}${s.soon ? '<span class="tag">Soon</span>' : ""}</div><div class="mock-body">${rowsHtml(s)}</div></div></div>`;
  const split = s => {
    const a = { ...s, rows: s.rows.slice(0, 2), title: "Phone" }, b = { ...s, rows: s.rows.slice(2), title: "PC" };
    return `<div class="mock-split"><div>${phone(a)}</div><span class="beam" aria-hidden="true"></span><div>${win(b)}</div></div>`;
  };
  sw.innerHTML = `<div class="sw-tabs" role="tablist" aria-label="App previews">${SHOWCASE.map((s, i) => `<button class="sw-tab" type="button" role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${icon(s.icon)}<span>${esc(s.tab)}<small>${esc(s.sub)}</small></span><span class="bar"></span></button>`).join("")}</div>
    <div class="sw-stage">${SHOWCASE.map((s, i) => `<div class="sw-panel${i === 0 ? " on" : ""}" role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}">${s.kind === "phone" ? phone(s) : s.kind === "split" ? split(s) : win(s)}</div>`).join("")}</div>
    <div class="sw-caption"><span data-sw-note>${esc(SHOWCASE[0].link.text)}</span><a data-sw-link href="${esc(SHOWCASE[0].link.href)}">Open →</a></div>`;
  applyVars(sw);
  const tabs = [...sw.querySelectorAll(".sw-tab")], panels = [...sw.querySelectorAll(".sw-panel")];
  let idx = 0, timer = null;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const show = (i, focus) => {
    idx = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === idx)); t.tabIndex = k === idx ? 0 : -1; });
    panels.forEach((p, k) => { p.classList.remove("on"); if (k === idx){ void p.offsetWidth; p.classList.add("on"); } });
    sw.querySelector("[data-sw-note]").textContent = SHOWCASE[idx].link.text;
    const ln = sw.querySelector("[data-sw-link]"), ext = /^https?:/.test(SHOWCASE[idx].link.href);
    ln.href = SHOWCASE[idx].link.href; ln.target = ext ? "_blank" : ""; ln.rel = ext ? "noopener" : "";
    if (focus) tabs[idx].focus();
    restart();
  };
  const restart = () => {
    clearTimeout(timer);
    if (calm || sw.matches(":hover") || sw.contains(document.activeElement)) { sw.classList.remove("auto"); return; }
    sw.classList.remove("auto"); void sw.offsetWidth; sw.classList.add("auto");
    timer = setTimeout(() => show(idx + 1), 6000);
  };
  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  sw.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") show(idx + 1, true);
    if (e.key === "ArrowLeft") show(idx - 1, true);
  });
  sw.addEventListener("mouseenter", () => { clearTimeout(timer); sw.classList.remove("auto"); });
  sw.addEventListener("mouseleave", restart);
  sw.addEventListener("focusout", () => setTimeout(restart, 0));
  restart();
}

/* old links like qazisoft.com/#windows now have their own page */
if (document.body.dataset.page === "home"){
  const old = { "#about": "/about", "#windows": "/windows", "#mobile": "/mobile", "#books": "/books", "#shelves": "/windows",
    "#how": "/how-to-buy", "#faq": "/how-to-buy#faq", "#contact": "/contact" }[location.hash];
  if (old) location.replace(old);
}

/* download counts: only shown once a book or app passes SHOW_COUNT_FROM
   downloads, so small early numbers stay hidden. Counting keeps running. */
const SHOW_COUNT_FROM = 50;
fetch("/api/downloads", { cache: "no-store" }).then(r => r.ok ? r.json() : {}).then(counts => {
  document.querySelectorAll(".dl-count").forEach(el => {
    const n = Number(counts[el.dataset.book]) || 0;
    if (n < SHOW_COUNT_FROM) return;
    el.textContent = n.toLocaleString("en-PK") + " downloads";
    el.hidden = false;
  });
}).catch(() => {});

/* checkout dialog */
const overlay = document.getElementById("overlay");
let current = null, plan = "life", payIdx = 0;
const amount = () => (plan === "month" && current.monthly ? current.monthly : plan === "both" && current.bundle ? current.bundle : current.price);
function showPrice(){
  document.getElementById("dlg-price").textContent = rs(amount()) + (plan === "month" ? " a month" : "");
}
function openBuy(ci, pi){
  const cat = CATEGORIES[ci], p = cat.products[pi];
  current = p; plan = "life"; payIdx = 0;
  document.getElementById("dlg-cat").textContent = cat.name;
  document.getElementById("dlg-title").textContent = p.name;
  const plans = document.getElementById("plans");
  plans.hidden = !p.monthly;
  plans.innerHTML = p.monthly ? `
    <label class="method" for="plan-life"><input type="radio" name="plan" id="plan-life" value="life" checked>
    <span><b>Lifetime: ${rs(p.price)}</b><small>Pay once, use it for good</small></span></label>
    <label class="method" for="plan-month"><input type="radio" name="plan" id="plan-month" value="month">
    <span><b>Monthly: ${rs(p.monthly)}</b><small>Windows + mobile app together. Pay each month, stop any time</small></span></label>` : "";
  if (p.bundle) plans.innerHTML += `
    <label class="method" for="plan-both"><input type="radio" name="plan" id="plan-both" value="both">
    <span><b>Windows + mobile for life: ${rs(p.bundle)}</b><small>Both apps, synced. Save ${rs(p.price * 2 - p.bundle)}</small></span></label>`;
  showPrice();
  document.getElementById("methods").innerHTML = PAY.map((m,i) => `
    <label class="method" for="pm-${m.id}"><input type="radio" name="pm" id="pm-${m.id}" value="${i}" ${i===0?"checked":""}>
    <span><b>${m.name}</b><small>${m.note}</small></span></label>`).join("");
  showPayTo(0);
  document.getElementById("dlg-msg").hidden = true;
  overlay.hidden = false;
  document.getElementById("dlg-close").focus();
}
function showPayTo(i){
  payIdx = i;
  const m = PAY[i];
  const addon = current.addon ? `<span class="tiny-muted">Want ${esc(current.addon.name)} too? Add ${rs(current.addon.price)} for each ${esc(current.addon.per)} and say so on WhatsApp.</span>` : "";
  document.getElementById("payto").innerHTML = `<span class="label">Send ${rs(amount())}${plan === "month" ? " (first month)" : plan === "both" ? " (Windows + mobile)" : ""} to</span><span class="mono">${esc(m.to)}</span><span class="tiny-muted">Name on account: Qazi Hussain Shah</span>${addon}`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-buy]");
  if (b){ const [ci,pi] = b.dataset.buy.split(":").map(Number); openBuy(ci,pi); }
});
if (overlay){
document.getElementById("methods").addEventListener("change", e => showPayTo(Number(e.target.value)));
document.getElementById("plans").addEventListener("change", e => { plan = e.target.value; showPrice(); showPayTo(payIdx); });
function closeDlg(){ overlay.hidden = true; }
document.getElementById("dlg-close").addEventListener("click", closeDlg);
overlay.addEventListener("click", e => { if (e.target === overlay) closeDlg(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !overlay.hidden) closeDlg(); });
document.getElementById("dlg-done").addEventListener("click", () => {
  const m = document.getElementById("dlg-msg");
  m.textContent = "Send your receipt for " + current.name + (current.monthly ? (plan === "month" ? " (monthly, Windows + mobile)" : plan === "both" ? " (Windows + mobile, lifetime)" : " (lifetime)") : "") + (CONTACT.whatsapp ? " on WhatsApp to " + CONTACT.whatsapp + " or" : "") + " by email to " + CONTACT.email + ".";
  m.hidden = false;
});
}

/* contact form: sends the message to the site (saved for Qazi to read).
   If sending fails, the visitor is pointed to WhatsApp instead. */
const cform = document.getElementById("contact-form");
if (cform) cform.addEventListener("submit", async e => {
  e.preventDefault();
  const v = id => document.getElementById(id).value.trim();
  const msg = document.getElementById("formmsg"), btn = cform.querySelector("button[type=submit]");
  const show = (text, bad) => { msg.textContent = text; msg.classList.toggle("bad", !!bad); msg.hidden = false; };
  if (!v("c-phone") && !v("c-email")){ show("Please add your WhatsApp number or email so I can reply.", true); return; }
  btn.disabled = true; btn.textContent = "Sending…";
  try {
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: v("c-name"), phone: v("c-phone"), email: v("c-email"), topic: v("c-topic"), message: v("c-msg"), website: v("c-web") }) });
    const data = await r.json().catch(() => ({}));
    if (!r.ok || !data.ok) throw new Error(data.error || "failed");
    cform.reset();
    show("Thanks, your message was sent. I usually reply within a few hours. For a faster answer, message me on WhatsApp at " + CONTACT.whatsapp + ".");
  } catch (err) {
    show((err.message && err.message !== "failed" ? err.message + " " : "The message could not be sent. ") + "Please message me on WhatsApp at " + CONTACT.whatsapp + " instead.", true);
  }
  btn.disabled = false; btn.textContent = "Send message";
});

/* screenshot lightbox */
const lb = document.getElementById("lightbox");
if (lb){
let lbShots = [], lbIdx = 0;
function showShot(){
  const s = lbShots[lbIdx];
  lens.hidden = true;
  setZoom(1);
  document.getElementById("lb-img").src = s.src;
  document.getElementById("lb-img").alt = s.caption;
  document.getElementById("lb-cap").textContent = s.caption + "  (" + (lbIdx + 1) + " of " + lbShots.length + ")";
}
document.addEventListener("click", e => {
  const t = e.target.closest("[data-shot]");
  if (!t) return;
  const [ci, pi, si] = t.dataset.shot.split(":").map(Number);
  lbShots = CATEGORIES[ci].products[pi].shots; lbIdx = si; showShot();
  lb.hidden = false; setZoom(1); document.getElementById("lb-close").focus();
});
/* zoom: + / − buttons, the % button fits the whole screenshot again,
   double-click (double-tap) zooms in on that spot, drag to move around */
const lbView = document.getElementById("lb-view"), lbImg = document.getElementById("lb-img");
const ZOOMS = [1, 1.5, 2, 3, 4];
const phoneLb = window.matchMedia("(max-width: 640px)");
let zoom = 1;
function setZoom(z, cx, cy){
  const prev = zoom;
  zoom = Math.min(4, Math.max(1, z));
  document.getElementById("lb-fit").textContent = Math.round(zoom * 100) + "%";
  document.getElementById("lb-out").disabled = zoom <= 1;
  document.getElementById("lb-in").disabled = zoom >= 4;
  lbView.classList.toggle("zoomed", zoom > 1);
  if (zoom > 1) lens.hidden = true;
  if (!lbImg.naturalWidth) return;
  // size the picture ourselves: "fit" = the whole screenshot inside the box
  const r = lbView.getBoundingClientRect();
  // phones: the box is only as tall as the picture needs (no big empty box),
  // up to the room left on screen, and grows as you zoom in
  const phone = phoneLb.matches;
  const boxH = phone ? (parseFloat(getComputedStyle(lbView).maxHeight) || r.height) : r.height;
  if (!phone) lbView.style.height = "";
  if (zoom === 1){
    const fit1 = Math.min(r.width / lbImg.naturalWidth, boxH / lbImg.naturalHeight);
    lbImg.style.width = Math.round(lbImg.naturalWidth * fit1) + "px";
    lbImg.style.height = Math.round(lbImg.naturalHeight * fit1) + "px";
    if (phone) lbView.style.height = Math.round(lbImg.naturalHeight * fit1) + "px";
    lbView.scrollTop = lbView.scrollLeft = 0;
    return;
  }
  if (phone) lbView.style.height = Math.round(Math.min(boxH, lbImg.naturalHeight * Math.min(r.width / lbImg.naturalWidth, boxH / lbImg.naturalHeight) * zoom)) + "px";
  // keep the point under (cx, cy) — or the middle — in place while zooming
  const px = cx == null ? r.width / 2 : cx - r.left, py = cy == null ? r.height / 2 : cy - r.top;
  const fx = (lbView.scrollLeft + px) / Math.max(1, lbView.scrollWidth), fy = (lbView.scrollTop + py) / Math.max(1, lbView.scrollHeight);
  const fit = Math.min(r.width / lbImg.naturalWidth, boxH / lbImg.naturalHeight);
  lbImg.style.width = Math.round(lbImg.naturalWidth * fit * zoom) + "px";
  lbImg.style.height = Math.round(lbImg.naturalHeight * fit * zoom) + "px";
  if (prev === 1){ lbView.scrollLeft = fx * lbView.scrollWidth - px; lbView.scrollTop = fy * lbView.scrollHeight - py; return; }
  lbView.scrollLeft = fx * lbView.scrollWidth - px;
  lbView.scrollTop = fy * lbView.scrollHeight - py;
}
const nextZoom = dir => dir > 0 ? (ZOOMS.find(z => z > zoom) || 4) : ([...ZOOMS].reverse().find(z => z < zoom) || 1);
document.getElementById("lb-in").addEventListener("click", () => setZoom(nextZoom(1)));
document.getElementById("lb-out").addEventListener("click", () => setZoom(nextZoom(-1)));
document.getElementById("lb-fit").addEventListener("click", () => setZoom(1));
lbView.addEventListener("dblclick", e => { e.preventDefault(); setZoom(zoom === 1 ? 2 : 1, e.clientX, e.clientY); });
lbImg.addEventListener("load", () => setZoom(zoom));
window.addEventListener("resize", () => { if (!lb.hidden) setZoom(zoom); });
/* magnifier: on a computer, a round lens follows the mouse and shows that
   part of the screenshot enlarged (only at 100%; phones use + / − instead) */
const lens = document.getElementById("lb-lens");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
function moveLens(e){
  const ir = lbImg.getBoundingClientRect(), vr = lbView.getBoundingClientRect();
  const x = e.clientX - ir.left, y = e.clientY - ir.top;
  if (zoom !== 1 || drag || x < 0 || y < 0 || x > ir.width || y > ir.height){ lens.hidden = true; return; }
  const size = lens.offsetWidth || 240;
  // enlarge about to the screenshot's real sharpness (2× to 4×)
  const LENS_ZOOM = Math.min(4, Math.max(2, (lbImg.naturalWidth / ir.width) * 1.15));
  lens.hidden = false;
  lens.style.backgroundImage = `url("${lbImg.currentSrc || lbImg.src}")`;
  lens.style.backgroundSize = `${ir.width * LENS_ZOOM}px ${ir.height * LENS_ZOOM}px`;
  lens.style.backgroundPosition = `${-(x * LENS_ZOOM - size / 2)}px ${-(y * LENS_ZOOM - size / 2)}px`;
  lens.style.left = (e.clientX - vr.left + lbView.scrollLeft - size / 2) + "px";
  lens.style.top = (e.clientY - vr.top + lbView.scrollTop - size / 2) + "px";
}
if (canHover){
  lbView.addEventListener("mousemove", moveLens);
  lbView.addEventListener("mouseleave", () => { lens.hidden = true; });
}
let drag = null;
lbView.addEventListener("pointerdown", e => {
  if (zoom === 1 || e.pointerType !== "mouse") return;
  drag = { x: e.clientX, y: e.clientY, l: lbView.scrollLeft, t: lbView.scrollTop };
  lbView.setPointerCapture(e.pointerId); lbView.classList.add("dragging");
});
lbView.addEventListener("pointermove", e => {
  if (!drag) return;
  lbView.scrollLeft = drag.l - (e.clientX - drag.x); lbView.scrollTop = drag.t - (e.clientY - drag.y);
});
const endDrag = () => { drag = null; lbView.classList.remove("dragging"); };
lbView.addEventListener("pointerup", endDrag); lbView.addEventListener("pointercancel", endDrag);
/* phones: pinch with two fingers to zoom; at 100%, swipe left / right
   for the next / previous screenshot */
let pinch = null, swipe = null;
const tDist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
lbView.addEventListener("touchstart", e => {
  if (e.touches.length === 2){ pinch = { d: tDist(e.touches), z: zoom }; swipe = null; }
  else if (e.touches.length === 1 && zoom === 1) swipe = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
lbView.addEventListener("touchmove", e => {
  if (!pinch || e.touches.length !== 2) return;
  e.preventDefault();
  const mx = (e.touches[0].clientX + e.touches[1].clientX) / 2, my = (e.touches[0].clientY + e.touches[1].clientY) / 2;
  setZoom(pinch.z * tDist(e.touches) / pinch.d, mx, my);
}, { passive: false });
lbView.addEventListener("touchend", e => {
  if (e.touches.length < 2) pinch = null;
  if (!swipe || zoom !== 1 || e.touches.length) { swipe = null; return; }
  const dx = e.changedTouches[0].clientX - swipe.x, dy = e.changedTouches[0].clientY - swipe.y;
  swipe = null;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) document.getElementById(dx < 0 ? "lb-next" : "lb-prev").click();
});
document.getElementById("lb-prev").addEventListener("click", () => { lbIdx = (lbIdx + lbShots.length - 1) % lbShots.length; showShot(); });
document.getElementById("lb-next").addEventListener("click", () => { lbIdx = (lbIdx + 1) % lbShots.length; showShot(); });
document.getElementById("lb-close").addEventListener("click", () => { lb.hidden = true; });
lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") lb.hidden = true;
  if (e.key === "+" || e.key === "=") setZoom(nextZoom(1));
  if (e.key === "-") setZoom(nextZoom(-1));
  if (e.key === "0") setZoom(1);
  if (e.key === "ArrowLeft" && zoom === 1) document.getElementById("lb-prev").click();
  if (e.key === "ArrowRight" && zoom === 1) document.getElementById("lb-next").click();
});
}

/* ---------------------------------------------------------------
   Links like /windows#app-udrop-desktop or /how-to-buy#faq-3: the cards
   are drawn by this script, so scroll to (and open) the target here.
---------------------------------------------------------------- */
function goToHash(){
  if (!location.hash || location.hash.length < 2) return;
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!el) return;
  if (el.tagName === "DETAILS") el.open = true;
  el.classList.add("in", "flash");
  setTimeout(() => el.classList.remove("flash"), 2200);
  el.scrollIntoView({ block: "start" });
}
window.addEventListener("hashchange", goToHash);
if (document.readyState === "complete") goToHash(); else window.addEventListener("load", goToHash);

/* ---------------------------------------------------------------
   Quick search (Ctrl+K, or / when not typing): apps, books, questions
   and pages. Everything comes from the lists above.
---------------------------------------------------------------- */
const SEARCH_PAGES = [
  ["About QH Soft", "/about", "The studio, the founder and how we work"],
  ["Windows apps", "/windows", "Desktop software for Windows 10 and 11"],
  ["Mobile apps", "/mobile", "APK downloads and Google Play"],
  ["Books", "/books", "Free PDF books in English and Urdu"],
  ["3D Websites", "/3d-websites", "Ready-made 3D websites: HarkatSites, Stitch Pro and Dostana Shop chicken shop, from $5"],
  ["Blog", "/blog/", "Guides on Claude Code skills, plugins and building websites with Claude"],
  ["Make your website look less AI-made", "/blog/claude-code-design-skills/", "Blog: install Hallmark, Unslop and Hairline Claude Code skills on Windows"],
  ["How I built a chicken shop website with Claude", "/blog/chicken-shop-website-with-claude/", "Blog: three days, two designs thrown away, and what I'd do differently"],
  ["10 Claude prompts for a small business website", "/blog/small-business-website-prompts/", "Blog: copy-paste prompts for planning, prices, WhatsApp orders and Google"],
  ["Set up 21st.dev with Claude Code", "/blog/21st-dev-claude-code-setup/", "Blog: connect Claude to a library of ready-made website parts on Windows"],
  ["How to buy", "/how-to-buy", "Steps, payment numbers and license help"],
  ["Contact", "/contact", "WhatsApp, email and the contact form"],
  ["Tailor shop software guide", "/tailor-software/", "Everything Tailors can do"]
];
function searchIndex(){
  const out = [];
  CATEGORIES.forEach(c => c.products.forEach(p => out.push({ kind: c.id === "mobile" ? "Android app" : "Windows app", title: p.name, text: p.desc + " " + (p.features || []).join(" "), href: `/${c.id}#${appId(p)}`, icon: c.id === "mobile" ? "mobile" : "windows" })));
  UPCOMING.forEach(u => out.push({ kind: u.status || "Coming soon", title: u.name + (u.status ? " (Google Play)" : ""), text: u.desc, href: `/${u.platform}#${appId(u)}`, icon: u.icon || u.platform }));
  BOOKS.forEach(b => out.push({ kind: "Book", title: b.title, text: b.subtitle + " " + b.desc, href: `/books#book-${slugify(b.title)}`, icon: "book" }));
  FAQ.forEach((f, i) => out.push({ kind: "Question", title: f.q, text: f.a.replace(/<[^>]+>/g, " "), href: `/how-to-buy#faq-${i + 1}`, icon: "help" }));
  SEARCH_PAGES.forEach(([t, h, d]) => out.push({ kind: "Page", title: t, text: d, href: h, icon: "page" }));
  return out;
}
ICONS.book = '<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h13"/>';
ICONS.help = '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01"/>';
ICONS.page = '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>';
(function(){
  const pal = document.getElementById("palette");
  if (!pal) return;
  const input = pal.querySelector("input"), list = pal.querySelector("[data-results]");
  const index = searchIndex();
  let shown = [], active = 0, lastFocus = null;
  const norm = t => t.toLowerCase();
  function draw(){
    const q = norm(input.value.trim());
    const words = q.split(/\s+/).filter(Boolean);
    shown = (words.length ? index.filter(it => words.every(w => norm(it.title + " " + it.text + " " + it.kind).includes(w)))
      .sort((a, b) => (norm(b.title).includes(q) ? 1 : 0) - (norm(a.title).includes(q) ? 1 : 0)) : index.filter(it => it.kind !== "Question")).slice(0, 9);
    active = 0;
    list.innerHTML = shown.length ? shown.map((it, i) => `<a role="option" id="pr-${i}" href="${esc(it.href)}" aria-selected="${i === 0}"><span class="pi">${icon(it.icon)}</span><span><b>${esc(it.title)}</b><small>${esc(it.kind)}</small></span><span class="go">↵</span></a>`).join("")
      : `<p class="empty">Nothing found. Try "Tailors", "UDrop", "books" or "license".</p>`;
    input.setAttribute("aria-activedescendant", shown.length ? "pr-0" : "");
  }
  function mark(i){
    const items = list.querySelectorAll("a");
    if (!items.length) return;
    active = (i + items.length) % items.length;
    items.forEach((a, k) => a.setAttribute("aria-selected", String(k === active)));
    items[active].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", "pr-" + active);
  }
  function open(){ lastFocus = document.activeElement; pal.hidden = false; document.body.classList.add("pal-open"); input.value = ""; draw(); input.focus(); }
  function close(){ pal.hidden = true; document.body.classList.remove("pal-open"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  document.addEventListener("click", e => {
    if (e.target.closest("[data-search-open]")) { e.preventDefault(); open(); }
    else if (!pal.hidden && (e.target === pal || e.target.closest("[data-search-close]"))) close();
    else if (!pal.hidden && e.target.closest("[data-results] a")) {
      const a = e.target.closest("a"); const u = new URL(a.href);
      close();
      if (u.pathname === location.pathname && u.hash) { e.preventDefault(); history.pushState(null, "", u.hash); goToHash(); }
    }
  });
  document.addEventListener("keydown", e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement && document.activeElement.tagName) || (document.activeElement && document.activeElement.isContentEditable);
    if ((e.key === "k" || e.key === "K") && (e.ctrlKey || e.metaKey)) { e.preventDefault(); pal.hidden ? open() : close(); return; }
    if (e.key === "/" && pal.hidden && !typing) { e.preventDefault(); open(); return; }
    if (pal.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); mark(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); mark(active - 1); }
    else if (e.key === "Enter") { const a = list.querySelectorAll("a")[active]; if (a) { e.preventDefault(); a.click(); } }
    else if (e.key === "Tab") { e.preventDefault(); input.focus(); }
  });
  input.addEventListener("input", draw);
})();

/* ---------------------------------------------------------------
   Numbers in the home page hero count up when they come into view.
---------------------------------------------------------------- */
(function(){
  const els = document.querySelectorAll("[data-countup]");
  if (!els.length) return;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const run = el => {
    const end = parseFloat(el.textContent), suffix = el.dataset.countup || "";
    if (isNaN(end) || calm) return;
    const t0 = performance.now(), dur = 1200;
    const step = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(end * e) + suffix; if (k < 1) requestAnimationFrame(step); };
    el.textContent = "0" + suffix; requestAnimationFrame(step);
  };
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { run(x.target); io.unobserve(x.target); } }), { threshold: .6 });
  els.forEach(el => io.observe(el));
})();

/* ---------------------------------------------------------------
   Home page: Tailors voice-fill demo. Tap a sample sentence and the
   measurement boxes fill in one by one, marked yellow like in the app.
   (A demo of the app's feature: nothing is recorded here.)
---------------------------------------------------------------- */
const VOICE_SAMPLES = [
  { lang: "Urdu", dir: "rtl", text: "قمیض لمبائی 39، تیرا 17.5، بازو 24", fill: { length: "39", shoulder: "17.5", sleeve: "24" } },
  { lang: "Pashto", dir: "rtl", text: "د قمیص اوږدوالی ۴۰، اوږه ۱۸، لستوڼی ۲۴.۵", fill: { length: "40", shoulder: "18", sleeve: "24.5" } },
  { lang: "English", dir: "ltr", text: "Chest 42, collar 15.5, waist 36", fill: { chest: "42", collar: "15.5", waist: "36" } }
];
(function(){
  const box = document.querySelector("[data-voice-demo]");
  if (!box) return;
  const phrases = box.querySelector("[data-phrases]"), fields = box.querySelectorAll("[data-field]");
  const said = box.querySelector("[data-said]"), mic = box.querySelector(".vd-mic");
  phrases.innerHTML = VOICE_SAMPLES.map((v, i) => `<button type="button" data-sample="${i}"><small>${esc(v.lang)}</small><span dir="${v.dir}" lang="${v.lang === "English" ? "en" : v.lang === "Urdu" ? "ur" : "ps"}">${esc(v.text)}</span></button>`).join("");
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timers = [];
  phrases.addEventListener("click", e => {
    const b = e.target.closest("[data-sample]"); if (!b) return;
    timers.forEach(clearTimeout); timers = [];
    phrases.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const v = VOICE_SAMPLES[Number(b.dataset.sample)];
    fields.forEach(f => { f.value = ""; f.closest("label").classList.remove("voiced"); });
    said.textContent = ""; said.dir = v.dir; mic.classList.add("live");
    const words = v.text.split(" ");
    const wordGap = calm ? 0 : 160;
    words.forEach((w, i) => timers.push(setTimeout(() => { said.textContent = words.slice(0, i + 1).join(" "); }, i * wordGap)));
    const start = words.length * wordGap + (calm ? 0 : 250);
    Object.entries(v.fill).forEach(([k, val], i) => timers.push(setTimeout(() => {
      const f = box.querySelector(`[data-field="${k}"]`); if (!f) return;
      f.value = val; f.closest("label").classList.add("voiced");
    }, start + i * (calm ? 0 : 420))));
    timers.push(setTimeout(() => mic.classList.remove("live"), start + Object.keys(v.fill).length * (calm ? 0 : 420)));
  });
})();
