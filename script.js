/* =========================================================
   ✏️  EDIT EVERYTHING ABOUT YOUR WEDDING HERE
   ========================================================= */
const CONFIG = {
  bride: "أسماء",
  groom: "علي",
  // Local time of the ceremony (YYYY-MM-DDTHH:MM:SS)
  date: "2027-01-23T17:00:00",
  rsvpDeadline: "2027-01-09",
  // "ar-EG" → يناير with Arabic digits, "ar-JO" → كانون الثاني, "ar-u-nu-latn" → Western digits
  locale: "ar-EG",

  // RSVP delivery — fill in one or both (leave "" to hide the button)
  whatsapp: "", // international format, digits only, e.g. "962791234567"
  email: "",    // e.g. "ali.and.asmaa@example.com"

  // Milestones (YYYY-MM-DD); each card counts the days since that date
  story: [
    { emoji: "🤝", date: "2026-07-24", title: "أول لقاء" },
    { emoji: "📖", date: "2026-08-07", title: "قراءة الفاتحة" },
    { emoji: "💍", date: "2026-08-26", title: "كتب الكتاب" },
  ],

  // Quiz section is disabled (see the commented <section id="quiz"> in index.html)
  // quiz: [
  //   { q: "مين قال «بحبك» أولاً؟", a: "groom", fun: "قالها فجأة وهو يأكل البيتزا. رومانسي؟ قابل للنقاش." },
  //   { q: "مين الطبّاخ الأفضل؟", a: "bride", fun: "أشهر أطباقه: «كورن فليكس… بس فاخر»." },
  //   { q: "مين يتأخر أكثر في التجهّز؟", a: "groom", fun: "الشعر. دائماً الشعر." },
  //   { q: "مين رح يبكي أولاً في العرس؟", a: "groom", fun: "بكى في تذوّق الكيك… مرتين." },
  //   { q: "مين المفضّل عند القطة؟", a: "bride", fun: "القطة تتحمّله بالكاد." },
  // ],

  events: [
    // "end" is optional; leave it out to show only the start time
    { icon: "💒", title: "الزفّة والسهرة", start: "2027-01-23T17:00", end: "2027-01-23T20:00",
      schedule: [
        { title: "الزفّة", start: "2027-01-23T17:00" },
        { title: "السهرة", start: "2027-01-23T17:15", end: "2027-01-23T20:00" },
      ],
      place: "قاعات النعمان", address: "Numan Halls | عمّان", map: "Numan Halls Amman",
      note: "أحضر المناديل للزفّة، والحذاء المريح للسهرة… العريس سيبكي، والدبكة لن ترحم!" },
  ],

  terms: [
    "أتعهّد بالرقص مرة واحدة على الأقل، حتى لو كانت دبكة عشوائية.",
    "أتعهّد بعدم طلب يد أحد في عرس غيري.",
    "أتعهّد بأكل الكيك… كله إذا لزم الأمر.",
    "أتعهّد بإبعاد هاتفي أثناء الزفّة (المصوّر متكفّل بكل شيء).",
    "أتعهّد بأن أقول للعروس إنها تبدو مذهلة ٣ مرات على الأقل.",
  ],
};

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover)").matches;
const weddingDate = new Date(CONFIG.date);
const L = CONFIG.locale;
const num = (n, digits = 1) => new Intl.NumberFormat(L, { minimumIntegerDigits: digits, useGrouping: false }).format(n);
const fmtDate = (d, opts) => new Date(d).toLocaleDateString(L, opts);
const fmtTime = (d) => new Date(d).toLocaleTimeString(L, { hour: "numeric", minute: "2-digit" });
const coupleNames = `${CONFIG.groom} و${CONFIG.bride}`;
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- Populate text ---------------- */
function fillContent() {
  $$("[data-names]").forEach((el) => (el.textContent = coupleNames));
  $$("[data-initials]").forEach((el) => (el.textContent = `${CONFIG.groom[0]} ♥ ${CONFIG.bride[0]}`));
  $$("[data-bride-plain]").forEach((el) => (el.textContent = CONFIG.bride));
  $$("[data-groom-plain]").forEach((el) => (el.textContent = CONFIG.groom));
  $$("[data-rsvp-deadline]").forEach((el) => (el.textContent = fmtDate(CONFIG.rsvpDeadline, { day: "numeric", month: "long", year: "numeric" })));

  splitWords($("[data-groom]"), CONFIG.groom, 0);
  splitWords($("[data-bride]"), CONFIG.bride, 6);

  $("[data-date-pretty]").textContent = fmtDate(weddingDate, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  $("[data-venue]").textContent = `📍 ${CONFIG.events[0].place} – عمّان`;
  $("[data-sc-weekday]").textContent = fmtDate(weddingDate, { weekday: "long" });
  $("[data-sc-date]").textContent = fmtDate(weddingDate, { month: "long", day: "numeric" });
  $("[data-sc-year]").textContent = num(weddingDate.getFullYear());
  const weddingEnd = CONFIG.events[0]?.end;
  $("[data-sc-time]").textContent = weddingEnd
    ? `من ${fmtTime(weddingDate)} حتى ${fmtTime(weddingEnd)}`
    : "الساعة " + fmtTime(weddingDate);

  document.title = `${coupleNames} — دعوة زفاف 💌`;
}

// Arabic letters join, so names animate word by word rather than letter by letter.
function splitWords(el, text, offset) {
  el.setAttribute("aria-label", text);
  el.innerHTML = text.split(/\s+/)
    .map((w, i) => `<span class="ch" aria-hidden="true" style="--i:${i + offset}">${escapeHtml(w)}</span>`)
    .join(" ");
}

/* ---------------- Envelope intro ---------------- */
function initIntro() {
  const intro = $("#intro");
  const env = $("#envelope");
  let opened = false;

  const open = () => {
    if (opened) return;
    opened = true;
    env.classList.add("open");
    intro.classList.add("opening");
    setTimeout(() => {
      const r = env.getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top, 90);
    }, 900);
    setTimeout(() => {
      intro.classList.add("gone");
      document.body.classList.remove("locked");
      document.body.classList.add("revealed");
      confetti.rain(160);
      window.scrollTo(0, 0);
    }, reduceMotion ? 300 : 2300);
    setTimeout(() => intro.remove(), 3500);
  };

  $("#seal").addEventListener("click", open);
  env.addEventListener("click", open);
}

/* ---------------- Falling petals ---------------- */
function initPetals() {
  if (reduceMotion) return;
  const c = $("#petals");
  const ctx = c.getContext("2d");
  let w, h, dpr, petals = [];
  const colors = ["#f4b6c2", "#f8cdd6", "#eea3b4", "#fbe0e6", "#f1d99a"];

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = c.width = innerWidth * dpr;
    h = c.height = innerHeight * dpr;
    const count = innerWidth < 600 ? 18 : 34;
    while (petals.length < count) petals.push(makePetal(true));
    petals.length = count;
  };

  const makePetal = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : -20 * dpr,
    s: (6 + Math.random() * 8) * dpr,
    vy: (0.4 + Math.random() * 0.8) * dpr,
    vx: (Math.random() - 0.5) * 0.4 * dpr,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.03,
    sway: Math.random() * Math.PI * 2,
    color: colors[(Math.random() * colors.length) | 0],
    flip: Math.random(),
  });

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of petals) {
      p.sway += 0.015;
      p.x += p.vx + Math.sin(p.sway) * 0.6 * dpr;
      p.y += p.vy;
      p.rot += p.vr;
      p.flip += 0.02;
      if (p.y > h + 20 * dpr) Object.assign(p, makePetal(false));
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, Math.abs(Math.cos(p.flip)) * 0.7 + 0.3);
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.s);
      ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.6, p.s * 0.7, p.s * 0.7, 0, p.s);
      ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.7, -p.s * 0.9, -p.s * 0.6, 0, -p.s);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(draw);
  };

  addEventListener("resize", resize);
  resize();
  draw();
}

/* ---------------- Confetti engine ---------------- */
const confetti = (() => {
  const c = $("#confetti");
  const ctx = c.getContext("2d");
  const colors = ["#c9a24d", "#f1d99a", "#e8a1b0", "#6b2d5c", "#ffffff", "#f4b6c2", "#a23c7e"];
  let parts = [], running = false, dpr = 1;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
  };
  addEventListener("resize", resize);
  resize();

  const make = (x, y, vx, vy) => ({
    x: x * dpr, y: y * dpr, vx: vx * dpr, vy: vy * dpr,
    w: (5 + Math.random() * 6) * dpr, h: (8 + Math.random() * 8) * dpr,
    rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
    color: colors[(Math.random() * colors.length) | 0],
    shape: Math.random() < 0.15 ? "heart" : Math.random() < 0.5 ? "circle" : "rect",
    life: 0, tilt: Math.random() * 10,
  });

  const loop = () => {
    ctx.clearRect(0, 0, c.width, c.height);
    parts = parts.filter((p) => p.y < c.height + 40 && p.life < 600);
    for (const p of parts) {
      p.life++;
      p.vy += 0.12 * dpr;
      p.vx *= 0.99;
      p.vy *= 0.99;
      p.x += p.vx + Math.sin((p.life + p.tilt) / 10) * 0.5 * dpr;
      p.y += p.vy;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.shape === "circle") {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === "heart") {
        const s = p.w * 0.9;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s, -s * 0.5, -s * 0.4, -s * 1.2, 0, -s * 0.5);
        ctx.bezierCurveTo(s * 0.4, -s * 1.2, s, -s * 0.5, 0, s * 0.3);
        ctx.fill();
      } else {
        ctx.scale(1, Math.cos(p.life / 6));
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
    if (parts.length) requestAnimationFrame(loop);
    else { running = false; ctx.clearRect(0, 0, c.width, c.height); }
  };

  const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };

  return {
    burst(x, y, n = 80) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 4 + Math.random() * 9;
        parts.push(make(x, y, Math.cos(a) * sp, Math.sin(a) * sp - 5));
      }
      start();
    },
    rain(n = 120) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        parts.push(make(Math.random() * innerWidth, -20 - Math.random() * innerHeight * 0.6, (Math.random() - 0.5) * 3, 2 + Math.random() * 3));
      }
      start();
    },
  };
})();

/* ---------------- Scroll reveal ---------------- */
function initReveal() {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------------- Countdown ---------------- */
function initCountdown() {
  const els = Object.fromEntries($$("[data-cd]").map((el) => [el.dataset.cd, el]));
  const fun = $("#cdFun");
  const jokes = [
    (d) => `يعني تقريباً ${num(d * 3)} فنجان قهوة للعريس المتوتر ☕`,
    (d) => `…أو ${num(d * 2)} مرة ستراجع فيها العروس ترتيب الطاولات 📋`,
    (d) => `وقت كافٍ لتعلّم ${num(Math.max(1, Math.floor(d / 7)))} حركات دبكة جديدة. ابدأ التمرين 🎶`,
    (d) => `أمام القطة ${num(d)} يوماً لتتقبّل الأمر 🐈`,
  ];
  let jokeIdx = 0;

  const set = (key, val) => {
    const v = num(val, 2);
    if (els[key].textContent !== v) {
      els[key].textContent = v;
      els[key].classList.remove("tick");
      void els[key].offsetWidth;
      els[key].classList.add("tick");
    }
  };

  const tick = () => {
    const diff = weddingDate - new Date();
    if (diff <= 0) {
      ["days", "hours", "minutes", "seconds"].forEach((k) => set(k, 0));
      fun.textContent = "تزوّجنا! شكراً لمشاركتنا الفرحة 🎉";
      return;
    }
    const s = Math.floor(diff / 1000);
    set("days", Math.floor(s / 86400));
    set("hours", Math.floor((s % 86400) / 3600));
    set("minutes", Math.floor((s % 3600) / 60));
    set("seconds", s % 60);
    setTimeout(tick, 1000);
  };

  const rotateJoke = () => {
    const days = Math.max(0, Math.ceil((weddingDate - new Date()) / 86400000));
    if (days <= 0) return;
    fun.style.opacity = 0;
    setTimeout(() => {
      fun.textContent = jokes[jokeIdx++ % jokes.length](days);
      fun.style.transition = "opacity .5s";
      fun.style.opacity = 1;
    }, 300);
  };

  tick();
  rotateJoke();
  setInterval(rotateJoke, 5000);
}

/* ---------------- Scratch card ---------------- */
function initScratch() {
  const card = $("#scratchCard");
  const c = $("#scratchCanvas");
  const ctx = c.getContext("2d", { willReadFrequently: true });
  let drawing = false, done = false, last = null, moves = 0, dpr = 1;

  const paint = () => {
    if (done) return;
    const r = card.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = r.width * dpr;
    c.height = r.height * dpr;
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, "#b8913f");
    g.addColorStop(0.3, "#f1d99a");
    g.addColorStop(0.5, "#c9a24d");
    g.addColorStop(0.7, "#f6e3b0");
    g.addColorStop(1, "#a88332");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, r.width, r.height);
    // sparkle noise
    for (let i = 0; i < 260; i++) {
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.35})`;
      ctx.fillRect(Math.random() * r.width, Math.random() * r.height, 1.5, 1.5);
    }
    ctx.fillStyle = "rgba(90, 60, 10, .75)";
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `800 ${Math.max(20, r.width / 14)}px Tajawal, sans-serif`;
    ctx.fillText("✨ امسح هنا ✨", r.width / 2, r.height / 2 - 12);
    ctx.font = `500 ${Math.max(13, r.width / 28)}px Tajawal, sans-serif`;
    ctx.fillText("(بإصبعك أو بالماوس)", r.width / 2, r.height / 2 + 22);
    ctx.globalCompositeOperation = "destination-out";
  };

  const pos = (e) => {
    const r = c.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const scratch = (p) => {
    const radius = Math.max(18, card.clientWidth / 14);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = radius * 2;
    ctx.beginPath();
    ctx.moveTo((last || p).x, (last || p).y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
    ctx.fill();
    last = p;
    if (++moves % 8 === 0) check();
  };

  const check = () => {
    const { data } = ctx.getImageData(0, 0, c.width, c.height);
    let clear = 0, total = 0;
    for (let i = 3; i < data.length; i += 4 * 24) { total++; if (data[i] === 0) clear++; }
    if (clear / total > 0.5) finish();
  };

  const finish = () => {
    if (done) return;
    done = true;
    c.classList.add("done");
    card.classList.add("revealed");
    const r = card.getBoundingClientRect();
    confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 120);
  };

  c.addEventListener("pointerdown", (e) => { drawing = true; last = null; c.setPointerCapture(e.pointerId); scratch(pos(e)); });
  c.addEventListener("pointermove", (e) => { if (drawing) scratch(pos(e)); });
  ["pointerup", "pointercancel"].forEach((t) => c.addEventListener(t, () => { drawing = false; last = null; if (!done) check(); }));

  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(paint, 200); });
  document.fonts?.ready.then(paint);
  paint();
}

/* ---------------- Story timeline ---------------- */
function renderStory() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const daysUnit = (n) => (n >= 3 && n <= 10 ? "أيام" : "يوم");

  $("#storyCards").innerHTML = CONFIG.story.map((s, i) => {
    const days = Math.round((today - new Date(`${s.date}T00:00:00`)) / 86400000);
    return `
    <article class="s-card reveal" style="transition-delay:${i * 0.15}s">
      <div class="s-title">${escapeHtml(s.title)}</div>
      <div class="s-date">${fmtDate(`${s.date}T00:00:00`, { day: "numeric", month: "long", year: "numeric" })}</div>
      <span class="s-icon">${s.emoji}</span>
      <div class="s-divider">♥</div>
      <div class="s-since">${days >= 0 ? "منذ" : "بعد"}</div>
      <div class="s-num" data-days="${Math.abs(days)}">${num(0)}</div>
      <div class="s-unit">${daysUnit(Math.abs(days))}</div>
      <div class="s-foot">♥</div>
    </article>`;
  }).join("");

  const countUp = (el) => {
    const target = Number(el.dataset.days);
    if (reduceMotion) { el.textContent = num(target); return; }
    const start = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      el.textContent = num(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { countUp(e.target); io.unobserve(e.target); }
  }), { threshold: 0.6 });
  $$(".s-num").forEach((el) => io.observe(el));
}

/* ---------------- Quiz ---------------- */
function initQuiz() {
  const q = $("#quizQ"), fun = $("#quizFun"), next = $("#quizNext"), bar = $("#quizBar");
  const btns = $$(".quiz-btn");
  let idx = 0, score = 0;

  const show = () => {
    const item = CONFIG.quiz[idx];
    q.classList.remove("swap"); void q.offsetWidth; q.classList.add("swap");
    q.textContent = item.q;
    fun.textContent = "";
    fun.classList.remove("show");
    next.hidden = true;
    btns.forEach((b) => { b.disabled = false; b.className = "quiz-btn"; b.hidden = false; });
    bar.style.width = `${(idx / CONFIG.quiz.length) * 100}%`;
  };

  const finish = () => {
    bar.style.width = "100%";
    const total = CONFIG.quiz.length;
    const verdict = score === total ? "علامة كاملة! هل تعيش معنا سراً؟ 🕵️"
      : score >= total * 0.6 ? "رائع! واضح أنك منتبه لكل شيء 👏"
      : score > 0 ? "لا بأس! سنخبرك بالباقي في الحفلة 😉"
      : "صفر؟! هل قرأت حكايتنا أصلاً؟ 😂";
    q.classList.remove("swap"); void q.offsetWidth; q.classList.add("swap");
    q.textContent = `نتيجتك: ${num(score)} من ${num(total)}`;
    fun.textContent = verdict;
    btns.forEach((b) => (b.hidden = true));
    next.textContent = "العب مرة أخرى ↻";
    next.hidden = false;
    if (score >= total * 0.6) {
      const r = $("#quizCard").getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top + r.height / 3, 100);
    }
  };

  btns.forEach((b) => b.addEventListener("click", () => {
    const item = CONFIG.quiz[idx];
    const right = b.dataset.pick === item.a;
    if (right) score++;
    btns.forEach((x) => {
      x.disabled = true;
      if (x.dataset.pick === item.a) x.classList.add("correct");
      else if (x === b) x.classList.add("wrong");
      else x.classList.add("dim");
    });
    fun.textContent = (right ? "صح! " : "لا! ") + item.fun;
    fun.classList.add("show");
    next.textContent = idx === CONFIG.quiz.length - 1 ? "اعرض نتيجتي ←" : "السؤال التالي ←";
    next.hidden = false;
    if (right) {
      const r = b.getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    }
  }));

  next.addEventListener("click", () => {
    if (btns[0].hidden) { idx = 0; score = 0; show(); return; }
    idx++;
    idx >= CONFIG.quiz.length ? finish() : show();
  });

  show();
}

/* ---------------- Events ---------------- */
function renderEvents() {
  $("#eventsList").innerHTML = CONFIG.events.map((e, i) => `
    <article class="event glass reveal" style="transition-delay:${i * 0.12}s">
      <span class="event-icon">${e.icon}</span>
      <h3>${escapeHtml(e.title)}</h3>
      <div class="event-time">${e.end ? `${fmtTime(e.start)} – ${fmtTime(e.end)}` : `الساعة ${fmtTime(e.start)}`}</div>
      ${e.schedule ? `<ul class="event-schedule">${e.schedule.map((s) => `
        <li><span>${escapeHtml(s.title)}</span><span>${s.end ? `${fmtTime(s.start)} – ${fmtTime(s.end)}` : fmtTime(s.start)}</span></li>`).join("")}
      </ul>` : ""}
      <div class="event-place">${escapeHtml(e.place)}</div>
      ${e.address ? `<div class="event-address">${escapeHtml(e.address)}</div>` : ""}
      <p class="event-note">${escapeHtml(e.note)}</p>
      <div class="event-actions">
        ${e.address ? `<a class="btn btn-ghost small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.map || `${e.place}, ${e.address}`)}">📍 الخريطة</a>` : ""}
        <button class="btn btn-gold small" data-ics="${i}">📅 أضف للتقويم</button>
      </div>
    </article>`).join("");

  $$("[data-ics]").forEach((b) => b.addEventListener("click", () => downloadIcs(CONFIG.events[b.dataset.ics])));

  if (canHover && !reduceMotion) {
    $$(".event").forEach((card) => {
      card.addEventListener("mousemove", (ev) => {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width - 0.5;
        const y = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transitionDelay = "0s";
        card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => (card.style.transform = ""));
    });
  }
}

function downloadIcs(e) {
  const fmt = (s) => {
    const d = new Date(s);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
  };
  const esc = (s) => String(s || "").replace(/([,;\\])/g, "\\$1");
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Wedding Invite//EN", "BEGIN:VEVENT",
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@wedding`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(e.start)}`, `DTEND:${fmt(e.end || new Date(e.start).getTime() + 2 * 3600000)}`,
    `SUMMARY:${esc(`${coupleNames} — ${e.title}`)}`,
    `LOCATION:${esc([e.place, e.address].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${esc(e.note)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `wedding-${CONFIG.events.indexOf(e) + 1}.ics` });
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------------- Terms & Conditions ---------------- */
function initTerms() {
  const list = $("#termsList");
  list.innerHTML = CONFIG.terms.map((t) => `
    <li><label><input type="checkbox" /><span class="box"></span><span class="term-text">${escapeHtml(t)}</span></label></li>`).join("");
  const boxes = $$("input", list);
  const stamp = $("#stamp");
  list.addEventListener("change", () => {
    const all = boxes.every((b) => b.checked);
    if (all && !stamp.classList.contains("show")) {
      stamp.classList.add("show");
      const r = stamp.getBoundingClientRect();
      setTimeout(() => confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 80), 350);
      navigator.vibrate?.(60);
    } else if (!all) {
      stamp.classList.remove("show");
    }
  });
}

/* ---------------- RSVP ---------------- */
function initRsvp() {
  const form = $("#rsvpForm"), done = $("#rsvpDone"), card = $("#rsvpCard");
  const noBtn = $("#noBtn"), err = $("#rsvpError");
  const countEl = $("#guestCount"), guestFun = $("#guestFun");
  let guests = 1, dodges = 0;

  const guestLine = (n) =>
    n === 1 ? "أنت فقط. ممتاز."
    : n === 2 ? "ومعك شخص مميز! 💕"
    : n === 3 ? "أحضرت الشلّة معك، واضح."
    : n === 4 ? "عائلة كاملة! الكيك بدأ يقلق 🎂"
    : n < 10 ? "هل ستُحضر فريق كرة قدم؟ ⚽"
    : n < 20 ? "باص كامل؟ سنحجز لكم الصف الأول 🚌"
    : "هذه ليست عائلة… هذه عشيرة! أهلاً وسهلاً 😂";

  const toWestern = (s) => s.replace(/[٠-٩]/g, (d) => d.charCodeAt(0) - 0x0660).replace(/[۰-۹]/g, (d) => d.charCodeAt(0) - 0x06f0);
  const setGuests = (n, bump = true) => {
    guests = Math.max(1, Math.floor(n) || 1);
    countEl.value = num(guests);
    guestFun.textContent = guestLine(guests);
    if (bump) { countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump"); }
  };

  $$(".step").forEach((b) => b.addEventListener("click", () => setGuests(guests + Number(b.dataset.step))));
  countEl.addEventListener("focus", () => countEl.select());
  countEl.addEventListener("input", () => {
    const n = parseInt(toWestern(countEl.value).replace(/\D/g, ""), 10);
    if (n > 0) { guests = n; guestFun.textContent = guestLine(n); }
  });
  countEl.addEventListener("change", () => setGuests(guests, false));

  const noLines = [
    "متأكد؟ 🥺",
    "فكّر بالكيك 🎂",
    "القطة رح تزعل 😿",
    "في عصير مفتوح! 🧃",
    "رح نشغّل أغنيتك المفضّلة 🎶",
    "فرصة أخيرة… 👀",
  ];

  let lastDodge = 0;
  const dodge = () => {
    if (dodges >= noLines.length || Date.now() - lastDodge < 350) return;
    lastDodge = Date.now();
    card.classList.add("dodging");
    const cr = card.getBoundingClientRect();
    if (!noBtn.classList.contains("runaway")) {
      const br = noBtn.getBoundingClientRect();
      noBtn.style.left = `${br.left - cr.left}px`;
      noBtn.style.top = `${br.top - cr.top}px`;
      noBtn.classList.add("runaway");
      void noBtn.offsetWidth;
    }
    noBtn.textContent = noLines[dodges];
    dodges++;
    const bw = noBtn.offsetWidth, bh = noBtn.offsetHeight, pad = 12;
    const maxX = cr.width - bw - pad, maxY = cr.height - bh - pad;
    const curX = parseFloat(noBtn.style.left), curY = parseFloat(noBtn.style.top);
    // Never land on top of a field or button, or the form becomes unusable.
    const m = 10;
    const blocked = [...form.querySelectorAll("input, textarea, button, .decline-link")]
      .filter((el) => el !== noBtn)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { l: r.left - cr.left - m, t: r.top - cr.top - m, r: r.right - cr.left + m, b: r.bottom - cr.top + m };
      });
    const free = (px, py) => !blocked.some((o) => px < o.r && px + bw > o.l && py < o.b && py + bh > o.t);
    let x, y, found = false;
    for (let i = 0; i < 80 && !found; i++) {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      y = pad + Math.random() * Math.max(0, maxY - pad);
      found = free(x, y) && Math.hypot(x - curX, y - curY) >= 100;
    }
    if (!found) {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      y = maxY;
    }
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transform = `rotate(${(Math.random() - 0.5) * 20}deg)`;

    if (dodges >= noLines.length) {
      setTimeout(() => {
        noBtn.textContent = "خلص… جاي! 😅";
        noBtn.classList.remove("btn-ghost");
        noBtn.classList.add("btn-primary");
        noBtn.style.transform = "scale(1.05)";
      }, 500);
    }
  };

  noBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") dodge(); });
  noBtn.addEventListener("pointerdown", (e) => {
    if (dodges < noLines.length) { e.preventDefault(); dodge(); }
  });
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (dodges < noLines.length) dodge();
    else form.requestSubmit();
  });

  $("#declineLink").addEventListener("click", () => {
    const name = $("#rsvpName").value.trim();
    if (!name) {
      err.textContent = "اكتب اسمك أولاً لنعرف من سنفتقد 🥲";
      $("#rsvpName").focus();
      return;
    }
    err.textContent = "";
    const msg = $("#rsvpMsg").value.trim();
    const text = `💌 الرد على دعوة زفاف ${coupleNames}\n\nالاسم: ${name}\nالحضور: للأسف لا 💔${msg ? `\nرسالة: ${msg}` : ""}`;
    if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`تأكيد حضور — ${name}`)}&body=${encodeURIComponent(text)}`;
    err.textContent = "سنفتقدك! شكراً لإخبارنا 💕";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#rsvpName").value.trim();
    if (!name) {
      err.textContent = "نحتاج اسمك! (الألقاب مقبولة، لكن «باتمان» محجوز)";
      $("#rsvpName").focus();
      $("#rsvpName").animate([{ transform: "translateX(-6px)" }, { transform: "translateX(6px)" }, { transform: "none" }], { duration: 300, iterations: 2 });
      return;
    }
    err.textContent = "";
    const data = { name, guests, msg: $("#rsvpMsg").value.trim(), at: Date.now() };
    localStorage.setItem("wedding-rsvp", JSON.stringify(data));
    showDone(data, true);
  });

  const showDone = (data, celebrate) => {
    form.hidden = true;
    done.hidden = false;
    const seats = data.guests === 1 ? "مقعداً" : data.guests === 2 ? "مقعدين"
      : data.guests <= 10 ? `${num(data.guests)} مقاعد` : `${num(data.guests)} مقعداً`;
    $("#doneText").textContent = `نراك هناك يا ${data.name}! حجزنا لك ${seats} وقطعة كيك باسمك.`;
    const text = `💌 تأكيد حضور زفاف ${coupleNames}\n\nالاسم: ${data.name}\nالحضور: نعم 🎉\nعدد الأشخاص: ${data.guests}${data.msg ? `\nرسالة: ${data.msg}` : ""}`;
    const actions = [];
    if (CONFIG.whatsapp) actions.push(`<a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}">أرسل عبر واتساب 💬</a>`);
    if (CONFIG.email) actions.push(`<a class="btn btn-gold" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(`تأكيد حضور — ${data.name}`)}&body=${encodeURIComponent(text)}">أرسل عبر الإيميل ✉️</a>`);
    $("#doneActions").innerHTML = actions.length ? `<p style="width:100%;margin:0 0 .4rem">اضغط هنا لتصلنا إجابتك:</p>${actions.join("")}` : "";
    if (celebrate) {
      confetti.rain(200);
      const r = card.getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top + 80, 120);
    }
  };

  $("#rsvpReset").addEventListener("click", () => {
    localStorage.removeItem("wedding-rsvp");
    done.hidden = true;
    form.hidden = false;
    dodges = 0;
    noBtn.className = "btn btn-ghost";
    noBtn.removeAttribute("style");
    noBtn.textContent = "للأسف لا أستطيع";
  });

  try {
    const saved = JSON.parse(localStorage.getItem("wedding-rsvp"));
    if (saved?.name) {
      setGuests(saved.guests, false);
      $("#rsvpName").value = saved.name;
      $("#rsvpMsg").value = saved.msg || "";
      showDone(saved, false);
    }
  } catch {}
}

/* ---------------- Tap hearts ---------------- */
function initTapHearts() {
  if (reduceMotion) return;
  const emojis = ["💖", "💕", "✨", "💗", "🌸", "💍"];
  document.addEventListener("pointerdown", (e) => {
    if (document.body.classList.contains("locked")) return;
    if (e.target.closest("button, a, input, textarea, label, canvas, .quiz-card")) return;
    for (let i = 0; i < 3; i++) {
      const h = document.createElement("span");
      h.className = "tap-heart";
      h.textContent = emojis[(Math.random() * emojis.length) | 0];
      h.style.left = `${e.clientX}px`;
      h.style.top = `${e.clientY}px`;
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 120}px`);
      h.style.setProperty("--rot", `${(Math.random() - 0.5) * 60}deg`);
      h.style.animationDelay = `${i * 80}ms`;
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1700);
    }
  });
}

/* ---------------- Boot ---------------- */
fillContent();
renderStory();
renderEvents();
initTerms();
initIntro();
initPetals();
initReveal();
initCountdown();
initScratch();
// initQuiz();
initRsvp();
initTapHearts();
