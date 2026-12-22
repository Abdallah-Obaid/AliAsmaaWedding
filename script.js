/* =========================================================
   ✏️  EDIT EVERYTHING ABOUT YOUR WEDDING HERE
   ========================================================= */
const CONFIG = {
  bride: "Asmaa",
  groom: "Ali",
  // Local time of the ceremony (YYYY-MM-DDTHH:MM:SS)
  date: "2027-01-23T17:00:00",
  rsvpDeadline: "January 9, 2027",

  // RSVP delivery — fill in one or both (leave "" to hide the button)
  whatsapp: "", // international format, digits only, e.g. "962791234567"
  email: "",    // e.g. "ali.and.asmaa@example.com"

  story: [
    { emoji: "☕", date: "Spring 2019", title: "The Coffee Incident",
      text: "She ordered a caramel latte. He grabbed it by \"mistake\". Neither of them has admitted fault to this day." },
    { emoji: "🍝", date: "Summer 2019", title: "The First Date",
      text: "He booked a fancy dinner. She ate half of his pasta. He knew right then that this was the one." },
    { emoji: "🗺️", date: "2021", title: "The First Road Trip",
      text: "Google Maps said 3 hours. It took 7. They still argue about who was navigating." },
    { emoji: "🐈", date: "2023", title: "The Cat Joined",
      text: "They adopted a cat. The cat now runs the household and has final approval on all decisions." },
    { emoji: "💍", date: "2026", title: "The Proposal",
      text: "He got down on one knee. She thought he dropped his phone. She said YES (after laughing for a full minute)." },
  ],

  quiz: [
    { q: "Who said \"I love you\" first?", a: "groom", fun: "He blurted it out mid-pizza. Romantic? Debatable." },
    { q: "Who is the better cook?", a: "bride", fun: "His signature dish is \"cereal, but fancy\"." },
    { q: "Who takes longer to get ready?", a: "groom", fun: "The hair. It's always the hair." },
    { q: "Who will cry first at the wedding?", a: "groom", fun: "He cried at the cake tasting. Twice." },
    { q: "Who is the cat's favourite?", a: "bride", fun: "The cat tolerates him. Barely." },
  ],

  events: [
    { icon: "💒", title: "Ceremony", start: "2027-01-23T17:00", end: "2027-01-23T18:00",
      place: "Rose Garden Chapel", address: "123 Blossom Street, Amman",
      note: "Tissues recommended. The groom WILL cry." },
    { icon: "🥂", title: "Reception", start: "2027-01-23T18:30", end: "2027-01-23T22:30",
      place: "The Grand Ballroom", address: "45 Celebration Ave, Amman",
      note: "Dinner, cake & questionable dance moves." },
    { icon: "🕺", title: "After Party", start: "2027-01-23T22:30", end: "2027-01-24T00:30",
      place: "Skyline Rooftop", address: "45 Celebration Ave, Amman",
      note: "Bring comfy shoes. You have been warned." },
  ],

  terms: [
    "I will dance at least once, even if it's just \"the sprinkler\".",
    "I will NOT propose at someone else's wedding.",
    "I will eat the cake. All of it, if necessary.",
    "I will put my phone away during the vows (the photographer has it covered).",
    "I will tell the bride she looks stunning at least 3 times.",
  ],
};

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = matchMedia("(hover: hover)").matches;
const weddingDate = new Date(CONFIG.date);
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- Populate text ---------------- */
function fillContent() {
  const names = `${CONFIG.groom} & ${CONFIG.bride}`;
  $$("[data-names]").forEach((el) => (el.textContent = names));
  $$("[data-initials]").forEach((el) => (el.textContent = `${CONFIG.groom[0]}&${CONFIG.bride[0]}`));
  $$("[data-bride-plain]").forEach((el) => (el.textContent = CONFIG.bride));
  $$("[data-groom-plain]").forEach((el) => (el.textContent = CONFIG.groom));
  $$("[data-rsvp-deadline]").forEach((el) => (el.textContent = CONFIG.rsvpDeadline));

  splitLetters($("[data-groom]"), CONFIG.groom, 0);
  splitLetters($("[data-bride]"), CONFIG.bride, CONFIG.groom.length + 2);

  $("[data-date-pretty]").textContent = weddingDate.toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  $("[data-sc-weekday]").textContent = weddingDate.toLocaleDateString("en-US", { weekday: "long" });
  $("[data-sc-date]").textContent = weddingDate.toLocaleDateString("en-US", { month: "long", day: "numeric" });
  $("[data-sc-year]").textContent = weddingDate.getFullYear();
  $("[data-sc-time]").textContent = "at " + weddingDate.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

  document.title = `${names} — You're Invited! 💌`;
}

function splitLetters(el, text, offset) {
  el.setAttribute("aria-label", text);
  el.innerHTML = [...text]
    .map((ch, i) => `<span class="ch" aria-hidden="true" style="--i:${i + offset}">${ch === " " ? "&nbsp;" : escapeHtml(ch)}</span>`)
    .join("");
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
    (d) => `That's about ${(d * 3).toLocaleString()} cups of coffee for the nervous groom ☕`,
    (d) => `…or roughly ${(d * 2).toLocaleString()} times the bride re-checks the seating chart 📋`,
    (d) => `Enough time to learn ${Math.max(1, Math.floor(d / 14))} new dance moves. Start practising 💃`,
    (d) => `The cat has ${d.toLocaleString()} days left to accept this 🐈`,
  ];
  let jokeIdx = 0;

  const set = (key, val) => {
    const v = String(val).padStart(2, "0");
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
      fun.textContent = "We're married! Thank you for celebrating with us 🎉";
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
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `600 ${Math.max(18, r.width / 16)}px Quicksand, sans-serif`;
    ctx.fillText("✨ Scratch me ✨", r.width / 2, r.height / 2 - 10);
    ctx.font = `500 ${Math.max(12, r.width / 30)}px Quicksand, sans-serif`;
    ctx.fillText("(use your finger or mouse)", r.width / 2, r.height / 2 + 22);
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
  $("#timeline").innerHTML = CONFIG.story.map((s) => `
    <div class="t-item reveal">
      <div class="t-dot">${s.emoji}</div>
      <div class="t-card glass">
        <div class="t-date">${escapeHtml(s.date)}</div>
        <div class="t-title">${escapeHtml(s.title)}</div>
        <p class="t-text">${escapeHtml(s.text)}</p>
      </div>
    </div>`).join("");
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
    const verdict = score === total ? "Perfect score! Are you secretly living with us? 🕵️"
      : score >= total * 0.6 ? "Impressive! You clearly pay attention. 👏"
      : score > 0 ? "Not bad! We'll fill you in at the reception. 😉"
      : "Zero?! Did you even read the story section? 😂";
    q.classList.remove("swap"); void q.offsetWidth; q.classList.add("swap");
    q.textContent = `You scored ${score} / ${total}`;
    fun.textContent = verdict;
    btns.forEach((b) => (b.hidden = true));
    next.textContent = "Play again ↺";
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
    fun.textContent = (right ? "Correct! " : "Nope! ") + item.fun;
    fun.classList.add("show");
    next.textContent = idx === CONFIG.quiz.length - 1 ? "See my score →" : "Next question →";
    next.hidden = false;
    if (right) {
      const r = b.getBoundingClientRect();
      confetti.burst(r.left + r.width / 2, r.top + r.height / 2, 30);
    }
  }));

  next.addEventListener("click", () => {
    if (btns[0].hidden) { idx = 0; score = 0; next.textContent = "Next question →"; show(); return; }
    idx++;
    idx >= CONFIG.quiz.length ? finish() : show();
  });

  show();
}

/* ---------------- Events ---------------- */
function renderEvents() {
  const fmtTime = (s) => new Date(s).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  $("#eventsList").innerHTML = CONFIG.events.map((e, i) => `
    <article class="event glass reveal" style="transition-delay:${i * 0.12}s">
      <span class="event-icon">${e.icon}</span>
      <h3>${escapeHtml(e.title)}</h3>
      <div class="event-time">${fmtTime(e.start)} – ${fmtTime(e.end)}</div>
      <div class="event-place">${escapeHtml(e.place)}</div>
      ${e.address ? `<div class="event-address">${escapeHtml(e.address)}</div>` : ""}
      <p class="event-note">${escapeHtml(e.note)}</p>
      <div class="event-actions">
        ${e.address ? `<a class="btn btn-ghost small" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.place + ", " + e.address)}">📍 Map</a>` : ""}
        <button class="btn btn-gold small" data-ics="${i}">📅 Add to calendar</button>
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
    `DTSTART:${fmt(e.start)}`, `DTEND:${fmt(e.end)}`,
    `SUMMARY:${esc(`${CONFIG.bride} & ${CONFIG.groom} — ${e.title}`)}`,
    `LOCATION:${esc([e.place, e.address].filter(Boolean).join(", "))}`,
    `DESCRIPTION:${esc(e.note)}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: `${e.title.replace(/\s+/g, "-")}.ics` });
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

  const guestLines = {
    1: "Just you. Perfect.",
    2: "A plus-one! Ooh la la 💕",
    3: "Bringing the squad, I see.",
    4: "A whole family! The buffet is nervous.",
    5: "Okay, are you bringing a football team? ⚽",
  };

  $$(".step").forEach((b) => b.addEventListener("click", () => {
    guests = Math.min(5, Math.max(1, guests + Number(b.dataset.step)));
    countEl.textContent = guests;
    countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump");
    guestFun.textContent = guestLines[guests];
  }));

  const noLines = [
    "Are you sure? 🥺",
    "Think about the cake 🎂",
    "The cat will be sad 😿",
    "There's an open bar… of juice 🧃",
    "We'll play your song! 🎶",
    "Last chance… 👀",
  ];

  let lastDodge = 0;
  const dodge = () => {
    if (dodges >= noLines.length || Date.now() - lastDodge < 350) return;
    lastDodge = Date.now();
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
    let x, y, tries = 0;
    do {
      x = pad + Math.random() * Math.max(0, maxX - pad);
      y = pad + Math.random() * Math.max(0, maxY - pad);
    } while (Math.hypot(x - curX, y - curY) < 120 && ++tries < 20);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transform = `rotate(${(Math.random() - 0.5) * 20}deg)`;

    if (dodges >= noLines.length) {
      setTimeout(() => {
        noBtn.textContent = "Fine… YES! 😅";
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
      err.textContent = "Add your name first, so we know who to miss 🥲";
      $("#rsvpName").focus();
      return;
    }
    err.textContent = "";
    const msg = $("#rsvpMsg").value.trim();
    const text = `💌 RSVP for ${CONFIG.bride} & ${CONFIG.groom}'s wedding\n\nName: ${name}\nAttending: Sadly no 💔${msg ? `\nMessage: ${msg}` : ""}`;
    if (CONFIG.whatsapp) window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(`RSVP — ${name}`)}&body=${encodeURIComponent(text)}`;
    err.textContent = "We'll miss you! Thanks for letting us know 💕";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#rsvpName").value.trim();
    if (!name) {
      err.textContent = "We need your name! (Nicknames accepted, \"Batman\" is taken.)";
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
    $("#doneText").textContent = `See you there, ${data.name}! We've saved ${data.guests === 1 ? "a seat" : `${data.guests} seats`} and a slice of cake with your name on it.`;
    const text = `💌 RSVP for ${CONFIG.bride} & ${CONFIG.groom}'s wedding\n\nName: ${data.name}\nAttending: YES 🎉\nGuests: ${data.guests}${data.msg ? `\nMessage: ${data.msg}` : ""}`;
    const actions = [];
    if (CONFIG.whatsapp) actions.push(`<a class="btn btn-primary" target="_blank" rel="noopener" href="https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}">Send via WhatsApp 💬</a>`);
    if (CONFIG.email) actions.push(`<a class="btn btn-gold" href="mailto:${CONFIG.email}?subject=${encodeURIComponent(`RSVP — ${data.name}`)}&body=${encodeURIComponent(text)}">Send via Email ✉️</a>`);
    $("#doneActions").innerHTML = actions.length ? `<p style="width:100%;margin:0 0 .4rem">Tap below so we actually get your answer:</p>${actions.join("")}` : "";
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
    noBtn.textContent = "Sorry, I can't";
  });

  try {
    const saved = JSON.parse(localStorage.getItem("wedding-rsvp"));
    if (saved?.name) {
      guests = saved.guests;
      countEl.textContent = guests;
      guestFun.textContent = guestLines[guests];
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
initQuiz();
initRsvp();
initTapHearts();
