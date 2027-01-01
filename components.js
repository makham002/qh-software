/* Shared by every page. Loaded in <head> (no defer) so the theme is set
   before the page paints. Dark is the default; the header button switches
   to light and the choice is remembered.
   Also: marks the current page in the menu, the phone drawer menu,
   copy buttons, fade-in on scroll, and the Mobile page section switcher. */
(function () {
  var KEY = "qh-theme", root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  root.setAttribute("data-theme", saved === "light" ? "light" : "dark");
  root.classList.add("js");

  function syncTheme() {
    var dark = root.getAttribute("data-theme") !== "light";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      b.setAttribute("aria-pressed", dark ? "true" : "false");
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#090E0C" : "#F4F7F5");
  }

  /* "/windows", "/windows.html" and "/windows/" all count as the Windows page */
  function pageKey(path) {
    var p = path.replace(/\/index\.html$/, "/").replace(/\.html$/, "").replace(/\/+$/, "");
    return p === "" ? "/" : p;
  }

  function setDrawer(nav, open) {
    nav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    nav.querySelectorAll("[data-menu-toggle]").forEach(function (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); });
    if (open) { var first = nav.querySelector(".s-links a"); if (first) first.focus(); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncTheme();

    /* active page in the menu and footer */
    var here = pageKey(location.pathname);
    document.querySelectorAll(".s-links > a[href], .s-foot .col a[href]").forEach(function (a) {
      var u = new URL(a.getAttribute("href"), location.href);
      var k = pageKey(u.pathname);
      if (u.origin === location.origin && !u.hash && (k === here || (k === "/blog" && here.indexOf("/blog/") === 0))) a.setAttribute("aria-current", "page");
    });

    var nav = document.querySelector(".s-nav");
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-theme-toggle]")) {
        var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem(KEY, next); } catch (err) {}
        syncTheme();
      }
      if (nav) {
        var m = e.target.closest("[data-menu-toggle]");
        if (m) setDrawer(nav, !nav.classList.contains("open"));
        else if (nav.classList.contains("open") && (e.target.closest(".s-links a") || e.target.closest(".scrim"))) setDrawer(nav, false);
      }
      var c = e.target.closest("[data-copy]");
      if (c) {
        var label = c.textContent;
        var done = function (t) { c.textContent = t; c.classList.add("done"); setTimeout(function () { c.textContent = label; c.classList.remove("done"); }, 1800); };
        if (navigator.clipboard) navigator.clipboard.writeText(c.getAttribute("data-copy")).then(function () { done("Copied"); }, function () { done("Select to copy"); });
        else done("Select to copy");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav && nav.classList.contains("open")) { setDrawer(nav, false); var b = nav.querySelector(".menu-btn"); if (b) b.focus(); }
    });
    if (nav) {
      var onScroll = function () { nav.classList.toggle("scrolled", window.scrollY > 8); };
      onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    }

    /* Mobile page: highlight APK downloads / Google Play for the section in view */
    var segs = document.querySelectorAll(".seg a[href^='#']");
    if (segs.length) {
      var mark = function (id) { segs.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); }); };
      mark(location.hash === "#play" ? "play" : "apk");
      if ("IntersectionObserver" in window) {
        var so = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) mark(x.target.id); }); }, { rootMargin: "-45% 0px -50% 0px" });
        segs.forEach(function (a) { var el = document.querySelector(a.getAttribute("href")); if (el) so.observe(el); });
      }
    }
    /* 3D Videos page: the YouTube player loads only when play is pressed */
    document.querySelectorAll("[data-yt]").forEach(function (a) {
      a.addEventListener("click", function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        var f = document.createElement("iframe");
        f.src = "https://www.youtube-nocookie.com/embed/" + a.getAttribute("data-yt") + "?autoplay=1&rel=0&playsinline=1";
        f.title = a.getAttribute("data-title");
        f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        f.allowFullscreen = true;
        f.className = "vid-frame";
        a.replaceWith(f);
        f.focus();
      });
    });
    /* 3D Videos page: hide the floating WhatsApp button while the sample video
       is on screen, so it never covers the video controls */
    var sample = document.querySelector("[data-sample-video]");
    if (sample && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { document.body.classList.toggle("sample-in-view", en[en.length - 1].isIntersecting); }).observe(sample);
    }
    /* blog before/after pictures: the range input moves the line */
    document.querySelectorAll("[data-ba]").forEach(function (v) {
      var r = v.querySelector("input");
      if (r) r.addEventListener("input", function () { v.style.setProperty("--pos", r.value + "%"); });
    });
    /* blog table of contents: mark the part you are reading */
    var toc = document.querySelector("[data-toc]");
    if (toc) {
      var tocLinks = [].slice.call(toc.querySelectorAll("a")), tocWait = false;
      var tocMark = function () {
        tocWait = false;
        var now = null;
        tocLinks.forEach(function (a) { var h = document.getElementById(a.hash.slice(1)); if (h && h.getBoundingClientRect().top < 160) now = a; });
        tocLinks.forEach(function (a) { if (a === now) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      };
      addEventListener("scroll", function () { if (!tocWait) { tocWait = true; requestAnimationFrame(tocMark); } }, { passive: true });
      tocMark();
    }
    window.qhReveal();
  });

  /* cards with class "lum" glow where the pointer is (mouse and pen only) */
  document.addEventListener("pointermove", function (e) {
    if (e.pointerType === "touch") return;
    var card = e.target.closest && e.target.closest(".lum");
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  /* fade things in as they scroll into view; app.js calls this again
     after it draws the product cards */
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
})();
