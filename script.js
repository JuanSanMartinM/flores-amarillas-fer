/* ───────── Estrellas de fondo: repartidas al azar, algunas titilan ───────── */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".stars").forEach((cielo) => {
    const caja = cielo.getBoundingClientRect();
    const cuantas = Math.max(40, Math.min(170, Math.round((caja.width * caja.height) / 5200)));
    for (let i = 0; i < cuantas; i++) {
      const s = document.createElement("i");
      const grande = Math.random() < 0.12;
      const t = grande ? 2 + Math.random() * 1.2 : 0.8 + Math.random() * 1.1;
      const o = (0.3 + Math.random() * 0.6).toFixed(2);
      s.style.cssText = `width:${t}px;height:${t}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;opacity:${o};--o:${o}`;
      if (i % 5 === 0) s.className = "oro";
      if (grande) s.style.boxShadow = "0 0 6px rgba(255,240,190,.8)";
      if (Math.random() < 0.3) {
        s.classList.add("titila");
        s.style.setProperty("--t", (3 + Math.random() * 4).toFixed(1) + "s");
        s.style.setProperty("--r", (-Math.random() * 6).toFixed(1) + "s");
      }
      cielo.appendChild(s);
    }
  });
});


/* ───────── Poema: cielo de pinceladas + versos que aparecen ───────── */
(function () {
  document.documentElement.classList.add("js");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Versos, caminitos y constelación: aparecen al llegar a ellos
  const piezas = document.querySelectorAll(".verse, .camino, .juntos, .mapa");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.35, rootMargin: "0px 0px -8% 0px" });
    piezas.forEach((el) => io.observe(el));
  } else {
    piezas.forEach((el) => el.classList.add("in"));
  }

  // Cielo pintado
  const canvas = document.querySelector(".sky-canvas");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  let trazos = [], idx = 0, porFrame = 60, raf = 0, empezo = false, anchoPrevio = 0;

  function azar(seed) { return () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296; }
  const elegir = (r, arr) => arr[Math.floor(r() * arr.length)];

  const AZUL_HONDO = ["#0c1b45", "#122a63", "#16337a", "#1a3d8c", "#2456b0"];
  const AZUL_MEDIO = ["#2456b0", "#3a6fc4", "#4f86d4", "#1a3d8c", "#6f9bd8"];
  const AZUL_CLARO = ["#8db4e3", "#bcd3ee", "#6f9bd8", "#e4e3c4", "#4f86d4"];
  const ORO = ["#f3cf55", "#e9b93f", "#d99a2b", "#f6dc7a", "#c9c27a"];
  const LUZ = ["#fff6c9", "#fbe98a", "#fdf0a8"];

  function preparar() {
    const caja = canvas.getBoundingClientRect();
    const W = caja.width, H = caja.height;
    if (!W || !H) return;
    anchoPrevio = W;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = "round"; ctx.lineJoin = "round";

    const r = azar(9102026);
    const cielo = H * 0.5;                       // franja donde la pintura va completa
    const S = Math.min(W, cielo * 1.25);         // escala de los remolinos
    const u = Math.max(1, Math.min(W / 390, 2.3));

    const remolinos = [
      { x: W * 0.40, y: cielo * 0.50, r: S * 0.27, s: 1 },
      { x: W * 0.66, y: cielo * 0.66, r: S * 0.17, s: -1 },
    ];
    const astros = [
      { x: W * 0.84, y: cielo * 0.17, r: S * 0.105 },  // la luna
      { x: W * 0.12, y: cielo * 0.14, r: S * 0.055 },
      { x: W * 0.30, y: cielo * 0.10, r: S * 0.040 },
      { x: W * 0.56, y: cielo * 0.19, r: S * 0.050 },
      { x: W * 0.09, y: cielo * 0.50, r: S * 0.045 },
      { x: W * 0.90, y: cielo * 0.52, r: S * 0.050 },
      { x: W * 0.20, y: cielo * 0.84, r: S * 0.042 },
      { x: W * 0.82, y: cielo * 0.90, r: S * 0.038 },
    ];

    function campo(x, y) {
      let vx = 1, vy = 0.38 * Math.sin(x * 0.0065 / u + y * 0.004) + 0.22 * Math.sin(y * 0.011 / u);
      let giro = 0, brillo = 0, cerca = 9;
      for (const v of remolinos) {
        const dx = x - v.x, dy = y - v.y, d = Math.hypot(dx, dy) + 0.001;
        const w = Math.exp(-(d * d) / (2 * v.r * v.r)) * 3.4;
        vx += (-dy / d) * w * v.s - (dx / d) * w * 0.22;
        vy += (dx / d) * w * v.s - (dy / d) * w * 0.22;
        // bandas claras que dan vueltas dentro del remolino
        giro = Math.max(giro, w / 3.4 * (0.55 + 0.45 * Math.sin(d / v.r * 9)));
      }
      for (const a of astros) {
        const dx = x - a.x, dy = y - a.y, d = Math.hypot(dx, dy) + 0.001;
        const w = Math.exp(-(d * d) / (2 * a.r * a.r)) * 7;
        vx += (-dy / d) * w; vy += (dx / d) * w;
        brillo = Math.max(brillo, Math.exp(-(d * d) / (2 * (a.r * 0.8) * (a.r * 0.8))));
        cerca = Math.min(cerca, d / a.r);
      }
      return { ang: Math.atan2(vy, vx), giro, brillo, cerca };
    }

    function desvanecer(y) {
      const t = y / H;
      if (t < 0.46) return 1;
      if (t < 0.72) return 1 - (t - 0.46) / 0.26 * 0.86;
      return Math.max(0, 0.14 * (1 - (t - 0.72) / 0.28));
    }

    const total = Math.round((W * H) / (36 * u));
    const paso = 3 * Math.pow(u, 0.6);
    trazos = [];
    for (let i = 0; i < total; i++) {
      let x = r() * W, y = r() * H;
      const f0 = campo(x, y);
      let color, orden = r();
      if (r() < f0.brillo * 1.25) {
        color = f0.cerca < 0.42 ? elegir(r, LUZ) : elegir(r, ORO);
        orden += 0.75;                               // las estrellas se encienden al final
      } else if (r() < f0.giro * 0.75) {
        color = elegir(r, AZUL_CLARO); orden += 0.3;
      } else {
        color = r() < 0.36 ? elegir(r, AZUL_MEDIO) : elegir(r, AZUL_HONDO);
      }
      const n = 4 + Math.floor(r() * 9);
      const pts = [x, y];
      for (let k = 0; k < n; k++) {
        const a = campo(x, y).ang;
        x += Math.cos(a) * paso; y += Math.sin(a) * paso;
        pts.push(x, y);
      }
      trazos.push({ pts, color, w: (1.7 + r() * 2.6) * Math.sqrt(u), a: (0.55 + r() * 0.4) * desvanecer(pts[1]), orden });
    }
    trazos.sort((p, q) => p.orden - q.orden);
    idx = 0;
    porFrame = Math.ceil(trazos.length / 300);       // ~5 s a 60 fps
  }

  function pintar(hasta) {
    for (; idx < hasta && idx < trazos.length; idx++) {
      const t = trazos[idx];
      ctx.globalAlpha = t.a; ctx.strokeStyle = t.color; ctx.lineWidth = t.w;
      ctx.beginPath(); ctx.moveTo(t.pts[0], t.pts[1]);
      for (let k = 2; k < t.pts.length; k += 2) ctx.lineTo(t.pts[k], t.pts[k + 1]);
      ctx.stroke();
    }
  }
  function cuadro() {
    pintar(idx + porFrame);
    if (idx < trazos.length) raf = requestAnimationFrame(cuadro);
  }
  function empezar() {
    if (empezo) return;
    empezo = true;
    if (reduce) pintar(trazos.length); else raf = requestAnimationFrame(cuadro);
  }

  preparar();
  if ("IntersectionObserver" in window) {
    const ojo = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { empezar(); ojo.disconnect(); }
    }, { threshold: 0.1 });
    ojo.observe(canvas);
  } else { empezar(); }

  // Si gira el teléfono o cambia el ancho, se vuelve a pintar completo (sin animación)
  let espera = 0;
  window.addEventListener("resize", () => {
    clearTimeout(espera);
    espera = setTimeout(() => {
      if (Math.abs(canvas.getBoundingClientRect().width - anchoPrevio) < 2) return;
      cancelAnimationFrame(raf);
      preparar();
      if (empezo) pintar(trazos.length);
    }, 200);
  });
})();

/* ───────── Capítulos: se abren según la fecha (hora de CDMX, UTC-6) ─────────
   Un .capitulo con data-unlock="AAAA-MM-DD" queda sellado hasta ese día a las 00:00.
   Si tiene data-contenido, ese archivo se carga al abrirse.
   Para revisar todo antes de tiempo, agrega ?preview al enlace. */
(function () {
  const vistaPrevia = window.TODO_ABIERTO; // ver candado.js
  const ahora = Date.now();
  const dia = 86400000;

  document.querySelectorAll(".capitulo[data-unlock]").forEach((cap) => {
    const [y, m, d] = cap.dataset.unlock.split("-").map(Number);
    const abre = Date.UTC(y, m - 1, d, 6); // 00:00 en CDMX
    const faltan = Math.ceil((abre - ahora) / dia);

    if (!vistaPrevia && ahora < abre) {
      cap.classList.add("sellado");
      const numero = cap.querySelector("[data-countdown]");
      const etiqueta = cap.querySelector("[data-label]");
      if (numero) numero.textContent = Math.max(1, faltan);
      if (etiqueta) etiqueta.textContent = faltan <= 1 ? "día" : "días";
      return;
    }

    cap.classList.remove("bloqueado", "sellado");
    cap.classList.add("abierto");
    const sello = cap.querySelector(".sello-bloqueo");
    if (sello) sello.remove();
    if (cap.dataset.contenido) {
      const s = document.createElement("script");
      s.src = cap.dataset.contenido;
      document.body.appendChild(s);
    }
  });

  // Aparecer al hacer scroll
  const reveal = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); reveal.unobserve(e.target); } });
  }, { threshold: 0.2 });
  document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

  // Barra superior: capítulo actual y progreso de lectura
  const barraCap = document.getElementById("barra-cap");
  const capitulos = document.querySelectorAll(".capitulo");
  const vigilar = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (!e.isIntersecting || !barraCap) return;
      const c = e.target;
      const estado = c.classList.contains("sellado") ? " · sellado" : c.classList.contains("bloqueado") ? " · sellado" : c.classList.contains("abierto") && !c.id.startsWith("cap1") ? " · abierto" : " · cerrado";
      barraCap.textContent = c.dataset.capLabel + estado;
    });
  }, { rootMargin: "-45% 0px -45% 0px" });
  capitulos.forEach((c) => vigilar.observe(c));

  const barra = document.querySelector(".barra");
  window.addEventListener("scroll", () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0;
    document.documentElement.style.setProperty("--p", p.toFixed(4));
    if (barra) barra.classList.toggle("compacta", scrollY > 80);
  }, { passive: true });
})();

/* ───────── Ajustes v2: hito de la línea de tiempo y respaldo si no carga GSAP ───────── */
(function () {
  const vistaPrevia = window.TODO_ABIERTO; // ver candado.js
  document.querySelectorAll(".hito[data-unlock]").forEach((h) => {
    const [y, m, d] = h.dataset.unlock.split("-").map(Number);
    const abre = Date.UTC(y, m - 1, d, 6);
    const estado = h.querySelector("[data-estado]");
    if (vistaPrevia || Date.now() >= abre) {
      h.classList.remove("sellado");
      if (estado) estado.textContent = "Abierto";
    } else if (estado) {
      estado.textContent = "Sellado hasta el 24 de diciembre";
    }
  });
  // Si no cargó GSAP, la cortina de inicio no debe quedarse para siempre
  setTimeout(() => { if (!window.gsap) document.querySelector(".intro")?.remove(); }, 1500);
})();

/* ───────── El rinconcito: conserva ?preview al entrar y, al volver, regresa a su puerta ───────── */
(function () {
  const entrar = document.querySelector(".entrar");
  if (entrar && new URLSearchParams(location.search).has("preview")) entrar.href += "?preview";
  if (location.hash !== "#rinconcito") return;
  document.querySelector(".intro")?.remove();
  // Espera a que la línea de tiempo se acomode; antes de eso la posición cambia
  window.addEventListener("load", () => setTimeout(() => {
    document.getElementById("rinconcito").scrollIntoView({ behavior: "instant" });
  }, 400));
})();
