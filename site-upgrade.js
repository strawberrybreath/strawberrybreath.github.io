/* Strawberry Breath · 2026-12 site upgrade
   1. Article likes (CountAPI, one like per browser via localStorage)
   2. WeChat official account follow card (article / home / about) + footer entry
   3. Like badges on home + archive cards
   4. Mobile compact header, floating contents/back-to-top, cat gallery dots */
(() => {
  const API = "https://countapi.mileshilliard.com/api/v1";
  const LIKE_PREFIX = "strawberrybreath_like_";
  const STORAGE_KEY = "strawberrybreath_liked_articles";
  const WECHAT_QR = "assets/二维码-公众号.jpg";
  const WECHAT_NAME = "草莓味口气";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ---------- likes storage ---------- */
  let liked = new Set();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) liked = new Set(parsed.filter(value => typeof value === "string"));
  } catch (error) {
    liked = new Set();
  }
  const rememberLike = href => {
    liked.add(href);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(liked)));
    } catch (error) {
      /* storage unavailable: the like still counts for this page view */
    }
  };

  /* ---------- CountAPI helpers ---------- */
  const keyFor = href => LIKE_PREFIX + String(href || "")
    .replace(/\.html?$/i, "")
    .replace(/[^a-z0-9_-]/gi, "-")
    .toLowerCase();

  async function readCount(href) {
    try {
      const response = await fetch(API + "/get/" + encodeURIComponent(keyFor(href)), {
        mode: "cors",
        cache: "no-store",
        credentials: "omit"
      });
      if (response.status === 404) return 0;
      if (!response.ok) return null;
      const data = await response.json();
      const value = Number(data && data.value);
      return Number.isFinite(value) ? value : null;
    } catch (error) {
      return null;
    }
  }

  async function addCount(href) {
    try {
      const response = await fetch(API + "/hit/" + encodeURIComponent(keyFor(href)), {
        mode: "cors",
        cache: "no-store",
        credentials: "omit"
      });
      if (!response.ok) return null;
      const data = await response.json();
      const value = Number(data && data.value);
      return Number.isFinite(value) ? value : null;
    } catch (error) {
      return null;
    }
  }

  const HEART_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20.3c-.3 0-.6-.1-.8-.3C7.1 16.5 3 13.2 3 8.9 3 6.2 5.1 4 7.8 4c1.6 0 3.1.8 4.2 2.1C13.1 4.8 14.6 4 16.2 4 18.9 4 21 6.2 21 8.9c0 4.3-4.1 7.6-8.2 11.1-.2.2-.5.3-.8.3z"/></svg>';

  /* ---------- 1. article like button ---------- */
  function initArticleLike() {
    if (!document.body.classList.contains("article-page")) return;
    const current = location.pathname.split("/").pop() || "";
    if (!/^article-\d+\.html$/i.test(current)) return;
    const anchor = $("[data-related-reading]") || $(".article-ending.site-footer");
    if (!anchor || $(".article-like")) return;

    const section = document.createElement("section");
    section.className = "article-like";
    section.setAttribute("aria-label", "点赞");
    section.innerHTML =
      '<button class="like-button" type="button" aria-pressed="false" data-like-button>' +
      HEART_SVG +
      '<span class="like-label">喜欢这篇</span>' +
      '<span class="like-count" data-like-count>…</span>' +
      "</button>" +
      '<p class="like-note" data-like-note>如果喜欢这篇文章，可以点个赞。每个浏览器可点一次。</p>';
    anchor.insertAdjacentElement("beforebegin", section);

    const button = $("[data-like-button]", section);
    const countEl = $("[data-like-count]", section);
    const note = $("[data-like-note]", section);
    let already = liked.has(current);
    let count = null;
    let failed = false;
    let busy = false;
    let message = "";

    const paint = () => {
      button.disabled = already || failed || busy;
      button.setAttribute("aria-pressed", String(already));
      const shown = failed ? "—" : (count === null ? "…" : count.toLocaleString("zh-CN"));
      countEl.textContent = shown;
      button.setAttribute(
        "aria-label",
        (already ? "已喜欢这篇，当前 " : "喜欢这篇，当前 ") + (failed ? "暂无" : shown) + " 人喜欢"
      );
      note.textContent = message || (
        failed
          ? "点赞统计暂时不可用，请稍后再试。"
          : already
            ? "已记录你的喜欢，谢谢！每个浏览器可点一次。"
            : "如果喜欢这篇文章，可以点个赞。每个浏览器可点一次。"
      );
    };

    paint();
    readCount(current).then(value => {
      if (value === null) failed = true;
      else count = value;
      paint();
    });

    button.addEventListener("click", async () => {
      if (already || failed || busy) return;
      busy = true;
      message = "";
      paint();
      const value = await addCount(current);
      busy = false;
      if (value === null) {
        message = "点赞没有成功，请稍后再试。";
      } else {
        count = value;
        already = true;
        rememberLike(current);
      }
      paint();
    });
  }

  /* ---------- 2. WeChat follow card ---------- */
  function createWechatCard(modifier) {
    const card = document.createElement("section");
    card.className = "wechat-follow" + (modifier ? " wechat-follow--" + modifier : "");
    card.setAttribute("aria-label", "关注微信公众号");
    card.innerHTML =
      '<div class="wechat-follow-copy">' +
      '<p class="wechat-follow-kicker">WECHAT · 微信公众号</p>' +
      "<h2>在微信公众号继续读</h2>" +
      "<p>网站所有文章都会同步更新到微信公众号「" + WECHAT_NAME + "」。打开微信，扫描右侧二维码，或在微信里搜索公众号名称即可关注。</p>" +
      '<p class="wechat-follow-note">打开微信 → 扫一扫，或搜索「' + WECHAT_NAME + "」。</p>" +
      "</div>" +
      '<div class="wechat-follow-qr">' +
      '<img src="' + WECHAT_QR + '" alt="微信公众号「' + WECHAT_NAME + '」二维码" width="132" height="132" loading="lazy" decoding="async">' +
      "<span>" + WECHAT_NAME + "</span>" +
      "</div>";
    return card;
  }

  function initWechatCard() {
    const body = document.body;
    if (body.classList.contains("article-page")) {
      const related = $("[data-related-reading]");
      if (related && !$(".wechat-follow")) {
        related.insertAdjacentElement("beforebegin", createWechatCard(""));
      }
      return;
    }
    if (body.classList.contains("about-page")) {
      const contact = $("#contact");
      if (contact && !$(".wechat-follow")) {
        contact.appendChild(createWechatCard("about"));
      }
      return;
    }
    if (body.classList.contains("home-page")) {
      const homeArticles = $(".home-articles");
      if (homeArticles && !$(".wechat-follow")) {
        homeArticles.insertAdjacentElement("afterend", createWechatCard(""));
      }
    }
  }

  function initFooterWechat() {
    const identity = $(".site-footer .footer-identity");
    if (!identity || $(".footer-wechat")) return;
    const details = document.createElement("details");
    details.className = "footer-wechat";
    details.innerHTML =
      "<summary>微信公众号</summary>" +
      '<div class="footer-wechat-panel">' +
      '<img src="' + WECHAT_QR + '" alt="微信公众号「' + WECHAT_NAME + '」二维码" width="150" height="150" loading="lazy" decoding="async">' +
      "<p><strong>" + WECHAT_NAME + "</strong>微信扫一扫，或搜索公众号名称关注。网站文章会同步更新。</p>" +
      "</div>";
    identity.appendChild(details);
    document.addEventListener("click", event => {
      if (details.open && !details.contains(event.target)) details.open = false;
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && details.open) details.open = false;
    });
  }

  /* ---------- 3. like badges on article cards ---------- */
  function initCardBadges() {
    const cards = $$(".article-list-item");
    if (!cards.length) return;
    const targets = [];
    const seen = new Set();
    cards.forEach(card => {
      const link = $("h3 a[href]", card) || $(".article-list-copy a[href]", card) || $("a[href]", card);
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!/^article-\d+\.html$/i.test(href) || seen.has(href)) return;
      seen.add(href);
      const host = $(".article-list-meta", card) || $(".article-list-copy", card);
      if (host) targets.push({ href, host });
    });
    if (!targets.length) return;

    const paintBadge = (host, value) => {
      if (!(value > 0)) return;
      let badge = $(".article-like-badge", host);
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "article-like-badge";
        badge.title = "喜欢这篇文章的人数";
        badge.innerHTML = HEART_SVG + "<b></b>";
        host.appendChild(badge);
      }
      $("b", badge).textContent = value.toLocaleString("zh-CN");
      badge.setAttribute("aria-label", value + " 人喜欢");
    };

    let cursor = 0;
    const worker = async () => {
      while (cursor < targets.length) {
        const target = targets[cursor++];
        const value = await readCount(target.href);
        paintBadge(target.host, value);
      }
    };
    Promise.all([worker(), worker(), worker()]).catch(() => {});
  }

  /* ---------- 4a. mobile compact header + floating tools ---------- */
  function initMobileReadingTools() {
    if (!document.body.classList.contains("article-page")) return;
    const fab = document.createElement("div");
    fab.className = "sb-fab";
    fab.innerHTML =
      '<button type="button" class="sb-fab-toc" aria-label="打开本文目录">目录</button>' +
      '<button type="button" class="sb-fab-top" aria-label="返回顶端">↑</button>';
    document.body.appendChild(fab);

    const tocButton = $(".sb-fab-toc", fab);
    const topButton = $(".sb-fab-top", fab);
    const behavior = reduceMotion ? "auto" : "smooth";

    const toc = $(".reading-toc");
    if (!toc) {
      tocButton.hidden = true;
    } else {
      tocButton.addEventListener("click", () => {
        toc.open = true;
        const header = $(".site-header");
        const offset = (header ? header.getBoundingClientRect().height : 0) + 12;
        const top = toc.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, top), behavior });
      });
    }
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior }));

    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (y < 80) {
        document.body.classList.remove("sb-header-compact");
      } else if (y > lastY + 4 && y > 140) {
        document.body.classList.add("sb-header-compact");
      } else if (y < lastY - 4) {
        document.body.classList.remove("sb-header-compact");
      }
      lastY = y;
      fab.classList.toggle("is-visible", y > scrollable * 0.3);
    };
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* ---------- 4b. cat gallery dots ---------- */
  function initGalleryDots() {
    const gallery = $(".about-cats-gallery");
    if (!gallery) return;
    const track = $(".about-cats-track", gallery);
    if (!track) return;
    const dots = document.createElement("div");
    dots.className = "about-cats-dots";
    dots.setAttribute("aria-label", "猫咪照片分页");
    gallery.insertAdjacentElement("afterend", dots);

    let pages = 1;
    const paint = () => {
      const max = Math.max(0, track.scrollWidth - track.clientWidth);
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      const active = Math.round(ratio * (pages - 1));
      Array.from(dots.children).forEach((dot, index) => {
        if (index === active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const build = () => {
      pages = Math.max(1, Math.ceil(track.scrollWidth / Math.max(1, track.clientWidth)));
      if (pages <= 1) {
        dots.replaceChildren();
        dots.hidden = true;
        return;
      }
      dots.hidden = false;
      if (dots.children.length !== pages) {
        dots.replaceChildren();
        for (let index = 0; index < pages; index += 1) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.setAttribute("aria-label", "第 " + (index + 1) + " 页，共 " + pages + " 页");
          dot.addEventListener("click", () => {
            const max = track.scrollWidth - track.clientWidth;
            track.scrollTo({
              left: pages > 1 ? (max * index) / (pages - 1) : 0,
              behavior: reduceMotion ? "auto" : "smooth"
            });
          });
          dots.appendChild(dot);
        }
      }
      paint();
    };

    track.addEventListener("scroll", () => requestAnimationFrame(paint), { passive: true });
    window.addEventListener("resize", build, { passive: true });
    window.addEventListener("load", build, { once: true });
    build();
  }

  const start = () => {
    initArticleLike();
    initWechatCard();
    initFooterWechat();
    initCardBadges();
    initMobileReadingTools();
    initGalleryDots();
  };

  /* Deferred scripts run at readyState "interactive", before DOMContentLoaded
     listeners registered by articles-data.js, related-articles.js and
     reading-enhancements.js. Wait for DOMContentLoaded so the cards, issue pager
     and table of contents already exist. */
  if (document.readyState === "complete") {
    start();
  } else {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  }
})();
