// Piezas compartidas: ajustes, sonido, vibración, lienzo táctil y pintura del cielo.
const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);
const TAU = Math.PI * 2;
const rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pick = a => a[Math.floor(Math.random() * a.length)];

const guarda = {
  lee(k, def) { try { const v = localStorage.getItem('fer-' + k); return v === null ? def : JSON.parse(v); } catch { return def; } },
  pon(k, v) { try { localStorage.setItem('fer-' + k, JSON.stringify(v)); } catch {} },
};

// Sonido apagado por defecto (los sonidos están en asmr.js). Calma = menos movimiento.
const S = Object.assign(
  { sonido: false, musica: true, vol: .5, tacto: true, calma: matchMedia('(prefers-reduced-motion:reduce)').matches },
  guarda.lee('ajustes', {}));


/* ── Vibración ──
   Android: navigator.vibrate. iPhone no lo tiene; ahí el único toque posible es el del interruptor nativo de Safari:
   - iOS 26.5 o más nuevo: solo cuando el dedo toca de verdad una etiqueta de ese interruptor (un toquecito por tap, no al deslizar).
   - iOS 18 a 26.4: también se puede pedir desde el código, así que se siente al deslizar. */
const TACTO = (() => {
  if (navigator.vibrate) return 'android';
  if (!('switch' in HTMLInputElement.prototype)) return '';
  const v = /Version\/(\d+)\.(\d+)/.exec(navigator.userAgent); return v && +v[1] + v[2] / 100 < 26.05 ? 'codigo' : 'toque';
})();
let listoTic = false, porCodigo = false, ultTic = 0;
function vibra(ms, final = false) {
  if (!S.tacto || !TACTO) return; const t = performance.now(); if (!final && t - ultTic < 45) return; ultTic = t;
  if (TACTO === 'android') { try { navigator.vibrate(ms); } catch {} }
  else if (TACTO === 'codigo') { const l = document.getElementById('tic-codigo'); porCodigo = true; try { l.click(); } finally { porCodigo = false; } }
  else { listoTic = true; Roza.pide(final); } // el toquecito sale al levantar el dedo, o al deslizar (tacto.js)
}
// Vibración que acompaña al dedo mientras se desliza
let ultRoce = 0; const vibraRoce = (cada = 90) => { const t = performance.now(); if (t - ultRoce > cada) { ultRoce = t; if (TACTO !== 'toque' || Roza.activo) vibra(4); } };
addEventListener('pointerdown', () => { listoTic = false; Roza.antes = false; }, true);
document.addEventListener('click', e => { const l = e.target.closest && e.target.closest('label[for=tic]'); if (!l || porCodigo) return; if (l.dataset.boton) listoTic = S.tacto; if (!listoTic || TACTO !== 'toque') e.preventDefault(); listoTic = false; });
const Tic = () => TACTO === 'toque' && html`<label htmlFor="tic" data-boton="1" className="tic" aria-hidden="true"></label>`;

// Lienzo a pantalla completa. `make(env)` devuelve {size, frame, down, move, up, set}.
function Stage({ make, opts, api, label }) {
  const ref = useRef(), dedo = useRef(), game = useRef();
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext('2d'), env = { ctx, w: 0, h: 0 };
    const g = game.current = make(env); if (api) api.current = g;
    g.set && g.set(opts || {});
    const mide = () => {
      const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1);
      if (!w || !h || (w === env.w && h === env.h)) return;
      cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      env.w = w; env.h = h; g.size && g.size(w, h);
    };
    const ro = new ResizeObserver(mide); ro.observe(cv); mide();
    let raf, last = performance.now(), t = 0;
    const loop = now => {
      const dt = Math.min(.04, (now - last) / 1000) ; last = now; t += dt * (S.calma ? .4 : 1);
      if (env.w) g.frame(dt, t); raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    Roza.pon(dedo.current);
    const tq = dedo.current, P = new Map(), pos = e => { const r = cv.getBoundingClientRect(); return { id: e.pointerId, x: e.clientX - r.left, y: e.clientY - r.top }; };
    const down = e => { e.preventDefault(); try { tq.setPointerCapture(e.pointerId); } catch {} const p = pos(e); P.set(p.id, p); g.down && g.down(p); };
    const move = e => { const a = P.get(e.pointerId); if (!a) return; const p = pos(e); P.set(p.id, p); g.move && g.move(p, a); };
    const up = e => { if (!P.has(e.pointerId)) return; const p = pos(e); p.cancelled=e.type==='pointercancel'||e.type==='lostpointercapture'; P.delete(p.id); g.up && g.up(p); };
    // Teclado: Enter o espacio toca el centro.
    const key = e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); const p = { id: -1, x: env.w / 2, y: env.h / 2 }; g.down && g.down(p); setTimeout(() => g.up && g.up(p), 250); };
    tq.addEventListener('pointerdown', down); tq.addEventListener('pointermove', move);
    tq.addEventListener('pointerup', up); tq.addEventListener('pointercancel', up); tq.addEventListener('lostpointercapture', up); cv.addEventListener('keydown', key);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); for(const p of P.values())g.up&&g.up({...p,cancelled:true}); P.clear(); tq.removeEventListener('pointerdown',down); tq.removeEventListener('pointermove',move); tq.removeEventListener('pointerup',up); tq.removeEventListener('pointercancel',up); tq.removeEventListener('lostpointercapture',up); cv.removeEventListener('keydown',key); Roza.quita(tq); g.fin && g.fin(); };
  }, []);
  useEffect(() => { game.current && game.current.set && game.current.set(opts || {}); }, [JSON.stringify(opts)]);
  return html`<canvas ref=${ref} tabIndex="0" role="img" aria-label=${label}></canvas><label ref=${dedo} htmlFor="tic" className="toque" aria-hidden="true"></label>`;
}

const Op = ({ on, children, ...p }) => html`<button className="op" aria-pressed=${on === undefined ? undefined : !!on} ...${p}>${children}<${Tic}/></button>`;
const Fila = ({ de, val, pon }) => html`<div className="fila">${de.map(([k, n]) => html`<${Op} key=${k} on=${val === k} onClick=${() => pon(k)}>${n}<//>`)}</div>`;
// Una pista que desaparece con el primer toque.
function Pista({ children }) {
  const [v, setV] = useState(true);
  useEffect(() => { const f = e => { if (e.target.closest && e.target.closest('.zona')) setTimeout(() => setV(false), 600); }; addEventListener('pointerdown', f); return () => removeEventListener('pointerdown', f); }, []);
  return v && html`<p className="pista"><span>${children}</span></p>`;
}

// Chispitas reutilizables
function chispas() {
  const L = [];
  return {
    echa(x, y, c, n = 10, v = 90) { n = Math.ceil(n / (S.calma ? 4 : 2)); v *= .55; for (let i = 0; i < n; i++) { const a = rnd(TAU), s = rnd(.3, 1) * v; L.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, r: rnd(1.5, 4), c }); } if (L.length > 300) L.splice(0, L.length - 300); },
    pinta(ctx, dt) { for (let i = L.length; i--;) { const p = L[i]; p.l -= dt * 1.1; if (p.l <= 0) { L.splice(i, 1); continue; } p.vx *= .97; p.vy *= .97; p.x += p.vx * dt; p.y += p.vy * dt; ctx.globalAlpha = p.l; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * p.l + .5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; },
  };
}

// Cielo a pinceladas: trazos cortos que siguen remolinos. Devuelve paso(n) para pintarlo poco a poco.
function cielo(ctx, w, h, { luces = [], remolinos = [], colina } = {}) {
  const u = clamp(w / 420, .9, 2), AZ = ['#1d3c9c', '#2a55b9', '#3f74cf', '#173089', '#5d93dd', '#2447a6'], VE = ['#17406b', '#1f5a74', '#2b7473', '#123458', '#3c8a72'], AM = ['#fff2b0', '#ffd66b', '#f9bd4a', '#ffe48f'];
  const polos = [...luces.map(l => ({ ...l, R: l.r * 2.1, g: 1 })), ...remolinos.map(l => ({ ...l, R: l.r * 1.3 }))];
  ctx.fillStyle = '#2447a6'; ctx.fillRect(0, 0, w, h); ctx.lineCap = 'round';
  const flujo = (x, y) => {
    let vx = 1, vy = Math.sin(x * .012 / u + y * .02) * .45;
    for (const p of polos) { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy) || 1, k = 5 * Math.exp(-((d / p.R) ** 2)); vx += -dy / d * k * p.g - dx / d * k * .12; vy += dx / d * k * p.g - dy / d * k * .12; }
    return Math.atan2(vy, vx);
  };
  const total = Math.round(w * h / (26 * u)); let i = 0;
  return n => {
    for (let c = 0; c < n && i < total; c++, i++) {
      let x = rnd(-10, w + 10), y = rnd(-10, h + 10), col, tierra = colina && y > colina(x);
      if (tierra) col = VE[Math.floor(clamp((Math.sin(x * .02 + y * .06) + 1) * 2 + rnd(1.2), 0, 4.9))];
      else {
        const b = Math.sin(y * .045 / u + Math.sin(x * .013 / u) * 2.2) * 1.6 + 2; col = AZ[Math.floor(clamp(b + rnd(-.9, 2.2), 0, 5.9))];
        for (const r of remolinos) { const d = Math.hypot(x - r.x, y - r.y); if (d < r.r && Math.sin(d / r.r * 13) > .25) col = pick(['#8fb9ea', '#c3daf2', '#6ea2e2']); }
        for (const l of luces) { const d = Math.hypot(x - l.x, y - l.y) / l.r; if (d < .42) col = pick(['#fff6cf', '#ffe48f']); else if (d < 1 && Math.random() > d * .55) col = pick(AM); else if (d < 1.35 && Math.random() > .6) col = '#a9cbe6'; }
      }
      ctx.strokeStyle = col; ctx.lineWidth = rnd(2, 4.4) * u; ctx.beginPath(); ctx.moveTo(x, y);
      const paso = rnd(3.5, 6) * u; for (let s = 0; s < 3; s++) { const a = tierra ? Math.sin(x * .02) * .35 : flujo(x, y); x += Math.cos(a) * paso; y += Math.sin(a) * paso; ctx.lineTo(x, y); }
      ctx.stroke();
    }
    return i >= total;
  };
}
function gerbera(ctx, x, y, r, tonos = ['#c22f68', '#ef5e94', '#ff8db4', '#ffb7ce']) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, .94);
  [[20, 1, 0], [18, .8, 1], [14, .56, 2]].forEach(([n, k, t]) => {
    for (let i = 0; i < n; i++) {
      ctx.save(); ctx.rotate(i / n * TAU + t * .17 + rnd(-.04, .04)); const L = r * k * rnd(.93, 1.03), a = r * .125;
      ctx.fillStyle = tonos[(t + i % 2) % 4]; ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(L * .4, -a * 1.5, L * .95, -a * 1.4, L, 0); ctx.bezierCurveTo(L * .95, a * 1.4, L * .4, a * 1.5, 0, 0); ctx.fill();
      ctx.strokeStyle = tonos[Math.min(3, t + 1 + i % 2)]; ctx.lineWidth = r * .022; ctx.beginPath(); ctx.moveTo(L * .4, -a * .3); ctx.lineTo(L * .88, -a * .25); ctx.moveTo(L * .45, a * .4); ctx.lineTo(L * .82, a * .35); ctx.stroke(); ctx.restore();
    }
  });
  ctx.fillStyle = '#5a1c3c'; ctx.beginPath(); ctx.arc(0, 0, r * .25, 0, TAU); ctx.fill();
  for (let i = 0; i < 46; i++) { const a = i * 2.4, d = Math.sqrt(i / 46) * r * .23; ctx.fillStyle = i < 18 ? '#ffd66b' : i % 2 ? '#e58a3c' : '#ffb7ce'; ctx.beginPath(); ctx.arc(Math.cos(a) * d, Math.sin(a) * d, r * .024, 0, TAU); ctx.fill(); }
  ctx.restore();
}
