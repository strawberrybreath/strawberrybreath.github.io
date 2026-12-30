/* Strawberry Breath · 圣诞主题布置
   依赖 christmas-art.js（window.XmasArt）。由 festival-seasons.js 在节日期间按需加载。
   - 挂饰（彩灯 + 少量松枝 + 铃铛）：所有页面，挂在顶栏下沿；页面下滑后淡出，不挡正文
   - 圣诞帽：首页英文标题首字母 S 上
   - 贺卡入口 + 贺卡：首页英文标题上方
   - 飘落（雪花 / 圣诞帽 / 圣诞树）：首页、文章列表、关于、404；手机只飘小雪花；文章页不飘
   - 两侧雪景：首页、文章列表；仅桌面宽屏且两侧留白足够时显示 */
(function () {
  "use strict";
  function ready(fn) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }

  ready(function () {
    var A = window.XmasArt;
    if (!A || document.documentElement.dataset.xmasReady) return;
    document.documentElement.dataset.xmasReady = "1";
    var P = A.P, body = document.body, cls = body.classList;
    var isArticle = cls.contains("article-page");
    var isHome = cls.contains("home-page") && !cls.contains("archive-page") && !cls.contains("about-page") && !cls.contains("error-page") && !!document.querySelector(".home-wordmark");
    var isArchive = cls.contains("archive-page");
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var svg = function (vb, inner) { return '<svg viewBox="' + vb + '" aria-hidden="true" focusable="false">' + inner + "</svg>"; };
    var fx = function (n) { return n.toFixed(1); };

    /* ---------- 挂饰 ---------- */
    function bulb(x, y, drop, color, dir) {
      var bx = x + dir * drop * .55, by = y + drop;
      return '<line x1="' + fx(x) + '" y1="' + fx(y) + '" x2="' + fx(bx) + '" y2="' + fx(by - 2.6) + '" stroke="#5B4A34" stroke-width="1.1"/>'
        + '<rect x="' + fx(bx - 2.5) + '" y="' + fx(by - 3.4) + '" width="5" height="3.6" rx="1" fill="#6B5A40"/>'
        + '<ellipse cx="' + fx(bx) + '" cy="' + fx(by + 4.6) + '" rx="4.7" ry="6.1" fill="' + color + '"/>'
        + '<ellipse cx="' + fx(bx - 1.4) + '" cy="' + fx(by + 2.6) + '" rx="1.5" ry="2" fill="#fff" opacity=".38"/>';
    }
    function buildGarland() {
      var header = document.querySelector(".site-header");
      if (!header) return;
      var path = "M26 32 C180 64 360 48 620 56 C880 64 1060 44 1214 28";
      var wire = "M14 40 C180 78 360 62 620 70 C880 78 1060 58 1226 36";
      var r = A.rng(20261225);
      var probeOf = function (d) { var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); return p; };
      var s = '<svg viewBox="0 0 1240 132" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">';
      s += '<path d="' + path + '" fill="none" stroke="#8A6B45" stroke-width="2.1" stroke-linecap="round"/>';
      var probe = probeOf(path), len = probe.getTotalLength();
      var clusters = [[.02, 3], [.17, 3], [.34, 2], [.52, 2], [.70, 3], [.86, 3], [.985, 2]];
      clusters.forEach(function (c, k) {
        for (var j = 0; j < c[1]; j++) {
          var t = Math.min(1, Math.max(0, c[0] + (j - (c[1] - 1) / 2) * .022));
          var pt = probe.getPointAtLength(t * len), side = (k + j) % 2 ? 1 : -1;
          s += A.bough(pt.x, pt.y, 26 + r() * 18, side * (26 + r() * 26), 100 + k * 7 + j, { size: .8 + r() * .26, berries: (k + j) % 5 === 1 });
          if (j === 1) s += A.bough(pt.x + 4, pt.y, 18 + r() * 10, -side * (44 + r() * 14), 500 + k, { size: .64 });
        }
      });
      s += '<path d="' + wire + '" fill="none" stroke="#5B4A34" stroke-width="1.3" opacity=".85"/>';
      var wp = probeOf(wire), wl = wp.getTotalLength();
      var colors = [P.red, P.gold, "#3F7A55", "#FFF1D2", P.red, "#FFF1D2", P.gold, "#3F7A55"];
      var total = Math.floor(wl / 38) - 1;
      for (var i = 0; i <= total; i++) {
        var p2 = wp.getPointAtLength((i + .5) / (total + 1) * wl);
        s += bulb(p2.x, p2.y, 6 + (i % 3 === 1 ? 6 : 0) + r() * 3, colors[i % colors.length], i % 2 ? 1 : -1);
      }
      [[.24, P.gold], [.78, P.red]].forEach(function (b, idx) {
        var pt = probe.getPointAtLength(b[0] * len), yb = pt.y + 30 + idx * 4;
        s += '<line x1="' + fx(pt.x) + '" y1="' + fx(pt.y) + '" x2="' + fx(pt.x) + '" y2="' + fx(yb) + '" stroke="#B58738" stroke-width="1"/>'
          + '<circle cx="' + fx(pt.x) + '" cy="' + fx(yb + 6) + '" r="6" fill="' + b[1] + '"/><circle cx="' + fx(pt.x - 1.8) + '" cy="' + fx(yb + 3.8) + '" r="1.8" fill="#fff" opacity=".5"/>'
          + '<rect x="' + fx(pt.x - 2) + '" y="' + fx(yb - .6) + '" width="4" height="3.4" rx="1" fill="' + P.goldLight + '"/>';
      });
      [[352, 60, .82], [716, 64, .96], [980, 56, .84]].forEach(function (b) { s += '<g transform="translate(' + b[0] + " " + b[1] + ") scale(" + b[2] + ')">' + A.bell() + "</g>"; });
      s += '<g transform="translate(206 66)">' + A.berries(3) + '</g><g transform="translate(1116 56) scale(.9)">' + A.berries(9) + "</g></svg>";
      var wrap = document.createElement("div");
      wrap.className = "xmas-garland";
      wrap.setAttribute("aria-hidden", "true");
      wrap.innerHTML = s;
      header.appendChild(wrap);
      // 下滑后挂饰淡出，回到页面顶部再出现，阅读时不挡正文
      var root = document.documentElement, ticking = false;
      var onScroll = function () {
        if (ticking) return; ticking = true;
        requestAnimationFrame(function () { root.classList.toggle("xmas-scrolled", window.scrollY > 60); ticking = false; });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    /* ---------- 首页：贺卡入口 + 圣诞帽 + 贺卡 ---------- */
    function buildHomeTitle() {
      var word = document.querySelector(".home-wordmark");
      if (!word) return;
      var line = word.querySelector(".home-wordmark-line") || word.querySelector("span");
      if (!line || !line.firstChild || line.firstChild.nodeType !== 3) return;

      // 贺卡入口
      var entry = document.createElement("button");
      entry.type = "button";
      entry.className = "xmas-entry";
      entry.setAttribute("aria-haspopup", "dialog");
      entry.innerHTML = '<span class="xmas-entry-icon" aria-hidden="true">' + A.envelope() + '</span><span class="xmas-entry-text">Merry Christmas · A Christmas Letter</span>';
      word.parentNode.insertBefore(entry, word);
      entry.addEventListener("click", openCard);

      // 圣诞帽：毛边中心对准 S 字形中心，毛边下沿压进字形顶部
      var hat = document.createElement("span");
      hat.className = "xmas-hat";
      hat.setAttribute("aria-hidden", "true");
      hat.innerHTML = '<svg viewBox="0 0 160 130" aria-hidden="true" focusable="false">' + A.hatOn() + "</svg>";
      word.classList.add("xmas-wordmark");
      word.appendChild(hat);
      var cv = document.createElement("canvas").getContext("2d");
      var place = function () {
        var txt = line.firstChild, rg = document.createRange();
        rg.setStart(txt, 0); rg.setEnd(txt, 1);
        var ch = rg.getBoundingClientRect(), wr = word.getBoundingClientRect();
        var cs = getComputedStyle(word), fs = parseFloat(cs.fontSize);
        cv.font = cs.fontStyle + " " + cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
        var m = cv.measureText("S"), asc = m.actualBoundingBoxAscent, fAsc = m.fontBoundingBoxAscent || asc;
        var k0 = ch.height / ((m.fontBoundingBoxAscent + m.fontBoundingBoxDescent) || ch.height);
        var top = ch.top + (fAsc - asc) * k0;
        var cx = ch.left + ((m.width || ch.width) - m.actualBoundingBoxLeft + m.actualBoundingBoxRight) / 2 * k0;
        var w = fs * .92, k = w / 160;
        hat.style.width = fx(w) + "px";
        hat.style.left = fx(cx - wr.left - 93 * k) + "px";
        hat.style.top = fx(top - wr.top - 104 * k + fs * .06) + "px";
        // 帽子顶端高出标题框的部分，用标题上边距让出，不压到贺卡入口
        word.style.marginTop = "";
        var hr = hat.getBoundingClientRect(), er = entry.getBoundingClientRect();
        var gap = er.bottom + 6 - hr.top;
        if (gap > 0 && hr.left < er.right && hr.right > er.left) word.style.marginTop = fx(gap) + "px";
      };
      place();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      window.addEventListener("resize", place);
    }

    var card = null, lastFocus = null;
    function buildCard() {
      card = document.createElement("div");
      card.className = "xmas-card-backdrop";
      card.hidden = true;
      card.innerHTML =
        '<div class="xmas-card" role="dialog" aria-modal="true" aria-labelledby="xmas-card-title" tabindex="-1">' +
          '<button class="xmas-card-close" type="button" aria-label="关闭贺卡">×</button>' +
          '<div class="xmas-card-art" aria-hidden="true">' + cardArt() + "</div>" +
          '<div class="xmas-card-body">' +
            '<p class="xmas-card-kicker">December 25 · 圣诞节</p>' +
            '<h2 id="xmas-card-title">给每一位来这里的你</h2>' +
            "<p>谢谢你在这个冬天来到这里。这叠纸上的字，本来就是写给自己看的；有人读，就成了意外的礼物。</p>" +
            "<p>愿这个冬天，有温暖与你相伴。</p>" +
            '<p class="xmas-card-sign">Strawberry Breath</p>' +
          "</div>" +
        "</div>";
      body.appendChild(card);
      card.querySelector(".xmas-card-close").addEventListener("click", closeCard);
      card.addEventListener("click", function (e) { if (e.target === card) closeCard(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && card && !card.hidden) closeCard(); });
    }
    function cardArt() {
      var snow = function (x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s / 72) + ')" style="color:#FFFFFF">' + A.flake() + "</g>"; };
      return '<svg viewBox="0 0 520 210" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
        '<rect width="520" height="210" fill="#E9EFE6"/>' +
        '<path d="M0 160 C110 140 220 156 300 150 C380 144 460 152 520 146 V210 H0Z" fill="#FFFDF8"/>' +
        '<path d="M0 182 C120 172 260 186 380 178 C440 174 490 180 520 176 V210 H0Z" fill="#F1EBDD"/>' +
        '<g transform="translate(92 62) scale(1.05)" style="color:#1E3D2B">' + A.tree() + "</g>" +
        '<g transform="translate(150 96) scale(.62)" style="color:#2C5540">' + A.tree() + "</g>" +
        '<g transform="translate(372 -40) scale(.5)">' + A.snowman() + "</g>" +
        '<g transform="translate(300 160) scale(.86)">' + A.gift(P.red) + "</g>" +
        '<g transform="translate(338 168) scale(.6)">' + A.gift(P.gold) + "</g>" +
        '<text x="260" y="44" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="20" letter-spacing="3" fill="#1E3D2B">A CHRISTMAS LETTER</text>' +
        snow(40, 36, 22) + snow(470, 40, 18) + snow(230, 88, 14) + snow(440, 110, 14) +
        "</svg>";
    }
    function openCard() {
      if (!card) buildCard();
      lastFocus = document.activeElement;
      card.hidden = false;
      document.documentElement.classList.add("xmas-card-open");
      requestAnimationFrame(function () { card.classList.add("is-open"); card.querySelector(".xmas-card-close").focus(); });
    }
    function closeCard() {
      if (!card) return;
      card.classList.remove("is-open");
      card.hidden = true;
      document.documentElement.classList.remove("xmas-card-open");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    /* ---------- 飘落 ---------- */
    function buildFalling() {
      if (reduce) return;
      var layer = document.createElement("div");
      layer.className = "xmas-fall";
      layer.setAttribute("aria-hidden", "true");
      var phone = window.innerWidth < 760;
      var kinds = {
        hat: { vb: "0 0 160 130", w: 58, inner: function () { return A.hatOn(); } },
        tree: { vb: "-46 -6 92 112", w: 46, inner: function () { return A.tree(); } },
        flake: { vb: "-36 -38 72 76", w: 28, inner: function () { return A.flake(); } }
      };
      var order = phone ? ["flake"] : ["flake", "flake", "hat", "flake", "tree", "flake", "flake", "hat", "flake", "tree", "flake", "flake", "flake", "hat", "flake"];
      var r = A.rng(77), count = phone ? 6 : 15, html = "";
      for (var i = 0; i < count; i++) {
        var name = order[i % order.length], k = kinds[name];
        var band = phone ? 5 : 13;
        var pos = i % 2 ? 100 - band * (.2 + r() * .8) : band * (.2 + r() * .8);
        var dur = 15 + r() * 11, delay = r() * 16, sw = (r() - .5) * 70, rot = (r() > .5 ? 1 : -1) * (25 + r() * 45);
        var size = phone ? 16 + r() * 8 : k.w * (.78 + r() * .45);
        var color = name === "flake" ? (r() > .4 ? "#2E6B4E" : "#5F8570") : "inherit";
        var op = name === "flake" ? (phone ? .35 + r() * .2 : .55 + r() * .35) : .9;
        html += '<i style="left:' + pos.toFixed(1) + "%;width:" + size.toFixed(0) + "px;--dur:" + dur.toFixed(1) + "s;--delay:-" + delay.toFixed(1) + "s;--sway:" + sw.toFixed(0) + "px;--rot:" + rot.toFixed(0) + "deg;color:" + color + ";opacity:" + op.toFixed(2) + '">' + svg(k.vb, k.inner()) + "</i>";
      }
      layer.innerHTML = html;
      body.appendChild(layer);
    }

    /* ---------- 两侧雪景（首页 / 文章列表，宽屏） ---------- */
    function buildScene() {
      var layer = document.createElement("div");
      layer.className = "xmas-scene";
      layer.setAttribute("aria-hidden", "true");
      var snow = function (x, y, s) { return '<g transform="translate(' + x + " " + y + ") scale(" + (s / 72) + ')" style="color:#FFFFFF">' + A.flake() + "</g>"; };
      var left = '<div class="xmas-scene-left"><svg viewBox="0 0 320 470" aria-hidden="true" focusable="false">' +
        '<g transform="translate(122 58) scale(2.72)">' + A.bigTree() + "</g>" +
        '<g transform="translate(262 352) scale(.86)" style="color:#2A4E3A">' + A.tree() + "</g>" +
        '<g transform="translate(58 452) scale(1.05)">' + A.gift(P.red) + "</g>" +
        '<g transform="translate(104 462) scale(.74)">' + A.gift(P.greenMid) + "</g>" +
        '<g transform="translate(252 456) scale(.66)">' + A.gift(P.gold) + "</g>" +
        snow(262, 92, 30) + snow(38, 170, 22) + snow(276, 246, 20) + snow(196, 128, 16) + "</svg></div>";
      var right = '<div class="xmas-scene-right"><svg viewBox="0 0 380 470" aria-hidden="true" focusable="false">' +
        '<g transform="translate(214 22)">' + A.snowman() + "</g>" +
        '<g transform="translate(322 336) scale(1.28)" style="color:#234A35">' + A.tree() + "</g>" +
        '<g transform="translate(92 452)">' + A.gift(P.green) + "</g>" +
        '<g transform="translate(140 462) scale(.66)">' + A.gift(P.red) + "</g>" +
        snow(70, 90, 30) + snow(320, 56, 22) + snow(34, 250, 18) + snow(152, 176, 14) + "</svg></div>";
      var ground = '<svg class="xmas-scene-ground" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
        '<path d="M0 44 C90 34 220 46 350 66 C460 82 540 100 590 120 H0Z" fill="#FFFDF8"/>' +
        '<path d="M0 74 C110 64 240 72 400 100 L430 120 H0Z" fill="#EFE8D8"/>' +
        '<path d="M1440 40 C1350 32 1220 44 1090 64 C980 80 900 100 850 120 H1440Z" fill="#FFFDF8"/>' +
        '<path d="M1440 70 C1330 62 1200 70 1040 100 L1010 120 H1440Z" fill="#EFE8D8"/></svg>';
      layer.innerHTML = ground + left + right;
      body.appendChild(layer);
      // 只在两侧真正有留白时出现，宽度跟着留白缩放，不压到正文和卡片
      var main = document.querySelector("main");
      var fit = function () {
        var wide = window.innerWidth >= 1180 && matchMedia("(hover: hover) and (pointer: fine)").matches;
        var free = 0;
        if (wide && main) {
          var minL = Infinity, maxR = 0;
          Array.prototype.forEach.call(main.children, function (el) {
            var b = el.getBoundingClientRect();
            if (b.width > 0 && b.height > 0) { minL = Math.min(minL, b.left); maxR = Math.max(maxR, b.right); }
          });
          if (minL !== Infinity) free = Math.min(minL, window.innerWidth - maxR) - 12;
        }
        var on = free >= 150;
        layer.classList.toggle("is-on", on);
        if (on) layer.style.setProperty("--xmas-side", Math.min(300, free).toFixed(0) + "px");
      };
      fit();
      window.addEventListener("resize", fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    }

    buildGarland();
    if (isHome) buildHomeTitle();
    if (!isArticle) buildFalling();
    if (isHome || isArchive) buildScene();
  });
})();
