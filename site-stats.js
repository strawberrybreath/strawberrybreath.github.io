/* Live content totals derived from the shared article catalogue. */
document.addEventListener("DOMContentLoaded", () => {
  const target = document.querySelector("[data-site-stats]");
  if (!target || typeof articles === "undefined" || !Array.isArray(articles)) return;
  const tags = new Set(articles.flatMap(item => Array.isArray(item.tags) ? item.tags : []).filter(Boolean));
  const count = articles.length;
  const dates = articles.map(item => item.date).filter(Boolean).sort();
  let since = "";
  if (dates.length) {
    const first = new Date(dates[0] + "T00:00:00");
    if (!isNaN(first)) since = ` · 从 ${first.getFullYear()} 年 ${first.getMonth() + 1} 月写到现在`;
  }
  target.textContent = `${count} 篇 · ${tags.size} 个标签${since}`;
  target.setAttribute("aria-live", "polite");
});
