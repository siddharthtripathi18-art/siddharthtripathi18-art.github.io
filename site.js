/* Builds the pages from content.js. You shouldn't need to edit this file. */
(function () {
  "use strict";
  var S = window.SITE || {};
  var P = window.SITE_PROFILE || {};
  if (P.cv) S.cv = P.cv;
  if (P.photo) S.photo = P.photo;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var finePointer = window.matchMedia("(pointer: fine)").matches;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICONS = {
    mail: '<path d="M4 6h16v12H4z"/><path d="M4 7l8 6 8-6"/>',
    download: '<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>',
    arrow: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    linkedin: '<path d="M5 9v10"/><circle cx="5" cy="5" r="1.2"/><path d="M10 19v-6a3 3 0 0 1 6 0v6"/><path d="M10 9v10"/>',
    social: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/>',
    rocket: '<path d="M12 15l-3-3c1-4 4-8 9-8 0 5-4 8-8 9"/><path d="M9 12H5l2-3h4"/><path d="M12 15v4l3-2v-4"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/>',
    print: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".8"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="M12 8l1.5 2.5L16 12l-2.5 1.5L12 16l-1.5-2.5L8 12l2.5-1.5z"/>'
  };
  var icon = function (n) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.spark) + "</svg>";
  };
  var mailto = "mailto:" + (S.email || "");
  // Case studies come from case-studies/ folders (cases.js); until then the placeholders in content.js show
  var PROJECTS = (window.SITE_CASES && window.SITE_CASES.length) ? window.SITE_CASES : (S.projects || []);
  // Links from content.js (old "linkedin" field still works); empty urls are skipped
  var links = (S.links || (S.linkedin ? [{ label: "LinkedIn", url: S.linkedin }] : [])).filter(function (l) { return l && l.url; });
  var linkIcon = function (l) { var k = String(l.label).toLowerCase(); return ICONS[k] ? k : "link"; };
  var ph = function (label, i) {
    return '<div class="ph v' + ((i % 3) + 1) + '">' + esc(label) + "</div>";
  };
  // An image, a looping muted video, or a placeholder
  var media = function (img, vid, label, i) {
    if (vid) return '<video src="' + esc(vid) + '" muted loop playsinline preload="metadata"' + (img ? ' poster="' + esc(img) + '"' : "") + "></video>";
    if (img) return '<img src="' + esc(img) + '" alt="' + esc(label) + '" loading="lazy">';
    return ph(label, i);
  };
  var gradHeadline = function (t) {
    return esc(t).replace(/\*(.+?)\*/g, '<span class="grad">$1</span>');
  };

  /* ---------- Header + footer (all pages) ---------- */
  function shell(isHome) {
    var base = isHome ? "" : "index.html";
    $("#header").innerHTML =
      '<div class="wrap nav">' +
      '<a class="brand" href="' + (base || "#top") + '">' + esc(S.name) + "</a>" +
      '<nav class="nav-links" aria-label="Main">' +
      '<a href="' + base + '#work">Work</a><a href="' + base + '#services">Services</a>' +
      '<a href="' + base + '#about">About</a><a href="' + base + '#contact">Contact</a></nav>' +
      '<a class="btn btn-primary btn-sm" href="' + esc(mailto) + '">Email me</a></div>';
    $("#footer").innerHTML =
      '<div class="wrap"><span>© ' + new Date().getFullYear() + " " + esc(S.name) + " · " + esc(S.role) + "</span>" +
      "<span>" + links.map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a> · "; }).join("") +
      '<a href="' + esc(mailto) + '">Email</a> · <a href="' + esc(S.cv) + '" download>CV</a></span></div>';
    var header = $("#header");
    var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 20); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function contactBox() {
    return '<div class="aurora" aria-hidden="true"></div>' +
      '<div class="eyebrow">Contact</div>' +
      '<h2>Let\'s make something people <span class="grad">stop for</span></h2>' +
      "<p>" + esc(S.contactText || (S.available + ". Tell me about your product, your team and what you need.")) + "</p>" +
      '<div class="actions">' +
      '<a class="btn btn-primary" href="' + esc(mailto) + '">' + icon("mail") + "Email me</a>" +
      '<a class="btn btn-ghost" href="' + esc(S.cv) + '" download>' + icon("download") + "Download CV</a>" +
      links.map(function (l) { return '<a class="btn btn-ghost" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + icon(linkIcon(l)) + esc(l.label) + "</a>"; }).join("") +
      "</div>" +
      '<a class="mail" href="' + esc(mailto) + '">' + esc(S.email) + "</a>";
  }

  /* ---------- Home page ---------- */
  function home() {
    if (S.name && S.name.indexOf("[") !== 0) document.title = S.name + " | " + S.role;

    $("#hero").innerHTML =
      '<div class="chip"><span class="dot"></span>' + esc(S.available) + "</div>" +
      '<div class="tags">' + esc(S.role) + " · " + esc(S.roleTags) + "</div>" +
      "<h1>" + gradHeadline(S.headline) + "</h1>" +
      '<p class="intro">' + esc(S.intro) + "</p>" +
      '<div class="actions">' +
      '<a class="btn btn-primary" href="' + esc(mailto) + '">' + icon("mail") + "Email me</a>" +
      '<a class="btn btn-ghost" href="' + esc(S.cv) + '" download>' + icon("download") + "Download CV</a></div>";

    $("#stats").innerHTML = (S.stats || []).map(function (s) {
      var todo = /\[/.test(s.value);
      return '<div class="glass stat reveal"><b class="' + (todo ? "todo" : "") + '">' + esc(s.value) + "</b><span>" + esc(s.label) + "</span></div>";
    }).join("");

    $("#bento").innerHTML = PROJECTS.map(function (p, i) {
      return '<a class="glass tile reveal" href="case.html?id=' + encodeURIComponent(p.id) + '">' +
        '<div class="media">' + media(p.cover, p.preview || p.video, "", i) + '<div class="shade"></div></div>' +
        '<span class="tag">' + esc(p.category) + "</span>" +
        '<div class="info"><div><h3>' + esc(p.title) + '</h3><div class="meta">' + esc(p.client) + " · " + esc(p.year) + "</div></div>" +
        '<span class="arrow">' + icon("arrow") + "</span></div></a>";
    }).join("");

    // Tabs + gallery. Real files come from gallery.js (made by "Update website.bat")
    // plus any gallery entries in content.js that have an image or video.
    // Until there is real work, the placeholders from content.js show.
    var real = (window.SITE_GALLERY || []).concat((S.gallery || []).filter(function (g) { return g.image || g.video; }));
    var items = real.length ? real : (S.gallery || []);
    // One tab per category (no "All"), in the order of S.categories; empty ones hidden.
    var used = items.map(function (g) { return g.category; });
    var cats = (S.categories || []).filter(function (c) { return used.indexOf(c) > -1; });
    used.forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); });
    var PER = S.perPage || 25;
    var state = { cat: cats[0], page: 0 };

    var tile = function (g, i) {
      // Keep the original shape when the size is known (gallery.js records it)
      var ratio = g.w && g.h ? ' style="aspect-ratio:' + g.w + " / " + g.h + '"' : "";
      var m = g.video
        ? '<video src="' + esc(g.preview || g.video) + '"' + (g.poster ? ' poster="' + esc(g.poster) + '"' : "") + ' muted loop playsinline preload="none"></video>'
        : media(g.image, "", g.title, i + 1);
      return '<button class="glass g-item in" data-i="' + i + '" aria-label="Open ' + esc(g.title) + '">' +
        '<div class="frame"' + ratio + ">" + m + (g.pdf ? '<span class="tag">PDF</span>' : "") + "</div>" +
        '<div class="cap">' + esc(g.title) + "</div></button>";
    };

    var renderGallery = function (scroll) {
      $("#tabs").innerHTML = cats.map(function (c) {
        var n = used.filter(function (u) { return u === c; }).length;
        return '<button role="tab" aria-selected="' + (c === state.cat) + '" data-cat="' + esc(c) + '">' + esc(c) + ' <span class="count">' + n + "</span></button>";
      }).join("");
      var inCat = [];
      items.forEach(function (g, i) { if (g.category === state.cat) inCat.push(i); });
      var pages = Math.max(1, Math.ceil(inCat.length / PER));
      state.page = Math.min(state.page, pages - 1);
      $("#gallery").innerHTML = inCat.slice(state.page * PER, state.page * PER + PER)
        .map(function (i) { return tile(items[i], i); }).join("");
      var pager = "";
      if (pages > 1) {
        pager = '<button class="btn btn-ghost btn-sm" data-page="' + (state.page - 1) + '"' + (state.page === 0 ? " disabled" : "") + ">" + icon("back") + "Previous</button>";
        pager += '<div class="pages">';
        for (var p = 0; p < pages; p++) {
          pager += '<button data-page="' + p + '"' + (p === state.page ? ' aria-current="page"' : "") + ' aria-label="Page ' + (p + 1) + '">' + (p + 1) + "</button>";
        }
        pager += "</div>";
        pager += '<button class="btn btn-primary btn-sm" data-page="' + (state.page + 1) + '"' + (state.page === pages - 1 ? " disabled" : "") + ">Next page" + icon("arrow") + "</button>";
      }
      $("#pager").innerHTML = pager;
      watchVideos($("#gallery"));
      if (scroll) $("#more").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };

    $("#tabs").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat; state.page = 0;
      renderGallery(false);
    });
    $("#pager").addEventListener("click", function (e) {
      var b = e.target.closest("button[data-page]");
      if (!b || b.disabled) return;
      state.page = +b.dataset.page;
      renderGallery(true);
    });
    renderGallery(false);

    // Lightbox
    var lb = $("#lightbox");
    var close = function () {
      var v = $(".lb-media video", lb);
      if (v) { v.pause(); v.removeAttribute("src"); v.load(); }   // stop and free the big video
      lb.classList.remove("open"); $(".lb-media", lb).innerHTML = "";
      pauseBackground(false);
    };
    $("#gallery").addEventListener("click", function (e) {
      var b = e.target.closest(".g-item");
      if (!b) return;
      var g = items[+b.dataset.i];
      // PDFs: scroll through the first pages, with a button for the full file
      var m = g.pdf ? '<div class="lb-pages">' + (g.pages || []).map(function (src, n) {
            return '<img src="' + esc(src) + '" alt="' + esc(g.title) + " page " + (n + 1) + '" loading="lazy">';
          }).join("") + '</div><div class="lb-actions"><a class="btn btn-primary btn-sm" href="' + esc(g.pdf) + '" target="_blank" rel="noopener">Open full PDF' + icon("arrow") + "</a></div>"
        : g.video ? '<video src="' + esc(g.video) + '" controls autoplay playsinline></video>'
        : g.image ? '<img src="' + esc(g.image) + '" alt="' + esc(g.title) + '">' : ph(g.title, +b.dataset.i + 1);
      pauseBackground(true);
      $(".lb-media", lb).innerHTML = m;
      $(".lb-cap", lb).textContent = g.title + " · " + g.category;
      lb.classList.add("open");
      $(".lb-close", lb).focus();
    });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".lb-close")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && lb.classList.contains("open")) close(); });

    $("#service-list").innerHTML = (S.services || []).map(function (s) {
      return '<div class="glass service reveal"><div class="icon">' + icon(s.icon) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>";
    }).join("");
    $("#tools").innerHTML = (S.tools || []).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");

    $("#photo").innerHTML = S.photo ? '<img src="' + esc(S.photo) + '" alt="' + esc(S.name) + '">' : ph("Your photo", 1);
    $("#about-copy").innerHTML = '<div class="eyebrow">About</div><h2 style="font-size:clamp(32px,4vw,48px);font-weight:800">Hi, I\'m ' + esc(String(S.name).split(" ")[0]) + "</h2>" +
      (S.about || []).map(function (p, i) { return "<p" + (i === 0 ? ' class="lead"' : "") + ">" + esc(p) + "</p>"; }).join("");

    $("#contact-box").innerHTML = contactBox();
  }

  /* ---------- Case study page ---------- */
  function caseStudy() {
    var id = new URLSearchParams(location.search).get("id");
    var list = PROJECTS;
    var idx = Math.max(0, list.findIndex(function (p) { return p.id === id; }));
    var p = list[idx];
    if (!p) { $("#case").innerHTML = '<div class="wrap case-hero"><h1>Project not found</h1></div>'; return; }
    document.title = p.title.replace(/[\[\]]/g, "") + " | " + S.name;
    var next = list[(idx + 1) % list.length];
    var fact = function (k, v) { return '<div class="glass fact"><small>' + k + "</small><div>" + esc(v) + "</div></div>"; };
    var imgs = function (arr) {
      if (!arr || !arr.length) return "";
      return '<div class="case-images">' + arr.map(function (src, i) {
        var one = arr.length % 2 === 1 && i === 0 ? " one" : "";
        var m = /\.(mp4|webm)$/i.test(src) ? '<video src="' + esc(src) + '" controls playsinline preload="metadata"></video>' : '<img src="' + esc(src) + '" alt="" loading="lazy">';
        return '<div class="glass' + one + '">' + m + "</div>";
      }).join("") + "</div>";
    };
    $("#case").innerHTML =
      '<section class="case-hero"><div class="aurora" aria-hidden="true"></div><div class="wrap"><div class="inner">' +
      '<a class="back" href="index.html#work">' + icon("back") + "All work</a>" +
      '<span class="chip" style="align-self:flex-start"><span class="dot"></span>' + esc(p.category) + "</span>" +
      "<h1>" + esc(p.title) + "</h1>" +
      '<p class="summary">' + esc(p.summary) + "</p></div>" +
      '<div class="facts">' + fact("Client", p.client) + fact("Year", p.year) + fact("Role", p.role) + fact("Type", p.category) + "</div>" +
      '<div class="glass case-cover">' + (p.video ? '<video src="' + esc(p.video) + '" autoplay muted loop playsinline' + (p.cover ? ' poster="' + esc(p.cover) + '"' : "") + "></video>"
        : p.cover ? '<img src="' + esc(p.cover) + '" alt="' + esc(p.title) + '">' : ph("Cover image or video", idx)) + "</div>" +
      ((p.results || []).length ? '<div class="results">' + p.results.map(function (r) { return "<span>" + esc(r) + "</span>"; }).join("") + "</div>" : "") +
      "</div></section>" +
      '<section class="wrap">' + (p.sections || []).map(function (s) {
        return '<div class="case-section reveal"><h2>' + esc(s.heading) + '</h2><div class="body">' + (s.paras || [s.text]).filter(Boolean).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + imgs(s.images) + "</div></div>";
      }).join("") +
      (next && next !== p ? '<a class="glass next reveal" href="case.html?id=' + encodeURIComponent(next.id) + '"><div><small>Next project</small><b>' + esc(next.title) + '</b></div><span class="arrow">' + icon("arrow") + "</span></a>" : "") +
      "</section>" +
      '<section class="section"><div class="wrap"><div class="glass contact reveal">' + contactBox() + "</div></div></section>";
  }

  /* ---------- Gentle reveal on scroll ---------- */
  function reveals() {
    var els = $$(".reveal");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Cursor glow + lit card edges (mouse only) ---------- */
  function cursor() {
    if (!finePointer) return;
    var glow = $(".cursor-glow");
    var x = innerWidth / 2, y = innerHeight / 3, tx = x, ty = y, running = false;
    var lit = [], lightQueued = false;
    var tick = function () {
      x += (tx - x) * 0.18; y += (ty - y) * 0.18;
      glow.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      if (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(tick); else running = false;
    };
    // Light only the cards within reach of the cursor (once per frame), so the
    // rest of the page isn't repainted on every mouse move.
    var doLight = function () {
      lightQueued = false;
      var now = [];
      $$(".glass").forEach(function (c) {
        var r = c.getBoundingClientRect();
        if (tx < r.left - 260 || tx > r.right + 260 || ty < r.top - 260 || ty > r.bottom + 260) return;
        c.style.setProperty("--mx", tx - r.left + "px");
        c.style.setProperty("--my", ty - r.top + "px");
        now.push(c);
      });
      lit.forEach(function (c) { if (now.indexOf(c) < 0) { c.style.removeProperty("--mx"); c.style.removeProperty("--my"); } });
      lit = now;
    };
    var light = function () { if (!lightQueued) { lightQueued = true; requestAnimationFrame(doLight); } };
    window.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY;
      glow.classList.add("on");
      light();
      if (reduced) { x = tx; y = ty; glow.style.transform = "translate3d(" + x + "px," + y + "px,0)"; return; }
      if (!running) { running = true; requestAnimationFrame(tick); }
    }, { passive: true });
    window.addEventListener("scroll", light, { passive: true });
    document.addEventListener("pointerleave", function () { glow.classList.remove("on"); });
  }

  /* ---------- Videos play on their own while on screen (muted, looping) ---------- */
  // They pause when scrolled out of view or filtered out, so the page stays light.
  // Only videos that are at least 40% visible play; the rest are paused and unloaded,
  // so at most a handful decode at once.
  var videoIO = null;
  function watchVideos(root) {
    var vids = $$("video", root);
    vids.forEach(function (v) { v.muted = true; v.loop = true; v.playsInline = true; });
    if (reduced) return;
    if (!("IntersectionObserver" in window)) { vids.forEach(function (v) { v.play().catch(function () {}); }); return; }
    if (!videoIO) {
      videoIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var v = en.target;
          if (en.isIntersecting) {
            onScreen.add(v);
            v.preload = "auto";
            if (!viewerOpen) v.play().catch(function () {});
          } else {
            onScreen.delete(v);
            if (!v.paused) v.pause();
          }
        });
      }, { threshold: 0.4 });
    }
    watched = watched.filter(function (v) {
      if (v.isConnected) return true;
      videoIO.unobserve(v); v.removeAttribute("src"); v.load();   // free removed videos
      return false;
    });
    vids.forEach(function (v) { videoIO.observe(v); watched.push(v); });
  }
  var watched = [];
  var onScreen = new Set();
  var viewerOpen = false;
  // While a piece is open full size, everything behind it is paused,
  // then the visible ones carry on when it closes.
  function pauseBackground(pause) {
    viewerOpen = pause;
    watched.forEach(function (v) {
      if (pause) v.pause();
      else if (onScreen.has(v) && v.isConnected && !reduced) v.play().catch(function () {});
    });
  }
  function autoVideos() { watchVideos($(".bento") || document); }

  var page = document.body.dataset.page;
  shell(page === "home");
  if (page === "home") home(); else caseStudy();
  reveals();
  cursor();
  autoVideos();
})();
