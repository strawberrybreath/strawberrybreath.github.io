/* Strawberry Breath · 圣诞主题插画素材（由 festival-seasons.js 在节日期间按需加载）
   手工绘制的内联 SVG：平涂色块 + 细小颗粒 + 轻微的套色层次（复古印刷感），不使用渐变。 */
window.XmasArt = (function () {
  const P = {
    ink: "#2A2622", red: "#BE3B27", redDark: "#8F2B1D", redLight: "#D2604A",
    green: "#1E3D2B", greenMid: "#2C5540", greenLight: "#4F7355", sage: "#8D9A7C",
    cream: "#FBF7EE", paper: "#F4EFE4", gold: "#B58738", goldLight: "#D9B36C", shadow: "#3A322A"
  };
  function rng(seed) { let s = seed % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647) / 2147483647; }
  const f = n => Math.round(n * 10) / 10;

  // 一簇松针：从基点向外扇开的细针
  function needles(cx, cy, dir, len, spread, count, r, color, w) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const a = dir + (r() - .5) * spread;
      const l = len * (.62 + r() * .5);
      const bx = cx + Math.cos(dir + (r() - .5) * .5) * l * .28, by = cy + Math.sin(dir + (r() - .5) * .5) * l * .28;
      const ex = bx + Math.cos(a) * l, ey = by + Math.sin(a) * l;
      out += `<path d="M${f(bx)} ${f(by)} Q${f((bx + ex) / 2 + Math.sin(a) * 2)} ${f((by + ey) / 2 - Math.cos(a) * 2)} ${f(ex)} ${f(ey)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
    }
    return out;
  }

  /* 松枝：一根弯曲的褐色小枝，两侧长满松针，末端带红色浆果 */
  function bough(x, y, len, angle, seed, opts) {
    opts = opts || {};
    const r = rng(seed), w = opts.size || 1;
    const a = angle * Math.PI / 180;
    const ox = x + Math.cos(a) * len, oy = y + Math.sin(a) * len;
    const mx = (x + ox) / 2 + Math.sin(a) * len * .16, my = (y + oy) / 2 - Math.cos(a) * len * .16;
    let s = `<g class="art-bough">`;
    s += `<path d="M${f(x)} ${f(y)} Q${f(mx)} ${f(my)} ${f(ox)} ${f(oy)}" stroke="#5E4630" stroke-width="${f(2.2 * w)}" stroke-linecap="round" fill="none"/>`;
    const steps = Math.round(len / (7 * w)) + 1;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps, px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * mx + t * t * ox, py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * my + t * t * oy;
      const taper = .55 + .55 * Math.sin(Math.PI * Math.min(1, t + .18));
      s += needles(px, py, a + Math.PI / 2, 15 * w * taper, 1.9, 4, r, i % 3 === 0 ? P.greenMid : P.green, 1.5 * w);
      s += needles(px, py, a - Math.PI / 2, 15 * w * taper, 1.9, 4, r, i % 4 === 0 ? P.greenLight : P.green, 1.5 * w);
    }
    s += needles(ox, oy, a, 12 * w, 1.2, 5, r, P.greenMid, 1.4 * w);
    if (opts.berries) {
      for (let i = 0; i < 3; i++) {
        const t = .5 + r() * .5, px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * mx + t * t * ox, py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * my + t * t * oy;
        const rr = (3.2 + r() * 1.6) * w;
        s += `<circle cx="${f(px + (r() - .5) * 8)}" cy="${f(py + (r() - .3) * 9)}" r="${f(rr)}" fill="${P.red}"/><circle cx="${f(px - rr * .3)}" cy="${f(py - rr * .3)}" r="${f(rr * .32)}" fill="#E0796A" opacity=".8"/>`;
      }
    }
    return s + `</g>`;
  }

  /* 圣诞帽：红布弯帽尖 + 白色毛边 + 帽尖绒球（按 76×62 坐标系设计，中心约 (38,34)） */
  function hat(seed) {
    const r = rng(seed || 7);
    let fluff = "";
    for (let i = 0; i < 11; i++) { const x = 19 + i * 6.9, rr = 6.4 + r() * 2.4; fluff += `<circle cx="${f(x)}" cy="${f(47 + Math.sin(i * 1.7) * 1.3)}" r="${f(rr)}" fill="${i % 3 ? "#FFFCF6" : "#F0E8D8"}"/>`; }
    return `<g class="art-hat">
      <path d="M20 47 C14 28 26 10 42 8 C54 6 60 15 55 24 C50 33 36 36 32 47 Z" fill="${P.red}"/>
      <path d="M20 47 C17 32 24 18 36 11 C27 22 26 34 30 47 Z" fill="${P.redDark}" opacity=".5"/>
      <path d="M43 10 C53 11 58 19 53 26 C48 33 38 37 34 44" fill="none" stroke="${P.redDark}" stroke-width="1.5" opacity=".55"/>
      <circle cx="57" cy="20" r="8" fill="#FFFCF6"/><circle cx="55" cy="18" r="2.6" fill="#E9DFCC"/>
      ${fluff}
      <g opacity=".14" fill="#3A322A"><circle cx="28" cy="36" r="1"/><circle cx="40" cy="26" r="1.2"/><circle cx="26" cy="24" r=".9"/><circle cx="46" cy="32" r=".8"/><circle cx="48" cy="17" r=".9"/></g>
    </g>`;
  }

  /* 圣诞帽（标准款）：宽白毛边 + 圆锥红帽身 + 帽尖弯向左侧下垂 + 末端白绒球
     坐标系 160×130：
       毛边  x 34..152, y 78..104（倾斜的圆角长条 + 蓬松云朵边）
       帽身  圆锥，底宽约 100（x 48..152, y 90），顶部在 (105,20) 处转入帽尖
       帽尖  从顶部向左弯折、向左下垂落并渐细，末端在 (11,100) 挂绒球
     层次：帽尖 → 帽身 → 毛边 → 绒球（两个红色形状都是纯色，重叠处无缝）。 */
  function hatOn() {
    const r = rng(31);
    let fluff = `<rect x="34" y="78" width="118" height="25" rx="12.5" fill="#FBF6EC"/>`;
    for (let i = 0; i < 8; i++) { const x = 46 + i * 14.1, rr = 10.4 + r() * 2.2; fluff += `<circle cx="${f(x)}" cy="${f(82 + Math.sin(i * 1.2) * 1.2)}" r="${f(rr)}" fill="${i % 3 ? "#FFFDF8" : "#F3EBD9"}"/>`; }
    for (let i = 0; i < 7; i++) { const x = 50 + i * 14.8, rr = 8.4 + r() * 1.8; fluff += `<circle cx="${f(x)}" cy="${f(100 + (i % 2) * 1.2)}" r="${f(rr)}" fill="${i % 2 ? "#FFFDF8" : "#F6EFE0"}"/>`; }
    return `<g class="art-hatOn">
      <!-- 帽尖：从帽顶向左弯折、向左下垂落并渐细 -->
      <path d="M118 28 C96 10 56 16 36 40 C20 58 4 84 8 102 C12 112 28 108 34 96 L52 92 C58 74 78 54 112 44 Z" fill="${P.red}"/>
      <!-- 帽尖下缘的柔和暗面 -->
      <path d="M12 98 C12 88 22 76 34 62 C48 46 70 32 92 26 C72 34 50 50 36 70 C26 84 20 96 16 104 Z" fill="${P.redDark}" opacity=".28"/>
      <!-- 帽身：圆锥 -->
      <path d="M52 92 C54 64 66 36 88 22 C98 15 114 16 124 26 C136 40 144 66 146 92 Z" fill="${P.red}"/>
      <!-- 帽身右侧暗面 -->
      <path d="M132 90 C132 64 126 42 112 28 C124 44 130 66 132 90 Z" fill="${P.redDark}" opacity=".34"/>
      <!-- 弯折处的一道柔和折痕 -->
      <path d="M104 30 C88 38 70 52 54 72" fill="none" stroke="${P.redDark}" stroke-width="1.8" opacity=".26" stroke-linecap="round"/>
      <!-- 帽身左侧高光 -->
      <path d="M72 78 C76 58 88 40 104 30" fill="none" stroke="#E9836F" stroke-width="2.6" opacity=".26" stroke-linecap="round"/>
      <!-- 毛边 -->
      ${fluff}
      <!-- 绒球：挂在帽尖末端 -->
      <circle cx="12" cy="100" r="14" fill="#FFFDF8"/><circle cx="8" cy="95" r="4.2" fill="#EDE3D0"/><circle cx="18" cy="105" r="2.8" fill="#EFE6D4"/>
    </g>`;
  }

  /* 圣诞树（按 -46..46 × -6..112 坐标系设计，中心 0，底部约 100） */
  function tree() {
    function tier(y, half, h) {
      const top = y - h;
      const pts = [[0, top], [half * .42, top + h * .48], [half * .3, top + h * .5], [half, y], [half * .2, y + 2], [half * .12, y - 3], [-half * .12, y - 3], [-half * .2, y + 2], [-half, y], [-half * .3, top + h * .5], [-half * .42, top + h * .48]];
      return `<path d="${pts.map((p, i) => (i ? "L" : "M") + f(p[0]) + " " + f(p[1])).join(" ")} Z" fill="currentColor"/>`;
    }
    function dots(color, seed) {
      const r = rng(seed); let s = "";
      for (let i = 0; i < 12; i++) { const y = 42 + r() * 46, half = 4 + (y - 40) * .33; const x = (r() - .5) * 2 * half * .8; s += `<circle class="art-dot" cx="${f(x)}" cy="${f(y)}" r="${f(.9 + r() * .6)}" fill="${color}"/>`; }
      return s;
    }
    return `<g class="art-tree">
      <rect x="-3.5" y="86" width="7" height="16" rx="1.5" fill="#5E4630"/>
      ${tier(48, 20, 30)}${tier(68, 28, 26)}${tier(92, 36, 28)}
      ${dots("#2E4E3A", 11)}
      <circle cx="-11" cy="58" r="3.4" fill="${P.red}"/><circle cx="13" cy="78" r="3.4" fill="${P.gold}"/><circle cx="-17" cy="84" r="3" fill="${P.redLight}"/><circle cx="8" cy="46" r="2.6" fill="${P.cream}"/><circle cx="20" cy="92" r="3" fill="${P.red}"/>
      <circle cx="-12.5" cy="56.8" r="1.1" fill="#fff" opacity=".7"/><circle cx="11.4" cy="76.8" r="1.1" fill="#fff" opacity=".7"/>
      <g transform="translate(0 15)"><path d="M0 -7 L2 -1.6 L8 -1 L3.6 2.6 L5 8 L0 5 L-5 8 L-3.6 2.6 L-8 -1 L-2 -1.6 Z" fill="${P.gold}"/><circle cx="0" cy="0" r="1.6" fill="${P.goldLight}"/></g>
    </g>`;
  }

  /* 雪花：六折冰晶，带分叉（-36..36 坐标系） */
  function flake() {
    const arm = `<path d="M0 0 V-30 M0 -11 L-7 -17 M0 -11 L7 -17 M0 -20 L-5 -25 M0 -20 L5 -25 M0 -30 L-3 -33 M0 -30 L3 -33" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/>`;
    let g = `<g class="art-flake">`;
    for (let i = 0; i < 6; i++) g += `<g transform="rotate(${i * 60})">${arm}</g>`;
    return g + `<circle r="3.2" fill="currentColor"/></g>`;
  }

  /* 铃铛：金色铜质，带高光和亮边（按 -20..20 × -6..30 坐标系设计） */
  function bell() {
    return `<g class="art-bell">
      <path d="M0 -2 C-9 -2 -12 6 -13 13 C-14 17 -17 18 -17 21 L17 21 C17 18 14 17 13 13 C12 6 9 -2 0 -2Z" fill="${P.gold}"/>
      <path d="M-4 -1 C-9 2 -10 10 -11 16 C-11 18 -13 19 -14 20 L-6 20 C-8 14 -7 5 -4 -1Z" fill="${P.goldLight}" opacity=".7"/>
      <path d="M2 -1 C8 3 9 11 10 16 C10 18 12 19 14 20 L6 20 C6 13 5 5 2 -1Z" fill="#8C6326" opacity=".5"/>
      <rect x="-18" y="20" width="36" height="3.4" rx="1.7" fill="${P.goldLight}"/>
      <circle cx="0" cy="26" r="3.6" fill="${P.gold}"/><circle cx="-1" cy="25" r="1.1" fill="${P.goldLight}"/>
      <rect x="-2.6" y="-5" width="5.2" height="4" rx="1.2" fill="${P.goldLight}"/>
    </g>`;
  }

  /* 礼物盒：色纸 + 缎带 + 蝴蝶结（0,0 为盒顶中心） */
  function gift(color) {
    color = color || P.red;
    return `<g class="art-gift">
      <rect x="-20" y="0" width="40" height="30" rx="2" fill="${color}"/>
      <rect x="-22" y="-7" width="44" height="9" rx="2" fill="${color}" opacity=".92"/>
      <rect x="-4" y="-7" width="8" height="37" fill="${P.cream}" opacity=".92"/>
      <path d="M0 -7 C-4 -18 -18 -18 -14 -8 C-12 -4 -6 -6 0 -7Z" fill="${P.cream}"/>
      <path d="M0 -7 C4 -18 18 -18 14 -8 C12 -4 6 -6 0 -7Z" fill="${P.cream}"/>
      <circle cx="0" cy="-7" r="3" fill="${P.goldLight}"/>
    </g>`;
  }

  /* 浆果小枝 */
  function berries(seed) {
    const r = rng(seed || 5); let s = `<g class="art-berries"><path d="M0 22 C2 14 1 8 4 0" stroke="#5E4630" stroke-width="1.6" fill="none"/>`;
    for (let i = 0; i < 5; i++) { const x = 4 + (r() - .5) * 16, y = 2 + r() * 14, rr = 2.8 + r() * 1.6; s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${r() > .35 ? P.red : P.redLight}"/><circle cx="${f(x - rr * .3)}" cy="${f(y - rr * .35)}" r="${f(rr * .3)}" fill="#F2B0A3" opacity=".75"/>`; }
    return s + `</g>`;
  }

  /* 雪人（按 -70..70 × 170..430 坐标系设计）：三团雪、礼帽、红围巾、胡萝卜鼻、树枝手、胸前纽扣 */
  function snowman() {
    return `<g class="art-man">
      <ellipse cx="0" cy="414" rx="76" ry="15" fill="#E3DCCB"/>
      <circle cx="0" cy="374" r="62" fill="#FFFDF8"/><path d="M-58 366 C-52 400 -22 424 14 428" fill="none" stroke="#E9E1D0" stroke-width="5" opacity=".8"/>
      <circle cx="0" cy="270" r="44" fill="#FFFDF8"/><path d="M-42 264 C-38 296 -12 312 16 310" fill="none" stroke="#E9E1D0" stroke-width="4" opacity=".75"/>
      <circle cx="0" cy="208" r="32" fill="#FFFDF8"/>
      <circle cx="-10.5" cy="203" r="3.3" fill="#2A2622"/><circle cx="10.5" cy="203" r="3.3" fill="#2A2622"/>
      <circle cx="-11.3" cy="202" r="1" fill="#fff"/><circle cx="9.7" cy="202" r="1" fill="#fff"/>
      <path d="M-3 210 L13 215 L-2 220 Z" fill="#C5682E"/>
      <circle cx="-20" cy="216" r="5" fill="#E7A08F" opacity=".5"/><circle cx="20" cy="216" r="5" fill="#E7A08F" opacity=".5"/>
      <path d="M-30 190 C-30 176 -22 170 -12 168 L14 168 C24 170 32 178 30 190 Z" fill="#2B3A33"/>
      <rect x="-36" y="188" width="72" height="7" rx="3.5" fill="#22302A"/>
      <rect x="-22" y="150" width="44" height="20" rx="2" fill="#22302A"/>
      <rect x="-22" y="167" width="44" height="5" fill="${P.red}"/><rect x="-4.5" y="148" width="9" height="40" fill="${P.gold}" opacity=".9"/>
      <path d="M-30 244 C-44 256 -46 270 -58 268 M58 276 C44 274 36 258 30 242" fill="none" stroke="#5E4630" stroke-width="4" stroke-linecap="round"/>
      <path d="M-56 268 L-70 262 M-58 268 L-66 276 M56 275 L68 266 M57 274 L65 282" stroke="#5E4630" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M-28 226 C-40 232 -36 246 -20 250 L6 258 L8 238 C-6 238 -16 232 -22 224 Z" fill="${P.red}"/>
      <path d="M-8 244 L10 250 L8 288 C4 292 -6 292 -8 288 Z" fill="${P.red}"/>
      <path d="M-7 270 L9 272 M-7 282 L8 284" stroke="${P.redDark}" stroke-width="2" opacity=".55"/>
      <circle cx="0" cy="294" r="3.6" fill="#2A2622"/><circle cx="0" cy="320" r="3.6" fill="#2A2622"/><circle cx="0" cy="346" r="3.6" fill="#2A2622"/>
      <circle cx="-1.2" cy="292.8" r="1" fill="#fff" opacity=".8"/>
    </g>`;
  }

  /* 雪松（场景里的大树）：沿用 tree() 的形状，放大绘制并由上层做轻微色层 */
  function bigTree() {
    function tier(y, half, h) {
      const top = y - h;
      const pts = [[0, top], [half * .42, top + h * .48], [half * .3, top + h * .5], [half, y], [half * .2, y + 2], [half * .12, y - 3], [-half * .12, y - 3], [-half * .2, y + 2], [-half, y], [-half * .3, top + h * .5], [-half * .42, top + h * .48]];
      return `<path d="${pts.map((p, i) => (i ? "L" : "M") + f(p[0]) + " " + f(p[1])).join(" ")} Z" fill="currentColor"/>`;
    }
    const r = rng(404); let speck = "", orn = "";
    for (let i = 0; i < 70; i++) { const y = 36 + r() * 96, half = 7 + (y - 34) * .36; speck += `<circle cx="${f((r() - .5) * 2 * half * .78)}" cy="${f(y)}" r="${f(.8 + r() * 1.1)}" fill="${r() > .45 ? "#3D6A4E" : "#102418"}" opacity="${(0.3 + r() * .3).toFixed(2)}"/>`; }
    for (let i = 0; i < 14; i++) { const y = 44 + r() * 84, half = 7 + (y - 34) * .36; const x = (r() - .5) * 2 * half * .62; const rr = 3 + r() * 2.2; const c = r() > .55 ? P.red : P.gold; orn += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr)}" fill="${c}"/><circle cx="${f(x - rr * .3)}" cy="${f(y - rr * .32)}" r="${f(rr * .3)}" fill="#fff" opacity=".55"/>`; }
    return `<g class="art-big-tree">
      <rect x="-5" y="120" width="10" height="26" rx="2" fill="#4A3824"/>
      <g style="color:#1E3D2B">${tier(72, 34, 50)}${tier(102, 46, 44)}${tier(140, 62, 48)}</g>
      <g style="color:#13291C" opacity=".55">${tier(102, 46, 44)}${tier(140, 62, 48)}</g>
      <g style="color:#2C5540">${tier(72, 34, 50)}</g>
      <g style="color:#1E3D2B">${tier(102, 46, 44)}</g>
      <g style="color:#2C5540">${tier(140, 62, 48)}</g>
      ${speck}${orn}
      <g transform="translate(0 22)"><path d="M0 -9 L2.6 -2 L10 -1.2 L4.6 3.4 L6.4 10.4 L0 6.4 L-6.4 10.4 L-4.6 3.4 L-10 -1.2 L-2.6 -2 Z" fill="${P.gold}"/><circle cx="0" cy="0" r="2" fill="${P.goldLight}"/></g>
    </g>`;
  }

  /* 小信封：红色丝带小信封（贺卡入口） */
  function envelope() {
    return `<svg viewBox="0 0 44 34" width="100%" height="100%" aria-hidden="true">
      <rect x="2" y="6" width="40" height="26" rx="2.5" fill="#FBF7EE" stroke="${P.redDark}" stroke-width="1.4"/>
      <path d="M3 8 L22 21 L41 8" fill="none" stroke="${P.redDark}" stroke-width="1.3" opacity=".7"/>
      <path d="M3 31 L17 19 M41 31 L27 19" fill="none" stroke="${P.redDark}" stroke-width="1" opacity=".4"/>
      <rect x="19.2" y="4" width="5.6" height="27" fill="${P.red}" opacity=".9"/>
      <path d="M22 6 C17 -2 8 0 12 6 C15 8 20 7 22 6Z" fill="${P.red}"/><path d="M22 6 C27 -2 36 0 32 6 C29 8 24 7 22 6Z" fill="${P.red}"/>
      <circle cx="22" cy="6" r="2.6" fill="${P.redDark}"/>
    </svg>`;
  }

  return { P, rng, flake, hat, hatOn, tree, bigTree, snowman, bell, gift, berries, envelope, bough, needles };
})();
