/* ---------------------------------------------------------------
   ADD OR EDIT PRODUCTS HERE.
   Each category is shown on its own page: "windows" on /windows/,
   "mobile" on /mobile/ (split into APK downloads and Google Play by
   each app's "store"). To add a product, add an entry to that
   category's "products". A new category also needs its own page with
   an empty <div class="grid" data-shelf="ID"></div>.
---------------------------------------------------------------- */
const CATEGORIES = [
  {
    id: "windows", name: "Windows software", short: "Windows",
    blurb: "Desktop software for Windows 10 and 11. Pay once for lifetime access.",
    products: [
      { name: "Tailors", icon: "/img/tailors-icon.svg", price: 10000, priceNote: "Lifetime access", monthly: 400,
        review: "https://g.page/r/CXBnrS7RdWSeEBM/review",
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
          { src: "/img/tailors-dashboard.webp", caption: "New dashboard: due today, ready to collect, and where every suit is" },
          { src: "/img/tailors-customer.webp", caption: "Customer page: photo, both names, totals and one-tap actions" },
          { src: "/img/tailors-orders.webp", caption: "All orders with cloth photos, karegar, dates, status and balance" },
          { src: "/img/tailors-receipt.webp", caption: "Customer receipt, optionally with the measurements" },
          { src: "/img/tailors-tags.webp", caption: "Cloth tags with a QR code for each cloth" },
          { src: "/img/tailors-dashboard-dark.webp", caption: "Dark mode" },
          { src: "/img/tailors-karegar.webp", caption: "Karegar hisaab: suits this week, advance and Thursday payment" },
          { src: "/img/tailors-udhaar.webp", caption: "Udhaar khata with WhatsApp reminders" },
          { src: "/img/tailors-voice.webp", caption: "Speak the measurements: the boxes fill in by themselves (yellow = filled by voice)" }
        ] }
    ]
  },
  {
    id: "mobile", name: "Mobile software", short: "Mobile",
    blurb: "Android apps. Download the app here; your license key arrives on WhatsApp after payment.",
    products: [
      { name: "Tailors for Android", icon: "/img/tailors-android-icon.svg", price: 5000, priceNote: "Lifetime access", monthly: 400,
        addon: { name: "AI photo + voice fill", price: 200, per: "month", note: "optional" },
        phone: true,
        store: "apk",   // "apk" = APK downloads section, "play" = Google Play section (also add playUrl)
        // To release a new version: replace /downloads/tailors-android.apk (same file name)
        download: { href: "/downloads/tailors-android.apk", id: "tailors-android", label: "Download app (APK)" },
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
          { src: "/img/tailors-android-dashboard.webp", caption: "New dashboard: due today, ready to collect, and where every suit is" },
          { src: "/img/tailors-android-orders.webp", caption: "Orders as cards with cloth photos, status and balance" },
          { src: "/img/tailors-android-scan.webp", caption: "Scan a cloth tag: the order opens with the next step" },
          { src: "/img/tailors-android-customer.webp", caption: "Customer page with totals and one-tap actions" },
          { src: "/img/tailors-android-receipt.webp", caption: "Receipt picture for WhatsApp, with measurements" },
          { src: "/img/tailors-android-voice.webp", caption: "Speak the measurements: the boxes fill in by themselves" },
          { src: "/img/tailors-android-karegar.webp", caption: "Karegar hisaab: suits, advance and Thursday payment" },
          { src: "/img/tailors-android-udhaar.webp", caption: "Udhaar khata with WhatsApp reminders" }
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

const CONTACT = { whatsapp: "0326 9195680", email: "makham002@gmail.com" };

const PAY = [
  { id:"jazzcash", name:"JazzCash", note:"Mobile wallet transfer", to:"JazzCash · 0326 9195680" },
  { id:"easypaisa", name:"Easypaisa", note:"Mobile wallet transfer", to:"Easypaisa · 0313 9228002" }
];

const GLOGO = `<svg class="g-logo" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 2.9-2.2 5.4-4.7 7.1l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.5z"/><path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.8l7.9-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.2C6.6 42.6 14.6 48 24 48z"/></svg>`;
const rs = n => "Rs " + n.toLocaleString("en-PK");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* Each page has empty boxes marked data-shelf="windows", "mobile:apk",
   "mobile:play" or "books"; the matching apps or books are drawn into them.
   A mobile app goes under Google Play when it has  store: "play"  and a
   playUrl, otherwise under APK downloads. */
const appCard = (p, ci, pi) => `
      <article class="card reveal${p.shots ? " wide" : ""}">
        ${p.shots && p.phone ? `<div class="shots phone-shots">
          <div class="phone-row">${p.shots.map((s, si) => `<button type="button" data-shot="${ci}:${pi}:${si}" aria-label="${esc(s.caption)}"><img src="${esc(s.src)}" alt="${esc(s.caption)}" loading="lazy"></button>`).join("")}</div>
          <p class="tiny-muted">Tap a screenshot to enlarge.</p>
        </div>` : p.shots ? `<div class="shots">
          <button class="shot-main" type="button" data-shot="${ci}:${pi}:0" aria-label="View screenshots of ${esc(p.name)}"><img src="${esc(p.shots[0].src)}" alt="${esc(p.shots[0].caption)}"></button>
          <div class="thumbs">${p.shots.map((s, si) => `<button type="button" data-shot="${ci}:${pi}:${si}" aria-label="${esc(s.caption)}"><img src="${esc(s.src)}" alt="" loading="lazy"></button>`).join("")}</div>
          <p class="tiny-muted">Tap a screenshot to enlarge. Customer details are blurred.</p>
        </div>` : ""}
        <div class="card-info">
        <div class="card-top"><div class="icon${p.icon ? " img" : ""}">${p.icon ? `<img src="${esc(p.icon)}" width="48" height="48" alt="">` : esc(p.name[0])}</div><span class="price">${rs(p.price)}</span></div>${p.priceNote ? `<span class="label">${esc(p.priceNote)}</span>` : ""}${p.monthly ? `<span class="addon">or ${rs(p.monthly)} a month</span>` : ""}${p.addon ? `<span class="addon">+ ${esc(p.addon.name)}: ${rs(p.addon.price)} a ${esc(p.addon.per)}${p.addon.note ? ` (${esc(p.addon.note)})` : ""}</span>` : ""}
        <div><h3>${esc(p.name)}</h3><p class="desc">${esc(p.desc)}</p></div>
        <ul class="feats">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <div class="meta">${[...(p.tags || []), p.platform, p.version, p.size].filter(Boolean).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="actions">
          <button class="btn" type="button" data-buy="${ci}:${pi}">Buy now</button>
          ${p.download ? `<a class="btn ghost" href="${esc(p.download.href)}" download>${esc(p.download.label)}</a>` : ""}
          ${p.playUrl ? `<a class="btn ghost" href="${esc(p.playUrl)}" target="_blank" rel="noopener">Get it on Google Play</a>` : ""}
          ${p.trial ? `<button class="btn ghost" type="button" data-trial="${esc(p.name)}">Free trial</button>` : ""}
          <a class="btn ghost" href="https://wa.me/92${CONTACT.whatsapp.replace(/\D/g, "").replace(/^0/, "")}" target="_blank" rel="noopener">Ask a question</a>
        </div>
        ${p.download ? `<p class="tiny-muted">Install the app, then enter the license key you receive after payment. Android may ask you to allow installing from your browser: tap Settings, allow it, and go back.</p>
        <p class="dl-count" data-book="${esc(p.download.id)}" data-label="app" hidden></p>` : ""}
        ${p.review ? `<a class="g-review" href="${esc(p.review)}" target="_blank" rel="noopener">${GLOGO}<span>Using ${esc(p.name)}? <b>Review us on Google</b></span></a>` : ""}
        </div>
      </article>`;
const soonCard = (title, text) => `<div class="card soon reveal"><h3>${title}</h3><p>${text}</p></div>`;
const bookCard = b => `
      <article class="card book reveal">
        <img class="cover" src="${esc(b.cover)}" width="440" height="625" alt="Cover of ${esc(b.title)}" loading="lazy">
        <div class="card-info">
          <div><h3>${esc(b.title)}</h3><span class="label">${esc(b.subtitle)}</span><p class="desc">${esc(b.desc)}</p></div>
          <div class="meta">${b.tags.map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
          <div class="actions"><a class="btn" href="${esc(b.file)}" download>Download PDF</a></div>
          <p class="dl-count" data-book="${esc(b.file.split("/").pop().replace(/\.pdf$/, ""))}" hidden></p>
        </div>
      </article>`;
const storeOf = p => (p.store === "play" ? "play" : "apk");
function shelfItems(key){
  const [catId, store] = key.split(":");
  const ci = CATEGORIES.findIndex(c => c.id === catId);
  if (ci < 0) return [];
  return CATEGORIES[ci].products.map((p, pi) => ({ p, ci, pi })).filter(x => !store || storeOf(x.p) === store);
}
const plural = (n, one, many) => n + " " + (n === 1 ? one : many);

function render(){
  document.querySelectorAll("[data-shelf]").forEach(box => {
    const key = box.dataset.shelf;
    if (key === "books"){ box.innerHTML = BOOKS.map(bookCard).join(""); return; }
    const items = shelfItems(key);
    let soon;
    if (key === "mobile:play") soon = items.length
      ? soonCard("More coming to Google Play", "New apps are being prepared for the Play Store. Have an idea? <a href=\"/#contact\">Tell me</a>.")
      : `<div class="card soon play-soon reveal"><span class="play-mark" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 3.5v17l14-8.5z"/></svg></span><h3>Coming soon to Google Play</h3><p>The first QH Soft apps are on their way to the Play Store. Until then, download them as an APK above.</p><a class="btn ghost" href="#apk">See APK downloads</a></div>`;
    else soon = soonCard(items.length ? "More coming soon" : "First app coming soon",
      `New ${key.startsWith("mobile") ? "mobile" : "Windows"} apps are added regularly. Have an idea? <a href="/#contact">Tell me</a>.`);
    box.innerHTML = items.map(x => appCard(x.p, x.ci, x.pi)).join("") + soon;
  });
  const apps = CATEGORIES.reduce((n, c) => n + c.products.length, 0);
  const counts = { apps, books: BOOKS.length, "mobile:apk": shelfItems("mobile:apk").length, "mobile:play": shelfItems("mobile:play").length };
  document.querySelectorAll("[data-count]").forEach(el => { el.textContent = counts[el.dataset.count] ?? 0; });
  const home = document.getElementById("count");
  if (home) home.textContent = apps;
  document.querySelectorAll("[data-count-label]").forEach(el => {
    const k = el.dataset.countLabel;
    el.textContent = k === "books" ? plural(BOOKS.length, "book", "books") : plural(shelfItems(k).length, "app", "apps");
  });
}
render();

/* old links like qazisoft.com/#windows now have their own page */
if (document.body.dataset.page === "home"){
  const old = { "#about": "/about/", "#windows": "/windows/", "#mobile": "/mobile/", "#books": "/books/", "#shelves": "/windows/" }[location.hash];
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

/* hero example: the delivery date is always a few days from today */
const due = document.getElementById("hero-due");
if (due){
  const d = new Date(Date.now() + 4 * 864e5);
  due.textContent = d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
}

/* checkout dialog */
const overlay = document.getElementById("overlay");
let current = null, plan = "life", payIdx = 0;
const amount = () => (plan === "month" && current.monthly ? current.monthly : current.price);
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
    <span><b>Monthly: ${rs(p.monthly)}</b><small>Pay each month, stop any time</small></span></label>` : "";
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
  document.getElementById("payto").innerHTML = `<span class="label">Send ${rs(amount())}${plan === "month" ? " (first month)" : ""} to</span><span class="mono">${esc(m.to)}</span><span class="tiny-muted">Name on account: Qazi Hussain Shah</span>${addon}`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-buy]");
  if (b){ const [ci,pi] = b.dataset.buy.split(":").map(Number); openBuy(ci,pi); }
  const t = e.target.closest("[data-trial]");
  if (t){ t.textContent = "Trial link sent on request"; t.disabled = true; }
  const c = e.target.closest("[data-copy]");
  if (c){
    navigator.clipboard?.writeText(c.dataset.copy).then(() => { c.textContent = "Copied"; }, () => { c.textContent = "Select to copy"; });
  }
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
  m.textContent = "Send your receipt for " + current.name + (current.monthly ? (plan === "month" ? " (monthly)" : " (lifetime)") : "") + (CONTACT.whatsapp ? " on WhatsApp to " + CONTACT.whatsapp + " or" : "") + " by email to " + CONTACT.email + ".";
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
