/* ap.films v4 (27/11/2026). Carrega ANTES do main.js (monta o HTML para o main.js já ligar
   autoplay e cursor) e liga as animações logo depois dele (setTimeout 0).
   - Abertura: a mesma do site no ar; ao rolar, o "ap.films" vira janela e a câmera entra no "l" até o reel.
   - Manifesto com cápsulas de filme e serviços com o vídeo no fundo (vindos da v3). */
(() => {
  const P = window.AP_PROJECTS || [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const bySlug = (s) => P.find((p) => p.slug === s);
  const src = (s, extra = 0) => { if (s === "reel") return `${window.AP_REEL}#t=${2 + extra}`; const p = bySlug(s); return p ? `${p.video}#t=${(p.start || 0) + extra}` : ""; };

  /* ---------- Manifesto: cápsulas de filme dentro das palavras ---------- */
  $$(".x-cap").forEach((el) => { el.setAttribute("data-autoplay", ""); el.innerHTML = `<video muted playsinline loop preload="metadata" src="${src(el.dataset.cap, 1)}"></video>`; });
  $$(".x-l").forEach((l) => { l.innerHTML = `<span class="x-l__in">${l.innerHTML}</span>`; });

  /* ---------- Serviços: um vídeo de fundo por serviço ---------- */
  const svcs = $$(".x-svc"), bg = $(".x-services__bg"), list = $(".x-services__list");
  if (bg) bg.innerHTML = svcs.map((s) => `<video muted playsinline loop preload="none" data-src="${src(s.dataset.video, 1)}"></video>`).join("");
  const bgVids = bg ? $$("video", bg) : [];
  let loaded = false;
  const loadBg = () => { if (loaded) return; loaded = true; bgVids.forEach((v) => { v.src = v.dataset.src; v.preload = "auto"; }); };
  const setSvc = (i) => {
    svcs.forEach((s, k) => s.classList.toggle("is-on", k === i));
    list && list.classList.toggle("has-on", i >= 0);
    bgVids.forEach((v, k) => { const on = k === i; v.classList.toggle("is-on", on); if (on) { const p = v.play(); p && p.catch(() => {}); } else v.pause(); });
  };
  if (svcs.length) {
    new IntersectionObserver(([e]) => { if (e.isIntersecting) loadBg(); }, { rootMargin: "400px" }).observe($(".x-services"));
    if (fine) {
      svcs.forEach((s, i) => s.addEventListener("mouseenter", () => setSvc(i)));
      list.addEventListener("mouseleave", () => setSvc(-1));
    } else {
      // no celular: o serviço que passa pelo meio da tela acende sozinho
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setSvc(svcs.indexOf(e.target)); }), { rootMargin: "-45% 0px -45% 0px" });
      svcs.forEach((s) => io.observe(s));
    }
  }

  /* ================= Animações (depois do main.js) ================= */
  setTimeout(() => {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined" || reduce) return;

    /* ---------- Abertura: entrar nas letras ---------- */
    const hero = $(".hero"), inner = $(".hero__inner"), reel = $(".hero__reel"), shade = $(".hero__reel-shade");
    const words = $$(".hero .brandword__w"), bw = $(".hero .brandword");
    if (hero && inner && words.length === 2 && reel) {
      const knock = document.createElement("div");
      knock.className = "hero__knock"; knock.setAttribute("aria-hidden", "true");
      knock.innerHTML = `<div class="hero__knock-word"><span>ap</span><span>films</span></div>`;
      inner.before(knock);
      const kw = $(".hero__knock-word", knock), ks = $$("span", kw);
      // posição de algo dentro do hero sem contar animações (offset, não getBoundingClientRect)
      const offsetIn = (el) => { let x = 0, y = 0; for (let n = el; n && n !== hero; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return { x, y }; };
      let tl;
      const build = () => {
        if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(true); tl.kill(); }
        gsap.set([knock, inner, reel, shade, kw], { clearProps: "all" });
        const fs = getComputedStyle(bw).fontSize;
        words.forEach((w, i) => { const o = offsetIn(w); Object.assign(ks[i].style, { left: o.x + "px", top: o.y + "px", fontSize: fs }); });
        // o ponto de entrada da câmera: meio da haste do "l" de films
        const t = words[1].firstChild, r = document.createRange();
        r.setStart(t, 2); r.setEnd(t, 3);
        const lr = r.getBoundingClientRect(), wr = words[1].getBoundingClientRect(), o1 = offsetIn(words[1]);
        const ox = o1.x + (lr.left - wr.left) + lr.width / 2, oy = o1.y + (lr.top - wr.top) + lr.height * 0.58;
        kw.style.transformOrigin = `${ox}px ${oy}px`;
        const S = Math.max(innerWidth, innerHeight) / Math.max(4, lr.width * 0.28);
        tl = gsap.timeline({ scrollTrigger: { trigger: hero, start: "top top", end: "+=140%", pin: true, scrub: true, anticipatePin: 1, refreshPriority: 1 } })
          .to(knock, { opacity: 1, duration: 0.16, ease: "none" }, 0)
          .to(inner, { opacity: 0, duration: 0.16, ease: "none" }, 0)
          .to(reel, { opacity: 1, filter: "grayscale(0) contrast(1)", duration: 0.2, ease: "none" }, 0)
          .to(shade, { opacity: 0, duration: 0.2, ease: "none" }, 0)
          .to(kw, { scale: S, duration: 0.84, ease: "power3.in" }, 0.16)
          .to(knock, { opacity: 0, duration: 0.16, ease: "none" }, 0.84);
      };
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { build(); ScrollTrigger.refresh(); });
      let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); ScrollTrigger.refresh(); }, 200); });
    }

    /* ---------- Manifesto: as linhas sobem e as cápsulas abrem como uma janela ---------- */
    const lines = $$(".x-l__in"), caps = $$(".x-cap");
    if (lines.length) {
      gsap.from(lines, { yPercent: 105, duration: 1.1, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".x-manifesto__text", start: "top 80%" } });
      gsap.from(caps, { width: 0, marginLeft: 0, marginRight: 0, duration: 1.2, ease: "expo.inOut", stagger: 0.12, delay: 0.35, scrollTrigger: { trigger: ".x-manifesto__text", start: "top 80%" } });
    }

    /* ---------- Serviços: os nomes entram em cascata ---------- */
    if (svcs.length) gsap.from(svcs, { opacity: 0, y: 30, duration: 1, ease: "expo.out", stagger: 0.06, clearProps: "opacity,transform", scrollTrigger: { trigger: list, start: "top 85%" } });

    addEventListener("load", () => ScrollTrigger.refresh());
  }, 0);
})();
