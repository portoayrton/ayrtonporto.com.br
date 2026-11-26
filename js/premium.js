/* ap.films — camada "premium" (26/11/2026). Roda depois do main.js.
   Regras que guiaram (skills do Emil Kowalski): cada movimento tem função, decoração só faz fade,
   nada de mola/pulo, rolagem manda (scrub) onde a pessoa está lendo, entradas com ease-out forte,
   hover só com mouse de verdade, "reduzir movimento" desliga tudo o que anda. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  const P = window.AP_PROJECTS || [];
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- Grão de película: ruído gerado na hora (sem arquivo), bem fraco ---------- */
  const grain = document.createElement("div");
  grain.className = "grain"; grain.setAttribute("aria-hidden", "true");
  const c = document.createElement("canvas"); c.width = c.height = 180;
  const g = c.getContext("2d"), img = g.createImageData(180, 180);
  for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  grain.style.backgroundImage = `url(${c.toDataURL("image/png")})`;
  document.body.appendChild(grain);

  /* ---------- Rótulos de capítulo ---------- */
  const label = (n, text, end) => {
    const d = document.createElement("div");
    d.className = "sec-label";
    d.innerHTML = `<span class="sec-label__n">(${n})</span><span>${text}</span><span class="sec-label__end">${end}</span>`;
    return d;
  };
  const years = P.filter((p) => p.featured).map((p) => +p.year).filter(Boolean);
  const feats = $("#features");
  if (feats) feats.before(label("01", "Trabalhos selecionados", years.length ? (Math.min(...years) === Math.max(...years) ? String(years[0]) : `${Math.min(...years)} — ${Math.max(...years)}`) : ""));
  const crafted = $(".crafted .container");
  if (crafted) crafted.prepend(label("02", "Manifesto", "Amazonas · São Paulo"));
  const svcHead = $(".services__head");
  if (svcHead) { svcHead.before(label("03", "O que eu faço", `${String($$(".service").length).padStart(2, "0")} serviços`)); const cap = $(".caps", svcHead); if (cap) cap.remove(); }
  const proc = $(".process__title");
  if (proc) { proc.before(label("04", "Como eu trabalho", `${String($$(".process__grid > div").length).padStart(2, "0")} etapas`)); const cap = $(".caps", proc); if (cap) cap.remove(); }
  const cli = $(".clients__head");
  if (cli) { const w = document.createElement("div"); w.className = "container"; w.appendChild(label("05", "Clientes", `${(window.AP_CLIENTS || []).length} marcas`)); cli.before(w); }
  const contact = $(".contact");
  if (contact) {
    const col = $(".contact__grid > div", contact);
    const cap = col && $(".caps", col);
    if (cap) cap.replaceWith(label("06", "Contato", "Manaus, AM"));
  }

  /* ---------- Hero: barras de cinema, timecode real do reel e indicação de rolar ---------- */
  const hero = $(".hero"), reel = $("#heroReel");
  if (hero) {
    hero.insertAdjacentHTML("beforeend", `
      <div class="hero__bar hero__bar--top" aria-hidden="true"></div>
      <div class="hero__bar hero__bar--bottom" aria-hidden="true"></div>
      <div class="hero__hud" aria-hidden="true">
        <span>Amazonas · São Paulo</span>
        <span class="hero__scroll">Role<i></i></span>
        <span class="hero__tc"><b>Reel</b><span class="hero__tc-v">00:00:00:00</span></span>
      </div>`);
    const tcEl = $(".hero__tc-v", hero);
    const pad = (n) => String(Math.floor(n)).padStart(2, "0");
    let visible = true, raf = 0, last = "";
    const tick = () => {
      if (reel && visible) {
        const t = reel.currentTime || 0, f = Math.floor((t % 1) * 24);
        const s = `${pad(t / 3600)}:${pad((t / 60) % 60)}:${pad(t % 60)}:${pad(f)}`;
        if (s !== last) { tcEl.textContent = s; last = s; }
      }
      raf = visible ? requestAnimationFrame(tick) : 0;
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); }).observe(hero);
    raf = requestAnimationFrame(tick);
  }

  /* ---------- Destaques: número de cada um e película escura para o empilhamento ---------- */
  const featureEls = $$(".feature[data-slug]");
  featureEls.forEach((f, i) => {
    f.insertAdjacentHTML("afterbegin", `<span class="feature__index">${String(i + 1).padStart(2, "0")} / ${String(featureEls.length).padStart(2, "0")}</span>`);
    f.insertAdjacentHTML("beforeend", `<div class="feature__dim" aria-hidden="true"></div>`);
  });

  /* ---------- Manifesto: palavras viram spans ---------- */
  $$(".scrub-words").forEach((el) => {
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="sw">${w}</span>`).join(" ");
  });

  /* ---------- Clientes: cheio/vazado alternando dentro de cada metade (o laço não pula na emenda) ---------- */
  const track = $(".marquee__track");
  if (track) {
    const items = [...track.children], half = items.length / 2;
    items.forEach((it, i) => it.classList.toggle("is-outline", (i % half) % 2 === 1));
  }

  /* ---------- Serviços: prévia do trabalho que segue o mouse ---------- */
  const services = $$(".service");
  if (services.length && finePointer && !reduce) {
    const pick = (slug, extra = 0) => { const p = P.find((x) => x.slug === slug); return p ? `${p.video}#t=${(p.start || 0) + extra}` : null; };
    const srcs = [pick("encantados", 2), pick("parintins-de-cima", 1), window.AP_REEL ? `${window.AP_REEL}#t=2` : null, pick("spfw-2026", 2), pick("bw-olhar-trailer", 1)];
    const box = document.createElement("div");
    box.className = "svc-preview"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<div class="svc-preview__clip">${srcs.map((s) => `<video muted playsinline loop preload="none" data-src="${s || ""}"></video>`).join("")}</div>`;
    document.body.appendChild(box);
    const vids = $$("video", box);
    let loaded = false, active = -1;
    const pos = { x: innerWidth / 2, y: innerHeight / 2, r: 0 }, target = { x: pos.x, y: pos.y };
    if (hasGsap) gsap.set(box, { xPercent: -50, yPercent: -50, x: pos.x, y: pos.y });
    const wrap = $("#servicos");
    wrap.addEventListener("mouseenter", () => {
      if (loaded) return; loaded = true;
      vids.forEach((v) => { if (v.dataset.src) { v.src = v.dataset.src; v.preload = "auto"; } });
    });
    services.forEach((s, i) => s.addEventListener("mouseenter", (e) => {
      if (!box.classList.contains("is-on")) { pos.x = target.x = e.clientX; pos.y = target.y = e.clientY; }
      box.classList.add("is-on");
      if (active === i) return;
      vids.forEach((v, k) => { v.classList.toggle("is-active", k === i); if (k === i) { const p = v.play(); p && p.catch(() => {}); } else v.pause(); });
      active = i;
    }));
    wrap.addEventListener("mouseleave", () => { box.classList.remove("is-on"); vids.forEach((v) => v.pause()); active = -1; });
    window.addEventListener("mousemove", (e) => { target.x = e.clientX; target.y = e.clientY; }, { passive: true });
    if (hasGsap) gsap.ticker.add((t, dt) => {
      if (!box.classList.contains("is-on") && Math.abs(pos.r) < 0.05) return;
      const k = 1 - Math.exp(-(dt / 1000) * 9);              // segue com um leve atraso (é decoração, não ponteiro)
      const dx = target.x - pos.x;
      pos.x += dx * k; pos.y += (target.y - pos.y) * k;
      pos.r += (gsap.utils.clamp(-7, 7, dx * 0.06) - pos.r) * k; // inclina na direção do movimento e volta reto ao parar
      gsap.set(box, { x: pos.x + 40, y: pos.y, rotate: pos.r });
    });
  }

  if (!hasGsap || reduce) return;

  /* Rótulos: decoração, só fade */
  $$(".sec-label").forEach((l) => gsap.from(l, { opacity: 0, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: l, start: "top 92%" } }));

  /* Hero: ao rolar, o quadro "fecha" como no fim de um plano: barras crescem e o título sobe devagar */
  if (hero) {
    const st = { trigger: hero, start: "top top", end: "bottom top", scrub: true };
    gsap.to(".hero__bar", { scaleY: 1, ease: "power1.in", scrollTrigger: st });
    gsap.to(".hero__inner", { yPercent: -18, opacity: 0.35, ease: "none", scrollTrigger: { ...st } });
    gsap.to(".hero__hud", { opacity: 0, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "30% top", scrub: true } });
    gsap.from(".hero__hud", { opacity: 0, y: 10, duration: 0.9, ease: "expo.out", delay: sessionStorage.getItem("ap-intro") && performance.now() < 4000 ? 2.4 : 1.2 });
  }

  /* Destaques: o vídeo se revela pelo recorte ao entrar; o anterior recua e escurece quando o próximo cobre */
  featureEls.forEach((f, i) => {
    gsap.fromTo($(".media", f), { clipPath: "inset(10% 8% 10% 8% round 24px)" },
      { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: f, start: "top 88%" } });
    const next = featureEls[i + 1];
    if (!next) return;
    const st = { trigger: next, start: "top bottom", end: "top 84px", scrub: true };
    gsap.to(f, { scale: 0.93, ease: "none", scrollTrigger: st });
    gsap.to($(".feature__dim", f), { opacity: 0.6, ease: "none", scrollTrigger: { ...st } });
  });

  /* Manifesto acende palavra a palavra conforme a leitura */
  $$(".scrub-words").forEach((el) => gsap.to($$(".sw", el), {
    opacity: 1, ease: "none", stagger: 0.12,
    scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true }
  }));

  /* Contato: a tela amarela se abre ao chegar */
  if (contact) gsap.fromTo(contact, { clipPath: "inset(7% 4% 0% 4% round 40px)" },
    { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: contact, start: "top bottom", end: "top 30%", scrub: true } });

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
