/* Movimiento: GSAP + ScrollTrigger + Lenis (scroll suave). Si alguna librería no carga, la página sigue funcionando. */
(function () {
  const reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("v2");

  // Cursor y grano
  const cur = document.querySelector(".cursor");
  if (cur && matchMedia("(hover:hover) and (pointer:fine)").matches && !reducir) {
    document.documentElement.classList.add("cursor-on");
    const x = (window.gsap && gsap.quickTo) ? gsap.quickTo(cur, "x", { duration: .35, ease: "power3" }) : (v) => cur.style.left = v + "px";
    const y = (window.gsap && gsap.quickTo) ? gsap.quickTo(cur, "y", { duration: .35, ease: "power3" }) : (v) => cur.style.top = v + "px";
    addEventListener("pointermove", (e) => { x(e.clientX); y(e.clientY); }, { passive: true });
    document.addEventListener("pointerover", (e) => { if (e.target.closest("a,button,figure,.hito,.sello-bloqueo")) cur.classList.add("hover"); });
    document.addEventListener("pointerout", (e) => { if (e.target.closest("a,button,figure,.hito,.sello-bloqueo")) cur.classList.remove("hover"); });
  } else if (cur) {
    cur.remove();
  }

  // Lo siguiente necesita GSAP
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Scroll suave
  if (window.Lenis && !reducir) {
    const lenis = new Lenis({ lerp: .085, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Intro: "Para Fer" sube, la cortina se levanta
  const intro = document.querySelector(".intro");
  if (intro && !reducir) {
    const texto = intro.querySelector("p");
    gsap.timeline({ onComplete: () => intro.remove() })
      .fromTo(texto, { yPercent: 110, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.2, ease: "expo.out" })
      .to(texto, { yPercent: -110, duration: .9, ease: "expo.in", delay: .5 })
      .to(intro, { yPercent: -100, duration: 1.2, ease: "expo.inOut" }, "-=.25");
  } else if (intro) {
    intro.remove();
  }

  // Palabras que suben desde una máscara
  function partir(root) {
    root.querySelectorAll("[data-split]:not(.partido)").forEach((el) => {
      const palabras = el.textContent.trim().split(/\s+/);
      el.classList.add("partido", "split");
      el.innerHTML = palabras.map((p) => `<span class="w"><span>${p}</span></span>`).join(" ");
      if (!reducir) {
        gsap.from(el.querySelectorAll(".w > span"), {
          yPercent: 115, duration: 1.3, ease: "expo.out", stagger: .07,
          scrollTrigger: { trigger: el, start: "top 90%" }
        });
      }
    });
  }

  // Títulos que se descubren al entrar
  function titulos(root) {
    root.querySelectorAll("h2:not(.revelado)").forEach((h) => {
      h.classList.add("revelado");
      if (reducir) return;
      gsap.from(h, {
        clipPath: "inset(0 0 100% 0)", y: 50, duration: 1.5, ease: "expo.out",
        scrollTrigger: { trigger: h, start: "top 88%" }
      });
    });
  }

  // Imágenes con parallax dentro de su marco
  function parallax(root) {
    if (reducir) return;
    root.querySelectorAll(".gallery figure, .cap-fotos figure").forEach((fig) => {
      const img = fig.querySelector("img");
      if (!img || img.dataset.px) return;
      img.dataset.px = "1";
      gsap.fromTo(img, { yPercent: -9 }, {
        yPercent: 9, ease: "none",
        scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true }
      });
    });
  }

  // Marcas de la línea de tiempo: entran en escena una a una
  function hitos(root) {
    if (reducir) return;
    gsap.from(root.querySelectorAll(".hito"), {
      opacity: 0, y: 80, rotate: 1.5, duration: 1.1, ease: "expo.out", stagger: .12,
      scrollTrigger: { trigger: root.querySelector(".linea") || root.querySelector(".hito"), start: "top 80%" }
    });
  }

  // Línea de tiempo: se fija y se recorre en horizontal.
  // scrub: true sigue al scroll sin retraso (Lenis ya suaviza la rueda). Cada tarjeta se enfoca al pasar
  // por el centro y el texto de la fecha se desplaza un poco más lento, para dar profundidad.
  const linea = document.querySelector(".linea");
  if (linea && !reducir) {
    const pista = linea.querySelector(".linea-track");
    const distancia = () => Math.max(0, pista.scrollWidth - innerWidth);
    const recorrido = gsap.to(pista, {
      x: () => -distancia(), ease: "none",
      scrollTrigger: { trigger: linea, pin: true, scrub: true, start: "top top", end: () => "+=" + distancia(), invalidateOnRefresh: true }
    });
    linea.querySelectorAll(".hito").forEach((h) => {
      gsap.fromTo(h, { opacity: .4, scale: .93 }, {
        opacity: 1, scale: 1, ease: "none",
        scrollTrigger: { containerAnimation: recorrido, trigger: h, start: "left 92%", end: "left 50%", scrub: true }
      });
      const fecha = h.querySelector(".fecha");
      if (fecha) gsap.fromTo(fecha, { x: 70 }, {
        x: -70, ease: "none",
        scrollTrigger: { containerAnimation: recorrido, trigger: h, start: "left right", end: "right left", scrub: true }
      });
    });
  }

  // Números que cuentan al entrar
  function contar(root) {
    if (reducir) return;
    root.querySelectorAll("[data-contar]").forEach((el) => {
      const fin = parseInt(el.dataset.contar, 10);
      const obj = { v: 0 };
      gsap.to(obj, {
        v: fin, duration: 2, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%" },
        onUpdate: () => { el.textContent = Math.round(obj.v); }
      });
    });
  }

  function todo(root) {
    partir(root);
    titulos(root);
    parallax(root);
    contar(root);
    ScrollTrigger.refresh();
  }

  todo(document);

  // Lo llaman los capítulos al cargar su contenido
  window.motionInit = (root) => todo(root || document);
})();
