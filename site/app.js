/* =====================================================================
   Tejal & Mohit · v2 behaviour
   Edit CONFIG for real times and links. Visible copy lives in index.html.
   ===================================================================== */
const CONFIG = {
  couple: { bride: "Tejal", groom: "Mohit" },
  maps: "https://www.google.com/maps/search/?api=1&query=MDS+Banquets+and+Lawns",
};

const SVGNS = "http://www.w3.org/2000/svg";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMQ = matchMedia("(prefers-reduced-motion: reduce)");
let seed = 11;
const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + ((seed - 1) / 2147483646) * (b - a); };
const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";

/* ---------------------------------------------------------------------
   Petals: one fixed layer for the whole invitation, so the fall never
   changes between pages.
   --------------------------------------------------------------------- */
const PETALS = [
  { id: "pt-rose",     a: "#F6C3CE", b: "#E28AA2" },
  { id: "pt-blush",    a: "#FBE3DD", b: "#F0B9B4" },
  { id: "pt-marigold", a: "#FFD27A", b: "#EE9A22" },
  { id: "pt-ivory",    a: "#FFFDF7", b: "#EFE2C8" },
];
function buildPetals() {
  const defs = $(".sprite defs");
  PETALS.forEach((p) => {
    const g = document.createElementNS(SVGNS, "linearGradient");
    g.id = p.id; g.setAttribute("x1", "0"); g.setAttribute("y1", "0"); g.setAttribute("x2", "1"); g.setAttribute("y2", "1");
    g.innerHTML = `<stop offset="0" stop-color="${p.a}"/><stop offset="1" stop-color="${p.b}"/>`;
    defs.appendChild(g);
  });
  const layer = $(".petals");
  const shapes = [
    "M12 1 C21 7 22 21 12 29 C2 21 3 7 12 1 Z",                 // rose petal
    "M12 2 C19 2 23 10 20 18 C17 25 12 29 12 29 C12 29 6 24 4 17 C2 9 6 2 12 2 Z", // round petal
    "M12 0 C16 8 16 20 12 30 C8 20 8 8 12 0 Z",                 // slim marigold petal
  ];
  const count = innerWidth < 520 ? 16 : 22;
  const out = [];
  for (let i = 0; i < count; i++) {
    const c = PETALS[i % PETALS.length], s = rnd(11, 22);
    const d = document.createElement("div");
    d.className = "petal";
    d.style.width = s + "px"; d.style.height = s * 1.25 + "px";
    d.innerHTML = `<svg viewBox="0 0 24 30"><path d="${shapes[i % shapes.length]}" fill="url(#${c.id})" opacity="${rnd(.78, .95).toFixed(2)}"/><path d="M12 4 Q13 15 12 26" stroke="${c.b}" stroke-width=".6" fill="none" opacity=".5"/></svg>`;
    layer.appendChild(d); out.push(d);
  }
  return out;
}
function animatePetals(list) {
  list.forEach((p) => {
    gsap.set(p, { x: () => rnd(-20, innerWidth), y: -60, rotation: rnd(0, 360) });
    gsap.to(p, { y: () => innerHeight + 60, duration: rnd(10, 18), ease: "none", repeat: -1, repeatRefresh: true, delay: -rnd(0, 18) });
    gsap.to(p, { x: `+=${rnd(-70, 70)}`, duration: rnd(2.4, 4.2), ease: "sine.inOut", repeat: -1, yoyo: true });
    gsap.to(p, { rotation: `+=${rnd(-1, 1) > 0 ? 360 : -360}`, duration: rnd(7, 13), ease: "none", repeat: -1 });
    gsap.to(p, { scaleX: rnd(.3, .6), duration: rnd(1, 2.2), ease: "sine.inOut", repeat: -1, yoyo: true }); // flutter
  });
}

/* ---------------------------------------------------------------------
   Scratch card (save the date)
   --------------------------------------------------------------------- */
function scratchCard(onReveal) {
  const wrap = $("#scratch"), cv = $("#foil"), ctx = cv.getContext("2d", { willReadFrequently: true });
  let revealed = false, drawing = false, last = null, moves = 0, drawnW = 0, touched = false;

  const paint = (force) => {
    if (revealed) return;
    const r = wrap.getBoundingClientRect();
    if (!r.width || (!force && Math.round(r.width) === drawnW) || touched) return;
    drawnW = Math.round(r.width);
    const dpr = Math.min(2, devicePixelRatio || 1), W = r.width, H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, W, H);
    [["0", "#A87E34"], [".22", "#E9CB84"], [".45", "#F7E6B5"], [".62", "#C9A050"], [".82", "#EED69B"], ["1", "#9C7230"]].forEach(([o, c]) => g.addColorStop(+o, c));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // foil grain
    for (let i = 0; i < W * H / 28; i++) {
      ctx.fillStyle = Math.random() > .5 ? "rgba(255,248,220,.35)" : "rgba(110,80,20,.18)";
      ctx.fillRect(Math.random() * W, Math.random() * H, 1, 1);
    }
    // diagonal sheen
    const sh = ctx.createLinearGradient(W * .2, 0, W * .6, H);
    sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(.5, "rgba(255,255,255,.35)"); sh.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sh; ctx.fillRect(0, 0, W, H);
    // inner frame + label
    ctx.strokeStyle = "rgba(92,58,14,.45)"; ctx.lineWidth = 1; ctx.strokeRect(8.5, 8.5, W - 17, H - 17);
    ctx.fillStyle = "#4E2F08"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = '600 13px "Cinzel", serif';
    ctx.fillText("✦  SCRATCH TO REVEAL  ✦", W / 2, H / 2 - 8);
    ctx.font = 'italic 600 15px "Cormorant Garamond", serif';
    ctx.fillStyle = "rgba(78,47,8,.85)";
    ctx.fillText("our wedding date", W / 2, H / 2 + 16);
  };

  const scratchAt = (e) => {
    const r = cv.getBoundingClientRect();
    const p = { x: e.clientX - r.left, y: e.clientY - r.top };
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 44;
    ctx.beginPath();
    if (last) { ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    else { ctx.arc(p.x, p.y, 22, 0, Math.PI * 2); ctx.fill(); }
    last = p;
  };
  const cleared = () => {
    const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
    let clear = 0, n = 0;
    for (let i = 3; i < data.length; i += 4 * 24) { n++; if (data[i] < 60) clear++; }
    return clear / n;
  };
  const check = () => { if (!revealed && cleared() > .45) reveal(); };

  const reveal = () => {
    if (revealed) return;
    revealed = true;
    const done = () => { cv.remove(); };
    if (hasGsap) gsap.to(cv, { autoAlpha: 0, duration: .5, onComplete: done }); else done();
    $("#revealBtn").hidden = true;
    celebrate(wrap);
    onReveal();
  };

  cv.addEventListener("pointerdown", (e) => { if (revealed) return; touched = true; drawing = true; last = null; cv.setPointerCapture(e.pointerId); scratchAt(e); });
  cv.addEventListener("pointermove", (e) => { if (!drawing) return; e.preventDefault(); scratchAt(e); if (++moves % 10 === 0) check(); });
  const end = () => { if (!drawing) return; drawing = false; last = null; check(); };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end); cv.addEventListener("lostpointercapture", end);
  $("#revealBtn").addEventListener("click", reveal);
  addEventListener("resize", () => paint(false));
  paint(true);
  return { repaint: () => paint(true) };
}

function celebrate(wrap) {
  const r = wrap.getBoundingClientRect();
  const ox = (r.left + r.width / 2) / innerWidth, oy = (r.top + r.height / 2) / innerHeight;
  const colors = ["#F9C8D9", "#F4A3BF", "#E87AA3", "#9E3550", "#C49A4C", "#F1D99A", "#FFFFFF"];
  if (typeof confetti === "function") {
    const fire = (o, extra = {}) => confetti({ particleCount: 90, spread: 80, startVelocity: 42, origin: o, colors, scalar: 1.05, ticks: 220, disableForReducedMotion: true, zIndex: 80, ...extra });
    fire({ x: ox - .25, y: oy }); fire({ x: ox, y: oy - .05 }); fire({ x: ox + .25, y: oy });
    setTimeout(() => {
      fire({ x: 0, y: .9 }, { angle: 60, spread: 60, particleCount: 70, startVelocity: 58 });
      fire({ x: 1, y: .9 }, { angle: 120, spread: 60, particleCount: 70, startVelocity: 58 });
    }, 260);
  }
  if (!hasGsap || reduceMQ.matches) return;
  // a ring of gold sparkles bursting from the card
  const burst = $(".scratch__burst");
  burst.innerHTML = "";
  const sp = "M0 -6 C.6 -1.2 1.2 -.6 6 0 C1.2 .6 .6 1.2 0 6 C-.6 1.2 -1.2 .6 -6 0 C-1.2 -.6 -.6 -1.2 0 -6 Z";
  const parts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, p = document.createElementNS(SVGNS, "path");
    p.setAttribute("d", sp); burst.appendChild(p);
    parts.push({ p, x: Math.cos(a) * 92, y: Math.sin(a) * 52 });
  }
  parts.forEach(({ p, x, y }, i) => gsap.fromTo(p, { x: 0, y: 0, scale: 0, autoAlpha: 1, transformOrigin: "50% 50%" }, { x, y, scale: rnd(.8, 1.6), autoAlpha: 0, duration: 1.1, ease: "power3.out", delay: i * .01 }));
  gsap.fromTo(".scratch__under > *", { scale: .85, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: .7, stagger: .1, ease: "back.out(2)", delay: .15 });
  gsap.fromTo(wrap, { scale: 1 }, { scale: 1.04, duration: .18, yoyo: true, repeat: 1, ease: "power2.out" });
}

/* ---------------------------------------------------------------------
   Map link, ink names, index
   --------------------------------------------------------------------- */
function maps() { $$("[data-map]").forEach((a) => { a.href = CONFIG.maps; }); }

// Script lines get a wrapper so a gold pen nib can ride the edge of the ink as it is written
function inkify() {
  $$("[data-write]").forEach((n) => {
    n.innerHTML = `<span class="ink"><span class="ink__t">${n.innerHTML}</span><i class="ink__nib" aria-hidden="true"></i></span>`;
  });
}

function suite(go) {
  const dlg = $("#suite"), btn = $("#suiteBtn");
  btn.addEventListener("click", () => dlg.showModal());
  $("[data-close]", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  $$("a", dlg).forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); dlg.close(); go(a.getAttribute("href")); }));
  dlg.addEventListener("close", () => btn.focus({ preventScroll: true }));
}

/* ---------------------------------------------------------------------
   Scroll choreography (GSAP + ScrollTrigger)
   --------------------------------------------------------------------- */
function motion() {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  let heroST = null;
  const mm = gsap.matchMedia();

  mm.add({ full: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (ctx) => {
    const suiteTrigger = () => ScrollTrigger.create({ trigger: "#invitation", start: "top 60%", onEnter: () => $("#suiteBtn").classList.add("is-on"), onLeaveBack: () => $("#suiteBtn").classList.remove("is-on") });
    if (!ctx.conditions.full) { suiteTrigger(); return; }
    document.documentElement.classList.add("motion");

    /* petals everywhere */
    animatePetals(window.__petals);

    /* 1 · the envelope opens under the hand ---------------------------------- */
    const hero = $("#envelope"), env = $("#heroEnv"), card = $(".env__card", env), flap = $(".env__flap", env);
    // where the card sits: fully clear of the envelope (so changing its layer can never show), then centred and enlarged
    const cardOut = () => -(card.offsetTop + card.offsetHeight) - 10;
    const centerY = () => hero.clientHeight * .45 - (env.offsetTop + card.offsetTop + card.offsetHeight / 2);
    const fitScale = () => Math.min(1.3, (hero.clientWidth - 40) / card.offsetWidth);
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: hero, start: "top top", end: "+=120%", pin: true, scrub: .6, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: (s) => hero.classList.toggle("is-opened", s.progress > .02) },
    });
    heroST = tl.scrollTrigger;
    tl.fromTo(".scene__bg img", { scale: 1.1 }, { scale: 1, duration: .72 }, 0)
      .to("#heroHint", { autoAlpha: 0, duration: .05 }, 0)
      // 1 the seal cracks and falls away
      .to(".seal-half--l", { xPercent: -70, yPercent: 60, rotation: -40, autoAlpha: 0, duration: .1, ease: "power1.in" }, 0)
      .to(".seal-half--r", { xPercent: 70, yPercent: 75, rotation: 35, autoAlpha: 0, duration: .1, ease: "power1.in" }, 0)
      .to(".hero__title", { y: 24, autoAlpha: 0, duration: .12 }, .04)
      .to(".hero__crest", { y: -20, autoAlpha: 0, duration: .12 }, .06)
      // 2 the flap lifts; it drops behind the card at exactly 90°, when it is edge-on and the swap is invisible
      .to(flap, { rotationX: 180, duration: .18, ease: "sine.inOut" }, .08)
      .set(flap, { zIndex: 1 }, .17)
      // 3 the card slides all the way out
      .to(card, { y: cardOut, duration: .24, ease: "power2.inOut" }, .26)
      .set(card, { zIndex: 5 }, .5)
      // 4 the envelope falls away while the card comes forward to the centre
      .to([".hero .env__back", ".hero .env__pocket", flap], { y: () => hero.clientHeight * .5, autoAlpha: 0, duration: .2, ease: "power2.in" }, .5)
      .to(card, { y: centerY, scale: fitScale, duration: .22, ease: "power2.inOut" }, .5)
      // 5 hold on the card; when the pin releases it scrolls away with the invitation right beneath it
      .to({}, { duration: .06 });

    // tap the envelope: travel through the opening for the guest
    env.addEventListener("click", () => { if (heroST) gsap.to(window, { scrollTo: heroST.end + 2, duration: 2.6, ease: "power1.inOut" }); });
    gsap.to(".env__seal", { scale: 1.05, duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut" });

    /* pages: dissolve in and settle -------------------------------------------- */
    // The crossfade starts only once the previous page has been seen whole (its last 18svh overlap
    // this page), so artwork at the bottom of a page, like the couples, is never covered while at rest.
    const bgs = [$(".scene__bg"), ...$$(".page__bg")];
    $$(".page").forEach((page, i) => {
      const range = () => ({ trigger: page, start: "top 82%", end: "top top", scrub: true });
      gsap.fromTo(bgs[i], { "--fadeB": "0svh" }, { "--fadeB": "32svh", ease: "none", scrollTrigger: range() });
      gsap.fromTo($(".page__bg", page), { autoAlpha: 0, "--fade": "60svh" }, { autoAlpha: 1, "--fade": "0svh", ease: "power1.out", scrollTrigger: range() });
      // the art settles down onto its bottom edge as it arrives, then stays put so nothing is cropped
      gsap.fromTo($(".page__bg img", page), { yPercent: 3 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: page, start: "top bottom", end: "top top", scrub: true } });
    });

    /* type, as on the reference: script lines are written in ink by a gold nib;
       prose rises word by word (14px, 75ms apart, long ease-out) ------------------ */
    $$("[data-write]").forEach((n) => {
      const ink = $(".ink", n), nib = $(".ink__nib", n);
      gsap.timeline({ scrollTrigger: { trigger: n, start: "top 88%" } })
        .fromTo(ink, { "--ink": 0 }, { "--ink": 100, duration: 1.9, ease: "power1.inOut" })
        .fromTo(nib, { autoAlpha: 0, scale: .4 }, { autoAlpha: 1, scale: 1, duration: .25 }, 0)
        .to(nib, { autoAlpha: 0, scale: .4, duration: .35 }, ">-.3");
    });
    $$("[data-words]").forEach((t) => {
      const split = SplitText.create(t, { type: "words", wordsClass: "w" });
      gsap.from(split.words, { autoAlpha: 0, y: 14, duration: 1.2, ease: "power4.out", stagger: .075,
        scrollTrigger: { trigger: t, start: "top 90%" } });
    });

    /* gentle rises, created last so every pin is already measured */
    gsap.set(".rise", { autoAlpha: 0, y: 14 });
    ScrollTrigger.batch(".rise", { start: "top 92%", once: true,
      onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: .09, duration: 1.1, ease: "power4.out", overwrite: true }) });
    suiteTrigger();
    return () => { heroST = null; document.documentElement.classList.remove("motion"); };
  });

  return (hash) => gsap.to(window, { scrollTo: { y: hash, autoKill: true }, duration: reduceMQ.matches ? 0 : 1.4, ease: "power2.inOut" });
}

/* ---------------------------------------------------------------------
   Boot
   --------------------------------------------------------------------- */
/* ---------------------------------------------------------------------
   Music: try to play as the site opens. Browsers block sound until the
   guest interacts, so if that fails it starts on the first tap, touch or
   key press anywhere. There is no on-screen control.
   --------------------------------------------------------------------- */
function music() {
  const song = $("#song");
  song.volume = .8;
  const play = () => song.play().catch(() => {});
  const events = ["pointerdown", "touchstart", "keydown", "click"];
  const unlock = () => {
    if (!song.paused) return;
    play().then(() => { if (!song.paused) events.forEach((t) => removeEventListener(t, unlock, true)); });
  };
  events.forEach((t) => addEventListener(t, unlock, { capture: true, passive: true }));
  // keep it quiet while the page is hidden (locked phone, switched app)
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { if (!song.paused) { song.pause(); song.dataset.resume = "1"; } }
    else if (song.dataset.resume) { delete song.dataset.resume; play(); }
  });
  play(); // autoplay attempt as the site opens
}
music();

window.__petals = buildPetals();
maps();
inkify();
let go = (h) => $(h).scrollIntoView();
suite((h) => go(h));

const card = scratchCard(() => {});

// reduced motion or no GSAP: the envelope simply leads to the invitation
$("#heroEnv").addEventListener("click", () => { if (!document.documentElement.classList.contains("motion")) go("#invitation"); });

if (hasGsap) {
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]) : Promise.resolve();
  fontsReady.then(() => { card.repaint(); go = motion(); ScrollTrigger.refresh(); });
  addEventListener("load", () => ScrollTrigger.refresh());
}
