(function () {
  const content = document.querySelector("main");
  if (!content) return;

  // ---------- word count & reading time ----------
  const rawText = (content.innerText || content.textContent || "").replace(/\s+/g, " ").trim();
  const han = (rawText.match(/\p{Script=Han}/gu) || []).length;
  const latin = (rawText.match(/[A-Za-z0-9]+(?:['’.-][A-Za-z0-9]+)*/g) || []).length;
  const count = han + latin;
  const words = document.getElementById("reading-words");
  const minutes = document.getElementById("reading-time");
  if (words) words.textContent = count.toLocaleString("zh-CN");
  if (minutes) minutes.textContent = Math.max(1, Math.ceil(count / 400));

  const ring = document.getElementById("reading-ring");
  const pct = document.getElementById("reading-percent");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let celebrated = false;

  // ---------- 读完礼花：全屏 canvas 烟花 + 彩纸 ----------
  function launchFireworks() {
    if (reduceMotion || !document.body) return;
    const canvas = document.createElement("canvas");
    canvas.className = "reading-fireworks";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) { canvas.remove(); return; }

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0, H = 0;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const accent = (getComputedStyle(document.body).getPropertyValue("--accent") || "#A6503D").trim() || "#A6503D";
    const palette = ["#E63F25", "#F0583C", accent, "#F2C14E", "#F6D98B", "#9EC08A", "#FFF1DC", "#E88FA0"];
    const particles = [];
    const rnd = (a, b) => a + Math.random() * (b - a);
    const pick = () => palette[Math.floor(Math.random() * palette.length)];

    function burst(x, y, strong) {
      const total = strong ? 96 : 66;
      for (let i = 0; i < total; i++) {
        const angle = rnd(0, Math.PI * 2);
        const speed = rnd(1.5, 7.2) * (strong ? 1.24 : 1);
        const life = rnd(72, 120);
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - rnd(0.4, 1.8),
          size: rnd(3.2, 7.2),
          color: pick(),
          rot: rnd(0, Math.PI * 2),
          vr: rnd(-0.24, 0.24),
          life, maxLife: life,
          shape: Math.random() < 0.72 ? "rect" : "dot",
          wobble: rnd(0, Math.PI * 6)
        });
      }
    }

    // six bursts: centre → left/right → high centre → two lower sides
    const schedule = [
      { at: 0, x: W * 0.5, y: H * 0.36, strong: true },
      { at: 230, x: W * 0.2, y: H * 0.3 },
      { at: 430, x: W * 0.8, y: H * 0.28 },
      { at: 700, x: W * 0.5, y: H * 0.2 },
      { at: 980, x: W * 0.34, y: H * 0.4 },
      { at: 1120, x: W * 0.66, y: H * 0.42 }
    ];
    const start = performance.now();
    const FLIGHT = 3800;
    let frame = 0;

    function tick(now) {
      const t = now - start;
      ctx.clearRect(0, 0, W, H);
      for (const s of schedule) {
        if (!s.fired && t >= s.at) { s.fired = true; burst(s.x, s.y, !!s.strong); }
      }
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.vy += 0.11;            // gravity
        p.vx *= 0.988;
        p.vy *= 0.988;
        p.wobble += 0.09;
        p.x += p.vx + Math.sin(p.wobble) * 0.55;
        p.y += p.vy;
        p.rot += p.vr;
        p.life--;
        if (p.life <= 0 || p.y > H + 30) { particles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / 26));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        if (p.shape === "rect") {
          ctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.62, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      frame++;
      if (t < FLIGHT || particles.length) {
        window.requestAnimationFrame(tick);
      } else {
        window.removeEventListener("resize", resize);
        canvas.remove();
      }
    }
    window.requestAnimationFrame(tick);
  }

  function celebrate() {
    if (celebrated) return;
    celebrated = true;
    document.body.classList.add("reading-complete");
    window.setTimeout(launchFireworks, 120);
  }

  function update() {
    const rect = content.getBoundingClientRect();
    const start = rect.top + window.scrollY - 90;
    const end = Math.max(start + 1, rect.bottom + window.scrollY - window.innerHeight);
    const raw = (window.scrollY - start) / (end - start);
    const progress = Math.max(0, Math.min(100, Math.round(raw * 100)));
    document.documentElement.style.setProperty("--reading-progress", progress + "%");
    if (ring) {
      ring.style.setProperty("--read-progress", progress + "%");
      ring.setAttribute("aria-label", "阅读进度 " + progress + "%");
    }
    if (pct) pct.textContent = progress + "%";
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (progress >= 100 && scrollable > 240) celebrate();
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  // Article-end / footer back-to-top control.
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
})();
