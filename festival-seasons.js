/* Strawberry Breath · 节日主题调度
   只在节日期间按需加载对应节日的样式与脚本；非节日期间不加载任何额外资源。
   日期按读者浏览器的本地时间判断。
   测试：网址加 ?festival=christmas 强制显示，?festival=off 强制关闭（仅当次访问有效）。 */
(function () {
  "use strict";
  var V = "20261230-xmas-2";
  var BASE = "assets/festivals/";

  // 节日表：from / to 为「月-日」，包含首尾两天；跨年的区间按 from > to 处理
  var SEASONS = [
    { id: "christmas", from: "12-10", to: "01-06", css: "christmas.css", js: ["christmas-art.js", "christmas.js"] }
  ];

  function md(d) { return (d.getMonth() + 1) * 100 + d.getDate(); }
  function parse(s) { var p = s.split("-"); return +p[0] * 100 + +p[1]; }
  function inSeason(s, now) {
    var n = md(now), a = parse(s.from), b = parse(s.to);
    return a <= b ? (n >= a && n <= b) : (n >= a || n <= b);
  }

  var force = null;
  try { force = new URLSearchParams(location.search).get("festival"); } catch (e) {}
  if (force === "off") return;

  var now = new Date(), season = null;
  for (var i = 0; i < SEASONS.length; i++) {
    if (force ? SEASONS[i].id === force : inSeason(SEASONS[i], now)) { season = SEASONS[i]; break; }
  }
  if (!season) return;

  document.documentElement.classList.add("festival-" + season.id);

  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = BASE + season.css + "?v=" + V;
  document.head.appendChild(link);

  // 按顺序加载脚本（素材 → 布置）
  (function next(k) {
    if (k >= season.js.length) return;
    var s = document.createElement("script");
    s.src = BASE + season.js[k] + "?v=" + V;
    s.onload = function () { next(k + 1); };
    document.head.appendChild(s);
  })(0);
})();
