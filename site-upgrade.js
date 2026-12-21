/* Strawberry Breath · 2026-12 site upgrade
   1. Article likes (CountAPI, one like per browser via localStorage)
   2. "Get update notifications" entry + modal (under the home latest-3 list, above the archive list)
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

  /* ---------- 2. "Get update notifications" entry + modal ---------- */
  const BELL_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M18 16v-5a6 6 0 0 0-4.5-5.8V4.5a1.5 1.5 0 0 0-3 0v.7A6 6 0 0 0 6 11v5l-1.6 1.6a.6.6 0 0 0 .4 1h14.4a.6.6 0 0 0 .4-1L18 16z"/><path d="M9.8 20.2a2.3 2.3 0 0 0 4.4 0"/></svg>';

  function initUpdateNotice() {
    const homeSlot = $("[data-latest-articles]");
    const archiveList = $(".archive-list");
    const isHome = !!(homeSlot && homeSlot.closest(".home-articles"));
    const isArchive = !!(archiveList && !document.body.classList.contains("article-page"));
    if (!isHome && !isArchive) return;
    if ($(".sb-update-modal")) return;

    const entry = document.createElement("div");
    entry.className = "update-notice" + (isArchive ? " update-notice--archive" : "");
    entry.innerHTML =
      '<button class="update-notice-trigger" type="button" aria-haspopup="dialog" aria-controls="update-notice-modal">' +
      BELL_SVG +
      "<span>订阅</span>" +
      "</button>";

    if (isArchive) {
      const archiveTitle = $(".archive-heading h1");
      if (archiveTitle) archiveTitle.insertAdjacentElement("afterend", entry);   // right after the words “文章列表”
      else archiveList.insertAdjacentElement("afterend", entry);
    } else {
      const heading = $(".home-section-heading");
      const title = heading ? $("h2", heading) : null;
      if (title) title.insertAdjacentElement("afterend", entry);   // right after the words “最新文章”
      else homeSlot.insertAdjacentElement("afterend", entry);
    }

    const modal = document.createElement("div");
    modal.className = "wechat-modal sb-update-modal";
    modal.id = "update-notice-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "update-notice-title");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML =
      '<button class="wechat-modal-backdrop" type="button" data-update-close aria-label="关闭订阅弹窗"></button>' +
      '<div class="wechat-modal-panel" role="document">' +
      '<button class="wechat-modal-close" type="button" data-update-close aria-label="关闭">×</button>' +
      '<p class="contact-eyebrow sb-update-eyebrow">UPDATE NOTICE</p>' +
      '<h2 id="update-notice-title">订阅更新</h2>' +
      '<p class="wechat-modal-name">微信公众号 · ' + WECHAT_NAME + "</p>" +
      '<img src="' + WECHAT_QR + '" alt="微信公众号「' + WECHAT_NAME + '」二维码" width="230" height="230" loading="lazy" decoding="async">' +
      '<p class="wechat-modal-note">新文章发布时，会通过公众号直接推到你微信里。<br>不常打扰，只在更新时出现。打开微信 → 扫一扫，或搜索「' + WECHAT_NAME + "」。</p>" +
      "</div>";
    document.body.appendChild(modal);

    const trigger = $(".update-notice-trigger", entry);
    const closeButton = $(".wechat-modal-close", modal);
    let lastFocused = null;
    const isOpen = () => modal.classList.contains("is-open");

    const open = () => {
      lastFocused = document.activeElement;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("wechat-modal-open");
      closeButton.focus();
    };
    const close = () => {
      if (!isOpen()) return;
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("wechat-modal-open");
      const target = lastFocused && lastFocused !== document.body && document.contains(lastFocused) ? lastFocused : trigger;
      if (typeof target.focus === "function") target.focus();
    };

    trigger.addEventListener("click", open);
    $$("[data-update-close]", modal).forEach(button => button.addEventListener("click", close));
    document.addEventListener("keydown", event => {
      if (!isOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButton.focus();
      }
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
      // On phones the reading ring lives in the header only at the top of the page:
      // as soon as the reader scrolls down it stays hidden, no matter which way the page moves.
      document.body.classList.toggle("sb-header-compact", y > 140);
      lastY = y;
      // The floating tools belong to the reading part of the page: once the ending cards,
      // pager or related-reading section reach the lower part of the screen, fade them out
      // so they never sit on top of those cards on a phone.
      const endZone = $(".article-pagination") || $("[data-related-reading]") || $(".related-reading");
      const nearEnd = endZone && endZone.getBoundingClientRect().top < window.innerHeight - 60;
      fab.classList.toggle("is-visible", y > scrollable * 0.3 && !nearEnd);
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
  /* Long reads (12+ sections): a floating "目录" button on desktop/tablet that opens and jumps to the TOC */
  function initLongReadToc() {
    const toc = $(".reading-toc");
    if (!toc || $$("li", toc).length < 12 || $(".longread-jump")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "longread-jump";
    button.setAttribute("aria-label", "打开本文目录");
    button.textContent = "目录";
    document.body.appendChild(button);
    button.addEventListener("click", () => {
      toc.open = true;
      const top = toc.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
    });
    const onScroll = () => button.classList.toggle("is-visible", window.scrollY > 760);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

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

  /* Homepage "编前语 · 此刻": fill the latest-issue line from the shared catalogue */
  function initHomeEditor() {
    const host = $("[data-home-latest]");
    if (!host || typeof articles === "undefined" || !Array.isArray(articles)) return;
    const ordered = [...articles].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    const latest = ordered[0];
    if (!latest) return;
    const num = (latest.href.match(/article-(\d+)\.html/) || [])[1];
    const date = (latest.date || "").replace(/-/g, ".");
    host.innerHTML =
      '<span class="home-latest-label">最新更新 · ' + date + "</span>" +
      '<a href="' + latest.href + '">第 ' + num + " 期 · " + latest.title + "</a>";
  }

  /* Tap any figure in an article to view it larger (pinch-zoom friendly, closes with × / tap / Esc) */
  function initLightbox() {
    if (!$(".article-page .essay-content")) return;
    const images = $$(".essay-content figure img, .witch-hero-image img, .poem-hero-image img");
    if (!images.length || $(".sb-lightbox")) return;
    const box = document.createElement("div");
    box.className = "sb-lightbox";
    box.hidden = true;
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "查看大图");
    box.innerHTML =
      '<button class="sb-lightbox-close" type="button" aria-label="关闭大图">×</button>' +
      '<img class="sb-lightbox-img" alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">' +
      '<p class="sb-lightbox-cap"></p>';
    document.body.appendChild(box);
    const big = $(".sb-lightbox-img", box);
    const cap = $(".sb-lightbox-cap", box);
    const closeButton = $(".sb-lightbox-close", box);
    let lastFocused = null;

    const close = () => {
      if (box.hidden) return;
      box.hidden = true;
      document.body.classList.remove("wechat-modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };
    const open = (source) => {
      lastFocused = source;
      big.src = source.currentSrc || source.src;
      big.alt = source.alt || "";
      const figure = source.closest("figure");
      const caption = figure ? $("figcaption", figure) : null;
      cap.textContent = caption ? caption.textContent.trim() : "";
      cap.hidden = !cap.textContent;
      box.hidden = false;
      document.body.classList.add("wechat-modal-open");
      closeButton.focus();
    };

    images.forEach(image => {
      image.classList.add("is-zoomable");
      image.setAttribute("role", "button");
      image.setAttribute("tabindex", "0");
      image.setAttribute("aria-label", "查看大图：" + (image.alt || "文章图片"));
      image.addEventListener("click", () => open(image));
      image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(image);
        }
      });
    });
    closeButton.addEventListener("click", close);
    box.addEventListener("click", event => { if (event.target === box) close(); });
    document.addEventListener("keydown", event => {
      if (!box.hidden && event.key === "Escape") {
        event.preventDefault();
        close();
      }
    });
  }

  /* Colophon: add issue facts to the closing card, move the like button inside it,
     and sign off with the two cats. */
  const PAW_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><ellipse cx="12" cy="15.6" rx="4.3" ry="3.4"/><circle cx="6" cy="11" r="1.9"/><circle cx="9.8" cy="7.4" r="2"/><circle cx="14.2" cy="7.4" r="2"/><circle cx="18" cy="11" r="1.9"/></svg>';

  function initColophon() {
    const like = $(".article-like");
    if (!like) return;
    if (!$(".cat-editor", like)) {
      const cat = document.createElement("p");
      cat.className = "cat-editor";
      cat.innerHTML = PAW_SVG + "<span>本期由家里的两只猫踩过键盘后审核</span>";
      like.appendChild(cat);
    }
    const ending = $("section[class$='-ending']:not(.lyric-ending)");
    if (!ending || ending.contains(like)) return;
    const meta = $(".article-publication-meta");
    const stamp = meta ? $(".issue-stamp", meta) || $("span", meta) : null;
    const issue = stamp ? stamp.textContent.replace(/^.*·\s*/, "").replace(/\s+/g, " ").trim() : "";
    const words = ($("#reading-words")?.textContent || "").trim();
    const minutes = ($("#reading-time")?.textContent || "").trim();
    const timeEl = meta ? $("time", meta) : null;
    const dt = timeEl ? (timeEl.getAttribute("datetime") || "").replace(/-/g, ".") : "";
    const items = [["期号", issue], ["字数", words ? words + " 字" : ""], ["阅读", minutes ? "约 " + minutes + " 分钟" : ""], ["写于", dt]].filter(item => item[1]);
    if (items.length) {
      const row = document.createElement("p");
      row.className = "colophon-meta";
      row.innerHTML = items.map(item => "<span><b>" + item[0] + "</b><em>" + item[1] + "</em></span>").join("");
      ending.appendChild(row);
    }
    ending.appendChild(like);
  }

  /* Every click answers: a soft accent ripple at the pointer (or at the element's centre
     for keyboard activation). Suppressed when the visitor prefers reduced motion. */
  function initClickEffects() {
    if (reduceMotion) return;
    const SELECTOR = 'a, button, summary, [role="button"], label, .article-list-item, .article-tag, .article-filter-chip, .contact-method, .article-pagination > a, .about-toc a, .related-reading-card, .article-filter-reset, .sb-lightbox, .is-zoomable';
    let lastTime = 0;
    const burst = (x, y) => {
      const now = performance.now();
      if (now - lastTime < 45) return;
      lastTime = now;
      const dot = document.createElement("span");
      dot.className = "click-burst";
      dot.style.left = x + "px";
      dot.style.top = y + "px";
      document.body.appendChild(dot);
      const remove = () => dot.remove();
      dot.addEventListener("animationend", remove, { once: true });
      setTimeout(remove, 1000);
    };
    document.addEventListener("pointerdown", event => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const target = event.target.closest ? event.target.closest(SELECTOR) : null;
      if (!target) return;
      burst(event.clientX, event.clientY);
    }, { passive: true });
    document.addEventListener("click", event => {
      if (event.detail !== 0) return; // keyboard (Enter / Space) activation only
      const target = event.target.closest ? event.target.closest(SELECTOR) : null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
  }

  const start = () => {
    initArticleLike();
    initColophon();
    initHomeEditor();
    initUpdateNotice();
    initCardBadges();
    initMobileReadingTools();
    initLongReadToc();
    initLightbox();
    initGalleryDots();
    initClickEffects();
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
