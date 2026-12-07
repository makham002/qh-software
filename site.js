/* Shared by every page. Loaded in <head> without defer so the saved
   light / dark choice is applied before the page paints (no flash).
   Then wires up the theme button, the phone menu and scroll reveals. */
(function () {
  var KEY = "qh-theme", root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  root.classList.add("js");

  var sysDark = window.matchMedia("(prefers-color-scheme: dark)");
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : sysDark.matches;
  }
  function syncButtons() {
    var dark = isDark();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      b.setAttribute("aria-pressed", dark ? "true" : "false");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0F1613" : "#0B6B4D");
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncButtons();
    if (sysDark.addEventListener) sysDark.addEventListener("change", syncButtons);

    document.addEventListener("click", function (e) {
      var t = e.target.closest("[data-theme-toggle]");
      if (t) {
        var next = isDark() ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem(KEY, next); } catch (err) {}
        syncButtons();
      }
      var m = e.target.closest("[data-menu-toggle]");
      var nav = document.querySelector(".site-nav");
      if (m && nav) {
        var open = !nav.classList.contains("open");
        nav.classList.toggle("open", open);
        m.setAttribute("aria-expanded", open ? "true" : "false");
        m.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      } else if (nav && nav.classList.contains("open") && (e.target.closest(".navlinks a") || !e.target.closest(".site-nav"))) {
        nav.classList.remove("open");
        var mb = nav.querySelector("[data-menu-toggle]");
        if (mb) { mb.setAttribute("aria-expanded", "false"); mb.setAttribute("aria-label", "Open menu"); }
      }
    });
    document.addEventListener("keydown", function (e) {
      var nav = document.querySelector(".site-nav.open");
      if (e.key === "Escape" && nav) { nav.classList.remove("open"); var mb = nav.querySelector("[data-menu-toggle]"); if (mb) { mb.setAttribute("aria-expanded", "false"); mb.focus(); } }
    });

    /* nav gets a shadow once the page is scrolled */
    var navEl = document.querySelector(".site-nav");
    if (navEl) {
      var onScroll = function () { navEl.classList.toggle("scrolled", window.scrollY > 8); };
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }
  });

  /* fade cards in as they scroll into view (skipped if the visitor
     prefers less motion, or the browser is old) */
  window.qhReveal = function () {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("in"); }); return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  };
  document.addEventListener("DOMContentLoaded", function () { window.qhReveal(); });

  /* Mobile page: highlight "APK downloads" or "Google Play" for the
     section being read */
  document.addEventListener("DOMContentLoaded", function () {
    var links = document.querySelectorAll(".seg a[href^='#']");
    if (!links.length) return;
    function mark(id) { links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); }); }
    mark(location.hash === "#play" ? "play" : "apk");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) mark(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var el = document.querySelector(a.getAttribute("href")); if (el) io.observe(el); });
  });
})();
