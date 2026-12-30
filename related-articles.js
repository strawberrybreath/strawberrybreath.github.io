/* Related reading + issue pager. Keep pagination consistent on every issue page. */
document.addEventListener("DOMContentLoaded", () => {
  const host = document.querySelector("[data-related-reading]");
  if (!host || typeof articles === "undefined" || !Array.isArray(articles)) return;

  const current = location.pathname.split("/").pop() || "index.html";
  const ordered = [...articles].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  const index = ordered.findIndex(item => item.href === current);
  if (index === -1) return;
  const article = ordered[index];

  document.querySelectorAll('.article-pagination').forEach(nav => nav.remove());
  renderRelated(host, ordered, article);
});

function renderRelated(host, ordered, article) {
  const currentTags = new Set(article.tags || []);
  const byHref = new Map(ordered.map(item => [item.href, item]));
  const currentDate = Date.parse((article.date || "") + "T00:00:00");

  const scored = ordered
    .filter(item => item.href !== article.href)
    .map(item => ({
      item,
      sharedTags: (item.tags || []).filter(tag => currentTags.has(tag)),
      dateDistance: Number.isFinite(currentDate) && item.date
        ? Math.abs(Date.parse(item.date + "T00:00:00") - currentDate)
        : Number.MAX_SAFE_INTEGER
    }))
    .filter(entry => entry.sharedTags.length > 0)
    .sort((a, b) =>
      a.dateDistance - b.dateDistance ||
      b.sharedTags.length - a.sharedTags.length ||
      (b.item.date || "").localeCompare(a.item.date || "")
    );

  const related = scored.slice(0, 2).map(entry => ({
    item: entry.item,
    sharedTags: entry.sharedTags
  }));
  if (!related.length) return;

  const heading = document.createElement("div");
  heading.className = "related-reading-heading";
  const kicker = document.createElement("p");
  kicker.className = "related-reading-kicker";
  kicker.textContent = "RELATED READING";
  const title = document.createElement("h2");
  title.id = "related-title";
  title.textContent = "你可能还想读";
  const intro = document.createElement("p");
  intro.className = "related-reading-intro";
  intro.textContent = "优先推荐发布日期相近、并与你正在阅读的文章共享标签的两篇文章。";
  heading.append(kicker, title, intro);

  const grid = document.createElement("div");
  grid.className = "related-reading-grid" + (related.length >= 3 ? " related-reading-grid--three" : "");
  related.forEach(({ item, sharedTags }) => {
    const card = document.createElement("a");
    card.className = "related-reading-card";
    card.href = item.href;
    card.dataset.articleTheme = item.theme || "";
    if (item.image) {
      const media = document.createElement("span");
      media.className = "related-reading-media";
      const badge = document.createElement("span");
      badge.className = "cover-issue";
      const num = /article-(\d+)\.html/i.exec(item.href || "");
      badge.textContent = num ? String(parseInt(num[1], 10)).padStart(2, "0") : "";
      const image = document.createElement("img");
      image.className = "related-reading-image";
      image.src = item.image;
      image.alt = item.imageAlt || "";
      image.loading = "lazy";
      image.decoding = "async";
      media.append(badge, image);
      card.appendChild(media);
    }
    const copy = document.createElement("span");
    copy.className = "related-reading-copy";
    const date = document.createElement("span");
    date.className = "related-reading-category";
    date.textContent = item.dateLabel || item.date || "";
    const cardTitle = document.createElement("strong");
    cardTitle.textContent = item.title;
    const description = document.createElement("span");
    description.className = "related-reading-description";
    description.textContent = item.description || "";
    const tags = document.createElement("span");
    tags.className = "related-reading-tags";
    const shownTags = sharedTags.length ? sharedTags : (item.tags || []).slice(0, 2);
    shownTags.forEach(value => {
      const tag = document.createElement("span");
      tag.textContent = value;
      tags.appendChild(tag);
    });
    copy.append(date, cardTitle, description, tags);
    card.appendChild(copy);
    grid.appendChild(card);
  });
  host.replaceChildren(heading, grid);
}
