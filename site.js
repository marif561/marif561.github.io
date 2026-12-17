(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- theme ---------- */
  function isDark() {
    return root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  }
  var themeBtn = document.getElementById("theme");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var n = isDark() ? "light" : "dark";
    root.dataset.theme = n; store("theme", n); bg.recolor();
  });

  /* ---------- nav ---------- */
  var nav = document.getElementById("nav"), links = document.getElementById("navLinks"), menu = document.getElementById("menu");
  if (menu) menu.addEventListener("click", function () {
    var open = links.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open));
  });
  if (links) links.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { links.classList.remove("open"); }); });
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var navAs = links ? Array.prototype.slice.call(links.querySelectorAll("a")) : [];
  function onScroll() {
    if (nav) nav.classList.toggle("scrolled", scrollY > 8);
    var cur = "";
    sections.forEach(function (s) { if (scrollY + 120 >= s.offsetTop) cur = s.id; });
    navAs.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href").replace("./", "") === "#" + cur); });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- reveal ---------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- BibTeX + filters ---------- */
  document.querySelectorAll(".bib-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var pre = b.closest(".pub").querySelector(".bib");
      pre.hidden = !pre.hidden; b.setAttribute("aria-expanded", String(!pre.hidden));
    });
  });
  document.querySelectorAll(".filter button").forEach(function (b) {
    b.addEventListener("click", function () {
      document.querySelectorAll(".filter button").forEach(function (x) { x.classList.remove("on"); });
      b.classList.add("on");
      var f = b.dataset.f;
      document.querySelectorAll(".pub").forEach(function (p) { p.hidden = f !== "all" && p.dataset.t !== f; });
      document.querySelectorAll(".year-group").forEach(function (g) { g.hidden = !g.querySelector(".pub:not([hidden])"); });
    });
  });

  /* ---------- animated background ---------- */
  var bg = (function () {
    var cv = document.getElementById("bg");
    if (!cv || !cv.getContext) return { recolor: function () {} };
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, raf = 0, t0 = performance.now();
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var mode = store("bg-mode") || "constellation";
    var motion = store("bg-motion") ? store("bg-motion") === "on" : !reduce;
    var col = "63,99,196", pts = [], blobs = [];

    function recolor() { col = isDark() ? "127,156,245" : "63,99,196"; if (!motion) frame(performance.now()); }
    function rand(a, b) { return a + Math.random() * (b - a); }
    function build() {
      var area = W * H, n;
      if (mode === "constellation") {
        n = Math.min(90, Math.round(area / 16000));
        pts = Array.from({ length: n }, function () { return { x: rand(0, W), y: rand(0, H), vx: rand(-.18, .18), vy: rand(-.18, .18) }; });
      } else if (mode === "dots") {
        pts = []; var gap = 34;
        for (var y = gap / 2; y < H; y += gap) for (var x = gap / 2; x < W; x += gap) pts.push({ x: x, y: y, p: Math.random() * 6.28 });
      } else {
        blobs = [0, 1, 2, 3].map(function (i) {
          return { x: rand(.1, .9) * W, y: rand(.05, .6) * H, r: rand(.22, .38) * Math.max(W, H), a: rand(0, 6.28), s: rand(.00006, .00012), o: [.16, .12, .10, .08][i] };
        });
      }
    }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build(); if (!motion) frame(performance.now());
    }
    function frame(now) {
      var t = now - t0;
      ctx.clearRect(0, 0, W, H);
      if (mode === "constellation") {
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          if (motion) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; }
        }
        ctx.lineWidth = 1;
        for (i = 0; i < pts.length; i++) {
          for (var j = i + 1; j < pts.length; j++) {
            var dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
            if (d2 < 19600) {
              ctx.strokeStyle = "rgba(" + col + "," + (0.16 * (1 - Math.sqrt(d2) / 140)).toFixed(3) + ")";
              ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
            }
          }
          ctx.fillStyle = "rgba(" + col + ",.35)";
          ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 1.7, 0, 6.283); ctx.fill();
        }
      } else if (mode === "dots") {
        for (var k = 0; k < pts.length; k++) {
          var q = pts[k], a = motion ? 0.10 + 0.12 * (0.5 + 0.5 * Math.sin(t * 0.0012 + q.p + q.x * 0.01)) : 0.16;
          ctx.fillStyle = "rgba(" + col + "," + a.toFixed(3) + ")";
          ctx.beginPath(); ctx.arc(q.x, q.y, 1.6, 0, 6.283); ctx.fill();
        }
      } else {
        for (var b = 0; b < blobs.length; b++) {
          var o = blobs[b], ang = o.a + (motion ? t * o.s : 0);
          var cx = o.x + Math.cos(ang) * W * 0.08, cy = o.y + Math.sin(ang * 1.3) * H * 0.06;
          var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, o.r);
          g.addColorStop(0, "rgba(" + col + "," + o.o + ")"); g.addColorStop(1, "rgba(" + col + ",0)");
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
        }
      }
    }
    function loop(now) { frame(now); raf = requestAnimationFrame(loop); }
    function start() { cancelAnimationFrame(raf); if (motion && !document.hidden) raf = requestAnimationFrame(loop); else frame(performance.now()); }
    function sync() {
      document.querySelectorAll("[data-bg]").forEach(function (b) { b.classList.toggle("on", b.dataset.bg === mode); b.setAttribute("aria-pressed", String(b.dataset.bg === mode)); });
      var m = document.getElementById("motion");
      if (m) { m.textContent = motion ? "Motion on" : "Motion off"; m.setAttribute("aria-pressed", String(motion)); m.classList.toggle("on", !motion); }
    }
    document.querySelectorAll("[data-bg]").forEach(function (b) {
      b.addEventListener("click", function () { mode = b.dataset.bg; store("bg-mode", mode); build(); sync(); start(); });
    });
    var mb = document.getElementById("motion");
    if (mb) mb.addEventListener("click", function () { motion = !motion; store("bg-motion", motion ? "on" : "off"); sync(); start(); });
    document.addEventListener("visibilitychange", start);
    var rt; addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    recolor(); size(); sync(); start();
    return { recolor: recolor };
  })();
})();
