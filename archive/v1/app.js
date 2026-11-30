/* =====================================================================
   Shubh Vivah · behaviour
   Edit CONFIG for real names, times, venues and the RSVP number.
   Visible copy lives in index.html.
   ===================================================================== */
const CONFIG = {
  couple: { groom: "Aarav", bride: "Meera" },
  muhurat: "2027-02-13T20:15:00+05:30",           // countdown target (the pheras)
  rsvpWhatsApp: "919800000000",                  // PLACEHOLDER: family number, country code, no "+"
  venues: {
    wedding:   { maps: "https://www.google.com/maps/search/?api=1&query=Lake+Pichola+Udaipur" },
    reception: { maps: "https://www.google.com/maps/search/?api=1&query=Fateh+Sagar+Lake+Udaipur" },
  },
  events: [
    { title: "Haldi",            start: "2027-02-12T10:30:00+05:30", end: "2027-02-12T13:30:00+05:30", where: "Poolside Lawns, Rangmahal Lake Palace, Udaipur" },
    { title: "Mehendi",          start: "2027-02-12T15:00:00+05:30", end: "2027-02-12T18:00:00+05:30", where: "The Courtyard, Rangmahal Lake Palace, Udaipur" },
    { title: "Sangeet",          start: "2027-02-12T19:30:00+05:30", end: "2027-02-12T23:30:00+05:30", where: "The Courtyard, Rangmahal Lake Palace, Udaipur" },
    { title: "Baraat & Pheras",  start: "2027-02-13T18:00:00+05:30", end: "2027-02-13T23:30:00+05:30", where: "The Lakeside Mandap, Rangmahal Lake Palace, Udaipur" },
    { title: "Reception",        start: "2027-02-14T19:30:00+05:30", end: "2027-02-14T23:59:00+05:30", where: "Sheesh Bagh Gardens, Udaipur" },
  ],
};

const SVGNS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, attrs = {}, parent) => {
  const n = document.createElementNS(SVGNS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(n);
  return n;
};
// deterministic random so the ornaments are the same on every load
let seed = 7;
const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + ((seed - 1) / 2147483646) * (b - a); };

/* ---------------------------------------------------------------------
   1. Drawing parts: marigold, leaf, toran, stars, rays, mandala, diyas
   --------------------------------------------------------------------- */
function scallop(R, A, n, phase = 0) {
  const N = n * 10; let d = "";
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2;
    const r = R - A + A * Math.abs(Math.cos((n * t) / 2 + phase));
    d += (i ? "L" : "M") + (r * Math.cos(t)).toFixed(2) + " " + (r * Math.sin(t)).toFixed(2);
  }
  return d + "Z";
}

function buildSymbols() {
  const defs = $("#sprite-defs");
  const mg = el("symbol", { id: "mg", viewBox: "-50 -50 100 100" }, defs);
  el("path", { d: scallop(48, 11, 15), style: "fill:var(--m1,#C8501A)" }, mg);
  el("path", { d: scallop(38, 9, 13, .6), style: "fill:var(--m2,#E8731A)" }, mg);
  el("path", { d: scallop(27, 7, 11, .2), style: "fill:var(--m3,#F39A24)" }, mg);
  el("circle", { r: 9, style: "fill:var(--mc,#8A3A0A)" }, mg);
  el("circle", { r: 4, cx: -2, cy: -2, fill: "#FFE08A", opacity: ".6" }, mg);

  const leaf = el("symbol", { id: "leaf", viewBox: "-10 -22 20 44" }, defs);
  el("path", { d: "M0 -21 C10 -9 9 9 0 21 C-9 9 -10 -9 0 -21Z", fill: "#4E6B22" }, leaf);
  el("path", { d: "M0 -19 V19", stroke: "#86A445", "stroke-width": "1.2" }, leaf);
}

function addMarigold(g, x, y, size, variant) {
  const u = el("use", { href: "#mg", x: x - size / 2, y: y - size / 2, width: size, height: size }, g);
  u.setAttribute("class", "mg mg--" + variant);
  return u;
}
function addLeaf(g, x, y, size, rot) {
  return el("use", { href: "#leaf", x: -size / 4, y: -size / 2, width: size / 2, height: size, transform: `translate(${x} ${y}) rotate(${rot})` }, g);
}

function buildToran(g, mode) {
  const W = 400;
  const strands = mode === "hero" ? 13 : 11;
  const span = mode === "hero" ? [18, 382] : [14, 386];
  const flower = mode === "hero" ? 17 : 15;
  // rope of mango leaves
  el("path", { d: `M0 6 H${W}`, stroke: "#6B3E0B", "stroke-width": 2 }, g);
  for (let x = 6; x < W; x += 13) addLeaf(g, x, 14, 22, (x / 13) % 2 ? 16 : -16);
  for (let i = 0; i < strands; i++) {
    const x = span[0] + (i * (span[1] - span[0])) / (strands - 1);
    const edge = Math.abs(x - W / 2) / (W / 2);
    let len;
    if (mode === "hero") len = 56 + 150 * Math.pow(edge, 1.6);
    else len = i % 2 ? 46 : 78;
    const s = el("g", { class: "strand" }, g);
    el("line", { x1: x, y1: 8, x2: x, y2: len, stroke: "#A8772A", "stroke-width": 1 }, s);
    let k = 0;
    for (let y = 24; y < len; y += flower * .86, k++) addMarigold(s, x, y, flower, (k + i) % 2 ? "y" : "o");
    // brass bell at the tip
    el("path", { d: `M${x - 4} ${len + 6} Q${x} ${len - 6} ${x + 4} ${len + 6} Z`, fill: "url(#g-brass)" }, s);
    el("circle", { cx: x, cy: len + 8, r: 1.6, fill: "#8A5A14" }, s);
  }
  if (mode === "flat") {
    // swags between strands
    for (let i = 0; i < strands - 1; i++) {
      const x1 = span[0] + (i * (span[1] - span[0])) / (strands - 1);
      const x2 = span[0] + ((i + 1) * (span[1] - span[0])) / (strands - 1);
      const sw = el("g", {}, g);
      for (let t = .2; t < .85; t += .2) {
        const x = x1 + (x2 - x1) * t;
        const y = 14 + Math.sin(Math.PI * t) * 16;
        addMarigold(sw, x, y, 10, (i + Math.round(t * 5)) % 2 ? "o" : "y");
      }
    }
  }
}

function buildStars(svg, count, w, h, cls) {
  const g = svg.tagName === "g" ? svg : el("g", {}, svg);
  for (let i = 0; i < count; i++) {
    const c = el("circle", { cx: rnd(0, w).toFixed(1), cy: rnd(0, h).toFixed(1), r: rnd(.5, 1.6).toFixed(2), opacity: rnd(.3, .95).toFixed(2) }, g);
    if (cls) c.setAttribute("class", cls);
  }
  return g;
}

function buildSparkles(svg, count, w, h) {
  for (let i = 0; i < count; i++) {
    const s = rnd(6, 16);
    // keep to the outer edges so no sparkle lands on the copy
    const x = i % 2 ? rnd(0, w * .12) : rnd(w * .86, w - s);
    el("use", { href: "#sparkle", class: "spk", x, y: rnd(0, h - s), width: s, height: s, opacity: rnd(.25, .7).toFixed(2) }, svg);
  }
}

function buildRays(g, n = 28) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, w = .055;
    const p = (r, t) => `${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    el("path", { d: `M${p(78, a - w)} L${p(i % 2 ? 150 : 178, a)} L${p(78, a + w)} Z`, opacity: i % 2 ? .55 : .85 }, g);
  }
}

function buildMandala(svg) {
  const g = el("g", { transform: "translate(160 160)" }, svg);
  const stroke = [];
  stroke.push(el("circle", { r: 150 }, g), el("circle", { r: 140 }, g));
  stroke.push(el("path", { d: scallop(118, 14, 16) }, g));
  stroke.push(el("path", { d: scallop(84, 12, 12, .5) }, g));
  stroke.push(el("circle", { r: 58 }, g));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 360;
    stroke.push(el("path", { d: "M0 -22 C14 -34 12 -50 0 -56 C-12 -50 -14 -34 0 -22Z", transform: `rotate(${a})` }, g));
  }
  stroke.push(el("circle", { r: 18 }, g));
  const dots = [];
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    dots.push(el("circle", { class: "m-fill", cx: (129 * Math.cos(a)).toFixed(1), cy: (129 * Math.sin(a)).toFixed(1), r: 2.6 }, g));
  }
  dots.push(el("circle", { class: "m-fill", r: 8 }, g));
  return { stroke, dots };
}

function buildVine(svg) {
  const H = 900, leaves = $(".vine__leaves", svg);
  const path = $(".vine__path", svg);
  const L = path.getTotalLength();
  for (let s = 40; s < L; s += 58) {
    const p = path.getPointAtLength(s), q = path.getPointAtLength(s + 1);
    const ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
    const side = (s / 58) % 2 ? 1 : -1;
    el("path", { d: "M0 0 C4 -3 10 -3 14 0 C10 3 4 3 0 0Z", transform: `translate(${p.x} ${p.y}) rotate(${ang + 50 * side}) scale(1.1)` }, leaves);
  }
  return path;
}

function buildDiyas(g) {
  const out = [];
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i / 7) * Math.PI * 2;
    const x = 160 + 142 * Math.cos(a), y = 160 + 142 * Math.sin(a);
    const u = el("use", { href: "#diya", x: x - 13, y: y - 16, width: 26, height: 28 }, g);
    out.push(u);
  }
  return out;
}

function buildLights(g, path) {
  const tmp = el("path", { d: path.getAttribute("d") }, g);
  const L = tmp.getTotalLength(); tmp.remove();
  for (let i = 1; i < 16; i++) {
    const p = path.getPointAtLength((i / 16) * L);
    el("circle", { cx: p.x.toFixed(1), cy: (p.y + 5).toFixed(1), r: 3.4 }, g);
  }
}

/* ---------------------------------------------------------------------
   2. Components that work with or without motion
   --------------------------------------------------------------------- */
function countdown() {
  const target = new Date(CONFIG.muhurat).getTime();
  const nums = Object.fromEntries($$("[data-unit]").map((n) => [n.dataset.unit, n]));
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    nums.d.textContent = d; nums.h.textContent = pad(h); nums.m.textContent = pad(m); nums.s.textContent = pad(s);
    if (target <= Date.now()) $("#count-cap").textContent = "They're married. Thank you for every blessing.";
  };
  tick(); setInterval(tick, 1000);
}

function suite(scrollToTarget) {
  const dlg = $("#suite"), btn = $("#suiteBtn");
  btn.addEventListener("click", () => dlg.showModal());
  $("[data-close]", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $$("a", dlg).forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault(); dlg.close(); scrollToTarget(a.getAttribute("href"));
  }));
  dlg.addEventListener("close", () => btn.focus({ preventScroll: true }));
}

function rail() {
  const r = $("#dressRail"), cards = $$(".look", r), dots = $$(".rail-dots button");
  const pad = () => parseFloat(getComputedStyle(r).paddingLeft);
  dots.forEach((d, i) => d.addEventListener("click", () => {
    r.scrollTo({ left: cards[i].offsetLeft - pad(), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  let raf;
  r.addEventListener("scroll", () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const x = r.scrollLeft + pad();
      let best = 0, bd = Infinity;
      cards.forEach((c, i) => { const dd = Math.abs(c.offsetLeft - x); if (dd < bd) { bd = dd; best = i; } });
      dots.forEach((d, i) => d.setAttribute("aria-current", i === best ? "true" : "false"));
    });
  }, { passive: true });
}

function tabs() {
  const list = $$('[role="tab"]');
  const select = (t, focus) => {
    list.forEach((x) => {
      const on = x === t;
      x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1;
      $("#" + x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) t.focus();
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  };
  list.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select(list[(i + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length], true);
      }
    });
  });
  $$("[data-map]").forEach((a) => { a.href = CONFIG.venues[a.dataset.map].maps; });
}

function ics() {
  const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const esc = (s) => s.replace(/([,;\\])/g, "\\$1");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Aarav and Meera//Shubh Vivah//EN", "CALSCALE:GREGORIAN"];
  CONFIG.events.forEach((ev, i) => {
    lines.push("BEGIN:VEVENT", `UID:aarav-meera-${i}@shubh-vivah`, `DTSTAMP:${fmt(new Date().toISOString())}`,
      `DTSTART:${fmt(ev.start)}`, `DTEND:${fmt(ev.end)}`,
      `SUMMARY:${esc(ev.title + " · " + CONFIG.couple.groom + " & " + CONFIG.couple.bride)}`,
      `LOCATION:${esc(ev.where)}`, "END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  $("#icsBtn").addEventListener("click", () => {
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "aarav-meera-wedding.ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  });
}

function rsvp(motion) {
  const form = $("#replyForm"), sealed = $("#sealed");
  const ifYes = $("#ifYes"), out = $("#guests");
  let guests = 1;
  const stepBtns = $$("[data-step]");
  const syncSteps = () => { out.value = out.textContent = guests; stepBtns[0].disabled = guests <= 1; stepBtns[1].disabled = guests >= 8; };
  stepBtns.forEach((b) => b.addEventListener("click", () => { guests = Math.min(8, Math.max(1, guests + +b.dataset.step)); syncSteps(); }));
  syncSteps();

  form.addEventListener("change", (e) => {
    if (e.target.name === "attend") {
      ifYes.hidden = e.target.value !== "yes";
      $("#err-attend").hidden = true;
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }
  });
  $("#f-name").addEventListener("input", (e) => { e.target.removeAttribute("aria-invalid"); $("#err-name").hidden = true; });

  const show = (data, animate) => {
    const first = data.name.trim().charAt(0).toUpperCase() || "♥";
    $("#replyInitial").textContent = first;
    $("#replyCardName").textContent = data.name.trim().split(" ")[0];
    $("#sealedH").textContent = data.attend === "yes" ? `Sealed with love, ${data.name.trim().split(" ")[0]}.` : "Sealed, with our thanks.";
    $("#sealedP").textContent = data.attend === "yes"
      ? "One last step: send it to the family so they can save your seat."
      : "We'll miss you. Send it to the family so they know.";
    const msg = [
      `Namaste! RSVP for ${CONFIG.couple.groom} & ${CONFIG.couple.bride}'s wedding`,
      `Name: ${data.name}`,
      data.phone ? `Phone: ${data.cc} ${data.phone}` : null,
      data.attend === "yes" ? `Joyfully accepting · ${data.guests} guest${data.guests > 1 ? "s" : ""}` : "Regretfully declining",
      data.attend === "yes" && data.events.length ? `Attending: ${data.events.join(", ")}` : null,
      data.note ? `Note: ${data.note}` : null,
    ].filter(Boolean).join("\n");
    $("#waBtn").href = `https://wa.me/${CONFIG.rsvpWhatsApp}?text=${encodeURIComponent(msg)}`;

    form.hidden = true; sealed.hidden = false;
    const env = $("#replyEnv"), card = $(".env__card", env), flap = $(".env__flap", env), seal = $(".env__seal", env);
    const after = [$("#sealedH"), $("#sealedP"), $(".sealed__actions")];
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    $("#sealedH").focus({ preventScroll: true });
    if (!animate || !motion) {
      gsap.set(card, { y: 0, zIndex: 2 }); gsap.set(flap, { rotationX: 0, zIndex: 4 }); gsap.set(seal, { autoAlpha: 1, scale: 1 });
      return;
    }
    sealed.scrollIntoView({ block: "start" });
    gsap.timeline()
      .set(card, { y: () => -card.offsetHeight * .8, zIndex: 2 })
      .set(flap, { rotationX: 180, zIndex: 1 })
      .set(seal, { autoAlpha: 0, scale: 2.2 })
      .set(after, { autoAlpha: 0, y: 14 })
      .to(card, { y: 0, duration: .8, ease: "power2.inOut", delay: .25 })
      .to(flap, { rotationX: 90, duration: .3, ease: "power1.in" })
      .set(flap, { zIndex: 4 })
      .to(flap, { rotationX: 0, duration: .3, ease: "power1.out" })
      .to(seal, { autoAlpha: 1, scale: 1, duration: .45, ease: "back.out(2.2)" }, "+=.05")
      .to(env, { y: 3, duration: .08, yoyo: true, repeat: 1 }, "<.3")
      .to(after, { autoAlpha: 1, y: 0, stagger: .08, duration: .5, ease: "power3.out" });
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get("website")) return; // honeypot
    const data = {
      name: (fd.get("name") || "").toString(), cc: fd.get("cc"), phone: (fd.get("phone") || "").toString().trim(),
      attend: fd.get("attend"), guests, events: fd.getAll("events"), note: (fd.get("note") || "").toString().trim(),
    };
    let bad = null;
    if (!data.name.trim()) { $("#f-name").setAttribute("aria-invalid", "true"); $("#err-name").hidden = false; bad = bad || $("#f-name"); }
    if (!data.attend) { $("#err-attend").hidden = false; bad = bad || $('input[name="attend"]'); }
    if (bad) { bad.focus(); return; }
    try { localStorage.setItem("av-reply", JSON.stringify(data)); } catch (_) {}
    show(data, true);
  });

  $("#editReply").addEventListener("click", () => {
    sealed.hidden = true; form.hidden = false;
    if (window.ScrollTrigger) ScrollTrigger.refresh();
    $("#f-name").focus();
  });

  try {
    const saved = JSON.parse(localStorage.getItem("av-reply") || "null");
    if (saved && saved.name) {
      $("#f-name").value = saved.name;
      if (saved.phone) $("#f-phone").value = saved.phone;
      if (saved.cc) $("#f-cc").value = saved.cc;
      const r = $(`input[name="attend"][value="${saved.attend}"]`); if (r) r.checked = true;
      ifYes.hidden = saved.attend !== "yes";
      guests = saved.guests || 1; syncSteps();
      $$('input[name="events"]').forEach((c) => (c.checked = (saved.events || []).includes(c.value)));
      $("#f-note").value = saved.note || "";
      show(saved, false);
    }
  } catch (_) {}
}

/* ---------------------------------------------------------------------
   3. Motion (GSAP). Everything above works without it.
   --------------------------------------------------------------------- */
function motion() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, DrawSVGPlugin, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: "power2.out" });

  // ambient work only runs while its section is on screen
  const ambient = (trigger, tweens) => {
    tweens.forEach((t) => t.pause());
    ScrollTrigger.create({ trigger, start: "top bottom", end: "bottom top", onToggle: (s) => tweens.forEach((t) => (s.isActive ? t.play() : t.pause())) });
  };

  let heroST = null;
  const mm = gsap.matchMedia();

  mm.add({ motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
    const { motion: full } = ctx.conditions;

    // suite button appears once the envelope is behind you (created after pins so positions include pin spacing)
    const suiteTrigger = () => ScrollTrigger.create({ trigger: "#invitation", start: "top 70%", onEnter: () => $("#suiteBtn").classList.add("is-on"), onLeaveBack: () => $("#suiteBtn").classList.remove("is-on") });

    if (!full) {
      // reduced motion: static, complete, readable. Fire still glows, nothing travels.
      $("[data-phera]").closest(".pheras__count").textContent = "Seven pheras, seven vows";
      $$(".pheras__diyas use").forEach((d) => d.classList.add("is-lit"));
      const trail = $(".pheras__trail"); trail.style.strokeDasharray = "none";
      suiteTrigger();
      return;
    }

    /* ---------------- 1 · envelope (pin + scrub, layered planes) ---------------- */
    const hero = $("#envelope"), env = $("#heroEnv"), card = $(".env__card", env), flap = $(".env__flap", env);
    const centerY = () => window.innerHeight / 2 - (env.offsetTop + card.offsetTop + card.offsetHeight / 2);
    const coverScale = () => Math.max(window.innerWidth / card.offsetWidth, window.innerHeight / card.offsetHeight) * 1.08;

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: hero, start: "top top", end: "+=220%", pin: true, scrub: .8, invalidateOnRefresh: true,
        onUpdate: (s) => hero.classList.toggle("is-opened", s.progress > .02),
      },
    });
    heroST = tl.scrollTrigger;
    tl.to("#heroHint", { autoAlpha: 0, duration: .05 }, 0)
      .to(".seal-half--l", { xPercent: -70, yPercent: 60, rotation: -40, autoAlpha: 0, duration: .12, ease: "power1.in" }, 0)
      .to(".seal-half--r", { xPercent: 70, yPercent: 75, rotation: 35, autoAlpha: 0, duration: .12, ease: "power1.in" }, 0)
      .to(flap, { rotationX: 180, duration: .18, ease: "power2.inOut" }, .08)
      .set(flap, { zIndex: 1 }, .17)
      .to(".hero__blessing", { y: -30, autoAlpha: 0, duration: .14 }, .1)
      .to([".hero__names", ".hero__date"], { y: 46, autoAlpha: 0, duration: .16, stagger: .03 }, .28)
      .to(card, { y: () => -card.offsetHeight * .8, duration: .22, ease: "power1.inOut" }, .26)
      .set(card, { zIndex: 5 }, .48)
      .to([".hero .env__back", ".hero .env__pocket", flap], { y: () => window.innerHeight * .55, autoAlpha: 0, duration: .22, ease: "power1.in" }, .5)
      .to(card, { y: centerY, scale: coverScale, duration: .3, ease: "power2.inOut" }, .52)
      .to(".hero .env__card-inner", { autoAlpha: 0, duration: .1 }, .6)
      .to(".hero__arch", { scale: 2.6, autoAlpha: 0, duration: .4, ease: "power1.in" }, .36)
      .to(".hero__lanterns", { yPercent: -35, autoAlpha: 0, duration: .42 }, .3)
      .to(".hero__stars", { yPercent: -10, duration: .82 }, 0)
      .to(".hero__petals", { autoAlpha: 0, duration: .2 }, .62)
      .to(".hero__floor", { y: () => window.innerHeight * .35, autoAlpha: 0, duration: .3, ease: "power1.in" }, .3)
      .to({}, { duration: .12 });

    // petals, lanterns and toran: ambient, paused off screen
    const petals = $(".hero__petals"), petalTweens = [];
    const cols = ["#F39A24", "#E8731A", "#FFD04D", "#E86A9A", "#C4283A"];
    for (let i = 0; i < 14; i++) {
      const p = document.createElement("span"); p.className = "petal";
      p.style.left = rnd(2, 96) + "%"; p.style.background = cols[i % cols.length];
      p.style.opacity = rnd(.55, .95).toFixed(2);
      const s = rnd(.6, 1.15); p.style.width = 14 * s + "px"; p.style.height = 18 * s + "px";
      petals.appendChild(p);
      petalTweens.push(gsap.fromTo(p, { y: -40, rotation: rnd(-90, 90) }, { y: () => window.innerHeight + 60, rotation: `+=${rnd(160, 420)}`, duration: rnd(7, 13), repeat: -1, ease: "none", delay: -rnd(0, 12) }));
      petalTweens.push(gsap.to(p, { x: rnd(-40, 40), duration: rnd(1.8, 3.2), repeat: -1, yoyo: true, ease: "sine.inOut" }));
    }
    const sway = $$(".hero .strand").map((s, i) => gsap.fromTo(s, { rotation: -1.6 }, { rotation: 1.6, transformOrigin: "50% 0%", duration: rnd(2.2, 3.4), repeat: -1, yoyo: true, ease: "sine.inOut", delay: -rnd(0, 3) }));
    const lanterns = $$(".lantern").map((l, i) => gsap.fromTo(l, { rotation: -3 }, { rotation: 3, transformOrigin: "50% 0%", duration: 3 + i, repeat: -1, yoyo: true, ease: "sine.inOut" }));
    const sealPulse = gsap.to("#heroSeal", { scale: 1.05, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
    ambient(hero, [...petalTweens, ...sway, ...lanterns, sealPulse]);

    /* ---------------- 2 · invitation: names arrive letter by letter ---------------- */
    $$("[data-split]").forEach((n) => {
      const split = SplitText.create(n, { type: "chars" });
      gsap.from(split.chars, { yPercent: 70, rotationX: -70, autoAlpha: 0, stagger: .05, duration: .9, ease: "power4.out", transformOrigin: "50% 100%",
        scrollTrigger: { trigger: n, start: "top 88%" } });
    });
    const invSway = $$(".invite .strand").map((s) => gsap.fromTo(s, { rotation: -2 }, { rotation: 2, transformOrigin: "50% 0%", duration: rnd(2, 3), repeat: -1, yoyo: true, ease: "sine.inOut", delay: -rnd(0, 3) }));
    ambient("#invitation", invSway);
    gsap.from(".invite__toran .strand", { scaleY: 0, transformOrigin: "50% 0%", stagger: { each: .04, from: "center" }, duration: .9, ease: "back.out(1.6)", scrollTrigger: { trigger: "#invitation", start: "top 80%" } });

    /* ---------------- 3 · countdown: sparkles breathe ---------------- */
    ambient("#countdown", $$(".count__sparkles .spk").map((s) => gsap.to(s, { opacity: .1, duration: rnd(1.2, 2.6), repeat: -1, yoyo: true, ease: "sine.inOut", delay: -rnd(0, 2) })));

    /* ---------------- 4 · haldi: the sun wipes the page open ---------------- */
    gsap.fromTo("#haldi", { clipPath: "circle(9% at 50% 26%)" }, { clipPath: "circle(150% at 50% 26%)", ease: "power1.in",
      scrollTrigger: { trigger: "#haldi", start: "top bottom", end: "top 10%", scrub: true } });
    gsap.to(".haldi__rays", { rotation: 70, svgOrigin: "0 0", ease: "none", scrollTrigger: { trigger: "#haldi", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".haldi__float use", { y: (i) => [-30, -18, -40, -24][i], ease: "none", scrollTrigger: { trigger: "#haldi", start: "top bottom", end: "bottom top", scrub: true } });

    /* ---------------- 5 · sangeet: henna draws itself ---------------- */
    gsap.fromTo(".vine__path", { drawSVG: "0%" }, { drawSVG: "100%", ease: "none", scrollTrigger: { trigger: "#sangeet", start: "top 75%", end: "bottom 60%", scrub: true } });
    gsap.from(".vine__leaves path", { scale: 0, transformOrigin: "0% 50%", stagger: .02, ease: "none", scrollTrigger: { trigger: "#sangeet", start: "top 70%", end: "bottom 60%", scrub: true } });
    const m = window.__mandala;
    gsap.timeline({ scrollTrigger: { trigger: ".sangeet__art", start: "top 85%", end: "bottom 40%", scrub: .6 } })
      .fromTo(m.stroke, { drawSVG: "0%" }, { drawSVG: "100%", stagger: .06, duration: .6, ease: "none" })
      .from(m.dots, { scale: 0, transformOrigin: "50% 50%", stagger: .01, duration: .2 }, .3)
      .from(".mandala", { rotation: -40, duration: 1, ease: "none" }, 0);

    /* ---------------- 6 · shubh vivah: seven rounds (the peak) ---------------- */
    const shaadi = $("#shaadi"); shaadi.classList.add("is-pinned-mode");
    const vows = $$(".pheras__vows li"), diyas = $$(".pheras__diyas use"), countEl = $("[data-phera]");
    const trail = $(".pheras__trail"), TL = 2 * Math.PI * 104;
    trail.style.strokeDasharray = TL; trail.style.strokeDashoffset = TL;
    let last = -1;
    const setRound = (p) => {
      const raw = p * 7, round = Math.min(6, Math.floor(raw)), frac = p >= 1 ? 1 : raw - round;
      trail.style.strokeDashoffset = (TL * (1 - frac)).toFixed(1);
      if (round !== last) {
        last = round;
        countEl.textContent = round + 1;
        vows.forEach((v, i) => v.classList.toggle("is-on", i === round));
        diyas.forEach((d, i) => d.classList.toggle("is-lit", i <= round));
      }
    };
    setRound(0);
    gsap.to(".pheras__couple", {
      rotation: 360 * 7, svgOrigin: "160 160", ease: "none",
      scrollTrigger: { trigger: "#pheras", start: "top top", end: "+=420%", pin: true, scrub: .6, onUpdate: (s) => setRound(s.progress) },
    });
    ScrollTrigger.create({ trigger: "#shaadi", start: "top bottom", end: "bottom top", toggleClass: { targets: "#shaadi", className: "is-live" } });

    /* ---------------- 7 · reception: lines arrive under the stars ---------------- */
    $$(".kin").forEach((k, i) => {
      const s = SplitText.create(k, { type: "words" });
      gsap.from(s.words, { autoAlpha: 0, y: 24, stagger: .12, ease: "power2.out", scrollTrigger: { trigger: ".reception__h", start: "top 85%", end: "top 45%", scrub: true } });
    });
    gsap.to(".reception__stars", { y: -60, ease: "none", scrollTrigger: { trigger: "#reception", start: "top bottom", end: "bottom top", scrub: true } });
    ambient("#reception", $$(".lights circle").map((c) => gsap.to(c, { opacity: .35, duration: rnd(.8, 1.8), repeat: -1, yoyo: true, ease: "sine.inOut", delay: -rnd(0, 2) })));

    /* ---------------- 9 · venue postcard settles in ---------------- */
    gsap.from(".postcard", { y: 40, rotation: -2, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".tabs", start: "top 80%" } });

    /* ---------------- reveals (batch), created last so every pin is already measured ---------------- */
    gsap.set(".rise", { autoAlpha: 0, y: 24 });
    ScrollTrigger.batch(".rise", {
      start: "top 90%", once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: .07, duration: .8, ease: "power3.out", overwrite: true }),
    });
    suiteTrigger();

    return () => { heroST = null; };
  });

  // tap the seal: travel through the opening for the visitor
  $("#heroSeal").addEventListener("click", () => {
    if (heroST) gsap.to(window, { scrollTo: heroST.end, duration: 2.6, ease: "power1.inOut" });
    else go("#invitation");
  });

  const go = (hash) => {
    const t = $(hash);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(window, { scrollTo: { y: t, autoKill: true }, duration: reduce ? 0 : 1.2, ease: "power2.inOut" });
  };
  return go;
}

/* ---------------------------------------------------------------------
   4. Boot
   --------------------------------------------------------------------- */
buildSymbols();
$$("[data-toran]").forEach((g) => buildToran(g, g.dataset.toran));
buildStars($(".hero__stars"), 90, 400, 860);
buildSparkles($(".count__sparkles"), 16, 400, 400);
buildRays($(".haldi__rays"));
window.__mandala = buildMandala($(".mandala"));
$$(".vine").forEach(buildVine);
buildDiyas($(".pheras__diyas"));
buildStars($(".reception__stars"), 70, 400, 700);
buildLights($(".lights"), $(".lights__wire"));

countdown();
tabs();
rail();
ics();

const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
let go = (h) => $(h).scrollIntoView();
suite((h) => go(h));
rsvp(hasGsap && !matchMedia("(prefers-reduced-motion: reduce)").matches);

if (hasGsap) {
  // split text only after the display face has loaded, so line and letter boxes are measured correctly
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
  fontsReady.then(() => {
    go = motion();
    ScrollTrigger.refresh();
  });
  window.addEventListener("load", () => ScrollTrigger.refresh());
}
