// Coquito, el yorkie de Fer. Su pelito son cientos de mechones que caen, se enredan y se desenredan con el cepillo.
// Todo el rinconcito se desbloquea el 24 de diciembre a las 00:00 de CDMX (UTC-6, sin horario de verano).
const COQ_DESBLOQUEO = Date.UTC(2026, 11, 24, 6);
const coquitoAbierto = () => Date.now() >= COQ_DESBLOQUEO || !!window.TODO_ABIERTO; // ver candado.js

const COQ_LIGAS = [['Sin liga', null], ['Liga rosa', '#e8a0b0'], ['Liga azul', '#8fb0d6'], ['Liga verde', '#9dbd95'], ['Liga lila', '#b9a6d9']];
const COQ_PISTA = {
  mimo: 'Acarícialo despacito', peinar: 'Pasa el cepillo sobre los nuditos', banar: 'Tállalo suavecito',
  hueso: 'Llévale su huesito', duerme: 'Shhh… está soñando',
};

function hazCoquito(env) {
  const { ctx } = env, T = '#3a2620', HS = 1.2, HY = -34; // la cabeza se dibuja más grande que el cuerpo
  let o = { modo: 'mimo', liga: 1 }, s = 1, cx = 0, cy = 0, dedo = null, lado = 0, vel = 0, feliz = 0, parp = 3, gira = 0, giraA = 0, baja = 0, sacude = 0, agua = 0, noche = 0, u = 1, brillo = 9, desp = 0;
  let espuma = [], gotas = [], cor = [], hueso = { x: 104, y: 146, g: -.4 }, rol = 0, muerde = 0, tomado = false, ligaC = COQ_LIGAS[1][1];
  let avisa = () => {}; const R = {}; const roce = n => R[n] || (R[n] = ASMR.roce(n));

  /* ── Pelo ── nace en mechas de varios cabellos que comparten dirección y tono, y caen por su peso */
  const RAMPA = [[138, 98, 66], [176, 130, 88], [205, 160, 112], [226, 187, 139], [240, 211, 168], [250, 233, 204]], GRIS = [[128, 116, 106], [152, 138, 124], [176, 160, 143]];
  const tono = (t, r = RAMPA) => { t = clamp(t, 0, .999) * (r.length - 1); const i = t | 0, k = t - i; return 'rgb(' + r[i].map((v, j) => Math.round(v + (r[Math.min(i + 1, r.length - 1)][j] - v) * k)).join() + ')'; };
  const cabello = (x, y, a, l, w, t, g, r) => ({ x, y, a, l, w, c: tono(t, r), c2: tono(t + .2, r), g, ox: 0, oy: 0, vx: 0, vy: 0, f: rnd(TAU), n: null, k: 0 });
  function mecha(L, x, y, a, l, w, t, g, n = 6, r) { const ab = w * n * .32; for (let i = 0; i < n; i++) { const q = (i / (n - 1) - .5) * 2; L.push(cabello(x + Math.cos(a + 1.57) * q * ab, y + Math.sin(a + 1.57) * q * ab, a + q * .07, l * rnd(.9, 1.04), w * rnd(.85, 1.15), t + rnd(-.045, .045) - Math.abs(q) * .05, g, r)); } }
  const cuerpo = [], cola = [], cara = [], barba = [], suelto = [], tirante = [], chorro = [], hocico = [], orejas = [[], []], patas = [[], []];
  for (let y = 104; y >= -30; y -= 8.5) {
    const t = (y + 30) / 134, W = 36 + 50 * Math.pow(t, .8), n = Math.round(W / 6.2);
    for (let i = 0; i < n; i++) { const q = clamp((i + rnd(-.3, .3)) / (n - 1) * 2 - 1, -1, 1), lq = Math.abs(q), gris = lq > .74 && rnd() < .6; mecha(cuerpo, q * W, y + q * q * 7 + rnd(-3, 3), Math.PI / 2 - q * .75, (1 - Math.max(0, t - .6) * 1.45) * rnd(48, 64), 4, gris ? .5 : .86 - lq * .42 - t * .1 + rnd(-.07, .07), .55, 5, gris ? GRIS : RAMPA); }
  }
  for (let i = 0; i < 9; i++) mecha(cola, 78 + rnd(-5, 5), 66 + rnd(-9, 9), -.95 + rnd(-.35, .35), rnd(40, 58), 3.4, .5 + rnd(-.12, .15), .32);
  [-1, 1].forEach((q, j) => {
    for (let i = 0; i < 17; i++) { const t = i / 16; mecha(orejas[j], q * (43 + t * 19) + rnd(-1, 1) * (1 - t) * 15, -114 - t * 40, q > 0 ? .35 - t * .5 : Math.PI - .35 + t * .5, rnd(20, 30) * (1.05 - t * .35), 2.6, .5 + rnd(-.1, .14), .55, 5); }
    for (let i = 0; i < 9; i++) mecha(patas[j], q * 31 + rnd(-17, 17), 108 + rnd(-7, 5), Math.PI / 2 + rnd(-.25, .25), rnd(12, 17), 3, .72 + rnd(-.08, .1), .2, 5);
  });
  // Cara: raya en medio y cortina de pelo que cae a los lados
  const LC = []; for (let k = 0; k < 230; k++) { const an = k * 2.39996, r = Math.sqrt((k + .5) / 230), x = Math.cos(an) * r * 62, y = -80 + Math.sin(an) * r * 52, q = Math.sign(x) || 1, lx = Math.abs(x); if (Math.hypot(lx - 32, y + 82) < 13 || (lx < 24 && y > -72)) continue; LC.push({ x, y, q, lx, r: Math.hypot(x * .95, y + 72) }); }
  LC.sort((a, b) => b.r - a.r).forEach(({ x, y, q, lx, r }) => { const v = clamp((y + 130) / 88, 0, 1), a0 = lx < 15 && y < -88 ? -1.35 : -.55 + v * 1.75, l = lx < 15 ? 17 : 15 + Math.pow(r / 62, 2) * rnd(48, 60); mecha(cara, x, y, q > 0 ? a0 : Math.PI - a0, l, 3.2, .93 - Math.pow(lx / 62, 1.4) * .34 + (y < -112 ? -.06 : 0) + rnd(-.05, .05), lx < 15 ? .05 : .62, 5); });
  const frente = []; for (let k = 0; k < 60; k++) { const x = rnd(-1, 1) * 50, q = Math.sign(x), y = rnd(-116, -72), lx = Math.abs(x); if (lx < 12 && y > -78) continue; mecha(frente, x, y, lx < 14 ? -Math.PI / 2 + q * rnd(.1, .5) : q > 0 ? -.6 + lx * .012 : Math.PI + .6 - lx * .012, rnd(13, 20), 2.3, .95 - lx / 50 * .1 + rnd(-.05, .04), .25, 4); }
  // Copete: suelto sobre la frente, o recogido hacia arriba con la liga
  const BY = -139; for (let i = 0; i < 17; i++) { const q = (i / 16 - .5) * 2; mecha(suelto, q * 21, -124 + q * q * 6, -Math.PI / 2 + q * 1.25, rnd(30, 42), 2.7, .92 + rnd(-.08, .06) - Math.abs(q) * .1, .5); }
  for (let i = 0; i < 24; i++) { const q = (i / 23 - .5) * 2, x = q * 40, y = -112 + q * q * 17, dx = -x, dy = BY - y; mecha(tirante, x, y, Math.atan2(dy, dx), Math.hypot(dx, dy) * .96, 3, .9 - Math.abs(q) * .2 + rnd(-.05, .05), 0, 5); }
  for (let i = 0; i < 19; i++) { const q = ((i * 7 % 19) / 18 - .5) * 2; mecha(chorro, q * 3, BY - 1, -Math.PI / 2 + q * .85, rnd(48, 64), 2.8, .93 - Math.abs(q) * .2 + rnd(-.06, .06), .3 + Math.abs(q) * .24, 5); }
  for (const q of [-1, 1]) for (let i = 0; i < 17; i++) { const t = i / 16; mecha(hocico, q * (5 + (1 - t) * 15), -64 + t * 13, q > 0 ? .95 - (t * .1) : Math.PI - .95 + t * .1, rnd(15, 24), 2.5, .97 - (1 - t) * .14 + rnd(-.04, .04), .4, 5); }
  for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { const q = (i / 8 - .5) * 2; mecha(barba, q * (42 - k * 6), -38 - k * 7 + rnd(-3, 3), Math.PI / 2 - q * .5, rnd(34, 46) - Math.abs(q) * 6, 3, .9 - Math.abs(q) * .16 + rnd(-.06, .05), .5, 6); }
  const LCAB = [cara, barba, frente, suelto, tirante, chorro, hocico, ...orejas], LCUE = [cuerpo, cola, ...patas], TODOS = [...LCAB, ...LCUE];

  /* ── Nuditos ── cada uno jala los cabellos de alrededor y los hace bolita; e va de 1 (enredado) a 0 (suelto) */
  const nudos = [[1, -57, -56], [1, 60, -48], [1, 50, -104], [0, -44, 30], [0, 28, 50], [0, -10, 82], [0, 60, 88], [0, -70, 84]].map(([cab, x, y], i) => {
    const n = { cab, x, y, e: 0, a: i < 5 ? 1 : 0, r: rnd(10, 13), rizos: [] }; n.e = n.a;
    for (let k = 0; k < 15; k++) n.rizos.push({ a: rnd(TAU), r: rnd(.3, 1), d: rnd(TAU), l: rnd(2.6, 4.6), c: tono(rnd(.2, .62)), w: rnd(1.4, 2.3), q: rnd(.55, 1) });
    for (const L of cab ? [cara, orejas[0], orejas[1]] : [cuerpo]) for (const p of L) { const gx = p.x + Math.cos(p.a) * p.l * .5, gy = p.y + Math.sin(p.a) * p.l * .5 + p.l * p.g * .3, d = Math.hypot(gx - x, gy - y); if (d < 30) { const k2 = 1 - d / 34; if (k2 > p.k) { p.n = n; p.k = k2; } } }
    return n;
  });
  function pinta(L, t, largo = 1) {
    if (largo < .03) return; const vi = S.calma ? .3 : 1;
    for (const p of L) {
      const a = p.a + Math.sin(t * .8 + p.f * .3 + p.x * .03) * .022 * vi, l = p.l * largo, dx = Math.cos(a), dy = Math.sin(a); let mx = p.x + dx * l * .56 + p.ox * .4, my = p.y + dy * l * .56 + p.oy * .4, tx = p.x + dx * l * (1 - p.g * .55) + p.ox, ty = p.y + dy * l * (1 - p.g * .55) + l * p.g * .82 + p.oy;
      if (p.n && p.n.e > .01) { const n = p.n, k = Math.min(1, p.k * 1.7) * n.e; tx += (n.x + Math.cos(p.f) * 9 - tx) * k; ty += (n.y + Math.sin(p.f) * 9 - ty) * k; mx += (n.x + Math.cos(p.f + 2) * 19 - mx) * k * .6; my += (n.y + Math.sin(p.f + 2) * 19 - my) * k * .6; }
      const nx = -dy * p.w * .5, ny = dx * p.w * .5; ctx.fillStyle = brillo < 3 && Math.abs(p.y + 150 - brillo * 140) < 26 ? p.c2 : p.c; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.quadraticCurveTo(mx + nx * 2.3, my + ny * 2.3, tx, ty); ctx.quadraticCurveTo(mx - nx * 2.3, my - ny * 2.3, p.x, p.y); ctx.fill();
    }
  }
  function pintaNudos(cab) {
    ctx.lineCap = 'round'; for (const n of nudos) if (!!n.cab === cab && n.e > .02) {
      const e = n.e, r = n.r * (1.45 - e * .45); ctx.globalAlpha = Math.min(1, e * 1.5) * .5; ctx.fillStyle = '#a87c54'; ctx.beginPath(); ctx.arc(n.x, n.y, r * .8, 0, TAU); ctx.fill();
      ctx.globalAlpha = Math.min(1, e * 1.8); for (const z of n.rizos) { const d = z.r * r * (1.5 - e * .55), x = n.x + Math.cos(z.a) * d * .6, y = n.y + Math.sin(z.a) * d * .6; ctx.strokeStyle = z.c; ctx.lineWidth = z.w; ctx.beginPath(); ctx.ellipse(x, y, r * .55 * z.q, r * .4 * z.q, z.d, 0, z.l * (.45 + e * .55)); ctx.stroke(); } ctx.globalAlpha = 1;
    }
  }
  const mueve = dt => { for (const L of TODOS) for (const p of L) { p.vx += (-p.ox * 20 - p.vx * 6.5) * dt; p.vy += (-p.oy * 20 - p.vy * 6.5) * dt; p.ox += p.vx * dt; p.oy += p.vy * dt; } };
  const aCab = q => ({ x: q.x / HS, y: (q.y - baja - HY) / HS + HY });
  function arrastra(q, dx, dy, r) { const h = aCab(q); for (const [G, c] of [[LCAB, h], [LCUE, q]]) for (const L of G) for (const p of L) { const d = Math.hypot(p.x + Math.cos(p.a) * p.l * .5 - c.x, p.y + Math.sin(p.a) * p.l * .4 + p.l * p.g * .4 - c.y); if (d < r) { const f = 1 - d / r; p.ox = clamp(p.ox + dx * f * f * .55, -20, 20); p.oy = clamp(p.oy + dy * f * f * .55, -15, 15); } } }
  const enreda = (m = 4) => { nudos.map(n => [rnd(), n]).sort((a, b) => a[0] - b[0]).slice(0, m).forEach(([, n]) => { n.a = 1; }); };
  const local = p => ({ x: (p.x - cx) / s, y: (p.y - cy) / s }), toca = q => Math.hypot(q.x / 1.05, (q.y + 10) / 1.35) < 122;
  const corazon = (x, y) => { cor.push({ x, y, l: 1 }); if (cor.length > 3) cor.shift(); };

  function ojo(q) {
    const x = 32 * q, y = -81, dor = o.modo === 'duerme'; ctx.lineCap = 'round'; ctx.strokeStyle = T;
    if (dor || feliz > 0 || parp < .15 || muerde > 0) { ctx.lineWidth = 3.8; ctx.beginPath(); if (feliz > 0 && !dor) ctx.arc(x, y + 6, 11, Math.PI * 1.15, Math.PI * 1.85); else ctx.arc(x, y - 5, 11, Math.PI * .16, Math.PI * .84); ctx.stroke(); return; }
    const mx = clamp(giraA * 20, -2.2, 2.2); ctx.fillStyle = '#2b1913'; ctx.beginPath(); ctx.ellipse(x, y, 14.5, 15.5, 0, 0, TAU); ctx.fill();
    const g = ctx.createRadialGradient(x + mx, y + 8, 1, x + mx, y + 1, 14); g.addColorStop(0, '#a86d46'); g.addColorStop(.6, '#5d3423'); g.addColorStop(1, '#2f1a13'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + mx, y + .5, 12.4, 0, TAU); ctx.fill();
    ctx.fillStyle = '#180d0a'; ctx.beginPath(); ctx.arc(x + mx, y - .5, 7, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + mx - 4.4, y - 5.6, 4.6, 0, TAU); ctx.fill(); ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(x + mx + 4.8, y + 5, 2.3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  }
  const dibHueso = () => { ctx.fillStyle = '#d8c7a6'; ctx.beginPath(); for (const [x, y] of [[-24, -7], [-24, 8], [24, -7], [24, 8]]) { ctx.moveTo(x + 10, y); ctx.arc(x, y, 10, 0, TAU); } ctx.rect(-22, -7.5, 44, 16); ctx.fill(); ctx.fillStyle = '#f7edd8'; ctx.beginPath(); for (const [x, y] of [[-24, -8], [-24, 6], [24, -8], [24, 6]]) { ctx.moveTo(x + 8.4, y); ctx.arc(x, y, 8.4, 0, TAU); } ctx.rect(-22, -7, 44, 12.5); ctx.fill(); };
  function perro(t) {
    const dor = o.modo === 'duerme', resp = 1 + Math.sin(t * (dor ? 1.36 : 1.7)) * .011; ctx.save(); ctx.rotate(sacude > 0 ? Math.sin(sacude * 17) * .035 * Math.min(1, sacude) : 0); ctx.translate(0, 120); ctx.scale(1, resp); ctx.translate(0, -120);
    ctx.save(); ctx.translate(74, 68); ctx.rotate(dor ? 0 : Math.sin(t * (feliz > 0 ? 5 : 2)) * (feliz > 0 ? .16 : .07)); ctx.translate(-74, -68); pinta(cola, t); ctx.restore();
    ctx.fillStyle = '#ad7f55'; ctx.beginPath(); ctx.moveTo(-34, -36); ctx.bezierCurveTo(-58, 10, -86, 66, -82, 116); ctx.quadraticCurveTo(0, 128, 82, 116); ctx.bezierCurveTo(86, 66, 58, 10, 34, -36); ctx.fill(); pinta(cuerpo, t); pintaNudos(false);
    for (const j of [0, 1]) { const x = j ? 31 : -31; ctx.fillStyle = '#e2bd8d'; ctx.beginPath(); ctx.ellipse(x, 116, 21, 12, 0, 0, TAU); ctx.fill(); pinta(patas[j], t); ctx.strokeStyle = '#a5794f'; ctx.lineWidth = 2; ctx.lineCap = 'round'; for (const k of [-6, 6]) { ctx.beginPath(); ctx.moveTo(x + k, 118); ctx.lineTo(x + k, 124); ctx.stroke(); } }
    if (muerde > 0 || (rol && !tomado)) { ctx.save(); ctx.translate(hueso.x, hueso.y); ctx.rotate(hueso.g); ctx.scale(.9, .9); dibHueso(); ctx.restore(); }
    ctx.save(); ctx.translate(0, HY + baja); ctx.rotate(giraA + (dor ? .05 : 0)); ctx.scale(HS, HS); ctx.translate(0, -HY);
    [-1, 1].forEach((q, j) => { ctx.save(); ctx.translate(q * 42, -108); ctx.rotate(Math.sin(t * .7 + j) * .02 + (dor ? q * .28 : feliz > 0 ? q * .1 : 0)); ctx.translate(-q * 42, 108); ctx.fillStyle = '#cba070'; ctx.beginPath(); ctx.moveTo(q * 22, -108); ctx.bezierCurveTo(q * 34, -146, q * 52, -164, q * 62, -161); ctx.bezierCurveTo(q * 73, -156, q * 74, -118, q * 62, -90); ctx.fill(); ctx.fillStyle = '#eec4b4'; ctx.beginPath(); ctx.moveTo(q * 34, -108); ctx.bezierCurveTo(q * 42, -136, q * 53, -148, q * 59, -146); ctx.bezierCurveTo(q * 65, -140, q * 64, -116, q * 56, -98); ctx.fill(); pinta(orejas[j], t); ctx.restore(); });
    ctx.fillStyle = '#d9b080'; ctx.beginPath(); ctx.ellipse(0, -78, 63, 53, 0, 0, TAU); ctx.fill(); pinta(cara, t); ctx.fillStyle = '#f0d3a6'; ctx.beginPath(); ctx.ellipse(0, -84, 27, 27, 0, 0, TAU); ctx.fill(); for (const q of [-1, 1]) { ctx.beginPath(); ctx.ellipse(q * 32, -81, 19, 19, 0, 0, TAU); ctx.fill(); } pinta(frente, t); pinta(suelto, t, 1 - u);
    if (u > .03) { pinta(tirante, t, u); pinta(chorro, t, u); if (ligaC && u > .4) { ctx.fillStyle = ligaC; ctx.beginPath(); ctx.ellipse(0, BY + 1, 8.5, 5, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#ffffff70'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, BY, 6.4, 2.6, 0, 3.4, 5.6); ctx.stroke(); ctx.strokeStyle = '#00000022'; ctx.beginPath(); ctx.ellipse(0, BY + 2.4, 7.4, 2.8, 0, .3, 2.8); ctx.stroke(); } }
    pinta(barba, t); pintaNudos(true); ctx.fillStyle = '#f3d6ad'; ctx.beginPath(); ctx.ellipse(0, -58, 23, 15, 0, 0, TAU); ctx.fill();
    // Lengüita de fuera
    if (!dor && muerde <= 0) { ctx.fillStyle = '#e79aa5'; ctx.beginPath(); ctx.moveTo(-6, -49); ctx.bezierCurveTo(-8, -34, 8, -34, 6, -49); ctx.fill(); ctx.strokeStyle = '#d17f8d'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, -42); ctx.stroke(); }
    pinta(hocico, t); if (!dor && muerde <= 0) { ctx.fillStyle = '#e79aa5'; ctx.beginPath(); ctx.moveTo(-5.5, -50); ctx.bezierCurveTo(-7, -36, 7, -36, 5.5, -50); ctx.fill(); ctx.strokeStyle = '#d17f8d'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -49); ctx.lineTo(0, -43); ctx.stroke(); }
    ctx.fillStyle = '#eba9a0'; ctx.globalAlpha = .34; for (const q of [-1, 1]) { ctx.beginPath(); ctx.ellipse(q * 45, -62, 10, 6.5, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; ojo(-1); ojo(1);
    ctx.fillStyle = '#2a1b1a'; ctx.beginPath(); ctx.moveTo(-10.5, -69); ctx.bezierCurveTo(-11, -77, 11, -77, 10.5, -69); ctx.bezierCurveTo(10, -62, 4, -58.500, 0, -58.500); ctx.bezierCurveTo(-4, -58.500, -10, -62, -10.5, -69); ctx.fill(); ctx.fillStyle = '#8b7a78'; ctx.beginPath(); ctx.ellipse(-3, -72, 4, 1.7, -.1, 0, TAU); ctx.fill();
    const mb = muerde > 0 ? Math.abs(Math.sin(muerde * 4)) * 2.5 : 0; ctx.strokeStyle = T; ctx.lineWidth = 2.3; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -58); ctx.lineTo(0, -54 + mb); ctx.moveTo(-11, -52); ctx.quadraticCurveTo(-5, -46 + mb, 0, -54 + mb); ctx.quadraticCurveTo(5, -46 + mb, 11, -52); ctx.stroke(); ctx.restore();
    for (const e of espuma) { ctx.fillStyle = '#e3ecf4'; ctx.beginPath(); ctx.arc(e.x + 1, e.y + 2, e.r, 0, TAU); ctx.fill(); ctx.fillStyle = '#fbfdff'; ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, TAU); ctx.fill(); e.r += (e.R - e.r) * .05; } ctx.restore();
  }
  const G = {
    size(w, h) { s = Math.min(w / 292, h / 400, 1.9); cx = w / 2; cy = h / 2 + 34 * s; },
    set(n) { const antes = o.modo; o = { ...o, ...n }; const l = COQ_LIGAS[o.liga][1]; if (l) ligaC = l; if (antes !== o.modo) { if (antes === 'banar' && espuma.length) this.enjuaga(); if (o.modo === 'hueso') { rol = 1; tomado = false; muerde = 0; hueso = { x: 96, y: 150, g: -.35 }; } else { rol = 0; muerde = 0; } feliz = 0; gira = 0; avisa(COQ_PISTA[o.modo]); } },
    oye(f) { avisa = f; }, fin() { Object.values(R).forEach(r => r.fin()); },
    enjuaga() { if (agua <= 0) { agua = 4; avisa('Agüita tibia'); } },
    enreda() { enreda(5); desp = 0; avisa('Se le enredó otra vez'); ASMR.toca('colita', { vol: .2 }); },
    down(p) { const q = local(p); dedo = p; lado = p.x / env.w * 2 - 1; if (o.modo === 'hueso') { if (Math.hypot(q.x - hueso.x, q.y - hueso.y) < 60) { tomado = true; muerde = 0; } return; } if (toca(q)) { vibra(5); if (o.modo === 'mimo') { feliz = 1.8; ASMR.mimito(lado); } if (o.modo === 'banar') espumea(q); } },
    move(p, a) {
      dedo = p; lado = p.x / env.w * 2 - 1; const q = local(p), dx = (p.x - a.x) / s, dy = (p.y - a.y) / s, d = Math.hypot(dx, dy); if (o.modo === 'hueso') { if (tomado) { hueso.x = q.x; hueso.y = q.y; } return; } if (!toca(q)) return;
      vel = Math.max(vel, clamp(d / 18, 0, .85)); arrastra(q, dx, dy, 44); vibraRoce(o.modo === 'peinar' ? 90 : 170); if (o.modo === 'duerme') return; gira = clamp(q.x * .0009, -.07, .07); desp += d;
      if (o.modo === 'mimo') { feliz = 1.8; ASMR.mimito(lado); if (desp > 260) { desp = 0; corazon(q.x, q.y - 14); avisa(pick(['Le encanta', 'Cerró sus ojitos', 'Está contigo'])); vibra(4); } }
      if (o.modo === 'peinar') { const h = aCab(q); for (const n of nudos) { const c = n.cab ? h : q; if (n.a && Math.hypot(n.x - c.x, n.y - c.y) < 30) { n.a = Math.max(0, n.a - d * .0052); if (n.a < .12) { n.a = 0; feliz = 1.6; vibra(5); const quedan = nudos.filter(m => m.a > 0).length; avisa(quedan ? 'Un nudito menos' : 'Quedó suavecito'); ASMR.gota(lado, 1.15, .13); if (quedan) ASMR.mimito(lado); else ASMR.mimito(lado, true); if (!quedan) { brillo = 0; corazon(0, -120); } } } } }
      if (o.modo === 'banar' && desp > 14) { desp = 0; espumea(q); }
    },
    up(p) { dedo = null; gira = 0; if (tomado) { tomado = false; if (Math.hypot(hueso.x, hueso.y - 40) < 125) { muerde = 7; vibra([8, 60, 8]); avisa('Es su favorito'); } } },
    frame(dt, t) {
      const { w, h } = env, m = o.modo; vel *= Math.exp(-dt * 5); if (vel < .01) vel = 0; feliz -= dt; if ((parp -= dt) < 0) parp = rnd(3, 6); giraA += (gira - giraA) * Math.min(1, dt * 3); noche += ((m === 'duerme' ? 1 : 0) - noche) * Math.min(1, dt * 1.2); u += ((COQ_LIGAS[o.liga][1] ? 1 : 0) - u) * Math.min(1, dt * 3); if (brillo < 3) brillo += dt * .9; baja += ((muerde > 0 ? 21 : m === 'duerme' ? 13 : 0) - baja) * Math.min(1, dt * 3);
      for (const n of nudos) n.e += (n.a - n.e) * Math.min(1, dt * (n.a > n.e ? 1.1 : 6));
      const pr = m === 'peinar' ? 'cepillo' : m === 'banar' ? 'enjabona' : 'pelo'; for (const n of ['pelo', 'cepillo', 'enjabona']) if (n === pr || R[n]) roce(n).pon(n === pr ? vel : 0, lado); if (m === 'duerme' || R.duerme) roce('duerme').pon(m === 'duerme' ? 1 : 0); if (agua > 0 || R.regadera) roce('regadera').pon(agua > 1 ? 1 : 0);
      const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6e9e4'); g.addColorStop(1, '#efd9d6'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#e4c8c4'; ctx.beginPath(); ctx.ellipse(cx, cy + 118 * s + h * .42, w * 1.15, h * .46, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); for (const [y, rx, ry, c] of [[134, 138, 27, '#c9a3a6'], [128, 138, 26, '#dcb9ba'], [124, 118, 19, '#ecd0cd']]) { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, y, rx, ry, 0, 0, TAU); ctx.fill(); } ctx.fillStyle = '#a67f7f40'; ctx.beginPath(); ctx.ellipse(0, 124, 94, 12, 0, 0, TAU); ctx.fill();
      if (muerde > 0) { const an = muerde; muerde -= dt; hueso.x += (0 - hueso.x) * Math.min(1, dt * 4); hueso.y += (88 - hueso.y) * Math.min(1, dt * 4); hueso.g += (Math.sin(muerde * 4) * .05 - hueso.g) * Math.min(1, dt * 4); if (muerde < 6 && Math.floor(an / .78) !== Math.floor(muerde / .78)) ASMR.toca('mordisco', { vol: .17, vel: rnd(.8, 1), eco: .12 }); if (muerde <= 0) { feliz = 2.6; corazon(0, -110); hueso = { x: 0, y: 116, g: .04 }; avisa('Quedó feliz'); ASMR.mimito(0, true); } }
      mueve(dt); if (sacude > 0) { sacude -= dt; for (const L of TODOS) for (const p of L) p.vx += Math.sin(sacude * 17) * 5; }
      perro(t); if (tomado) { ctx.save(); ctx.translate(hueso.x, hueso.y); ctx.rotate(hueso.g); dibHueso(); ctx.restore(); }
      if (agua > 0) { agua -= dt; if (agua > .8 && rnd() < dt * 75) gotas.push({ x: rnd(-88, 88), y: -205, vx: 0, vy: 190, l: 2 }); espuma = espuma.filter(e => { e.y += dt * 26; return rnd() > dt * .8; }); if (agua <= 0) { espuma = []; sacude = 1.3; enreda(4); feliz = 2.2; avisa('Limpito. Se le enredó el pelito'); } }
      ctx.strokeStyle = '#a9c6dc'; ctx.lineWidth = 2; ctx.lineCap = 'round'; gotas = gotas.filter(q => { q.l -= dt; q.y += q.vy * dt; q.vy += 120 * dt; if (q.l <= 0 || q.y > 122) return false; ctx.globalAlpha = .65; ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(q.x, q.y - 9); ctx.stroke(); return true; }); ctx.globalAlpha = 1;
      cor = cor.filter(c => { c.l -= dt * .38; if (c.l <= 0) return false; ctx.globalAlpha = Math.sin(c.l * Math.PI) * .75; ctx.fillStyle = '#d98a9b'; ctx.save(); ctx.translate(c.x + Math.sin(c.l * 5) * 4, c.y - (1 - c.l) * 58); ctx.scale(.85, .85); ctx.beginPath(); ctx.moveTo(0, 11); ctx.bezierCurveTo(-4, 11, -17, 2, -17, -7); ctx.bezierCurveTo(-17, -19, -4, -19, 0, -10); ctx.bezierCurveTo(4, -19, 17, -19, 17, -7); ctx.bezierCurveTo(17, 2, 4, 11, 0, 11); ctx.fill(); ctx.restore(); ctx.globalAlpha = 1; return true; });
      if (m === 'peinar' && dedo) { ctx.save(); ctx.translate((dedo.x - cx) / s, (dedo.y - cy) / s); ctx.rotate(-.35); ctx.strokeStyle = '#8b6f58'; ctx.lineWidth = 1.7; for (let i = -22; i <= 22; i += 5.5) { ctx.beginPath(); ctx.moveTo(i, -6); ctx.lineTo(i, 6); ctx.stroke(); } ctx.fillStyle = '#b98f68'; ctx.beginPath(); ctx.ellipse(0, -15, 29, 12, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect ? ctx.roundRect(20, -21, 60, 11, 5) : ctx.rect(20, -21, 60, 11); ctx.fill(); ctx.fillStyle = '#d3ad86'; ctx.beginPath(); ctx.ellipse(-3, -18, 21, 6, 0, 0, TAU); ctx.fill(); ctx.restore(); }
      ctx.restore();
      if (noche > .01) { ctx.fillStyle = `rgba(40,48,92,${noche * .5})`; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#f6e6bd'; ctx.globalAlpha = noche * .9; ctx.beginPath(); ctx.arc(w * .85, h * .1, 20, 0, TAU); ctx.fill(); for (let i = 0; i < 2; i++) { const k = (t * .16 + i / 2) % 1; ctx.globalAlpha = noche * Math.sin(k * Math.PI) * .8; ctx.font = `500 ${(14 + k * 12) * s}px Grandstander,sans-serif`; ctx.fillText('z', cx + (66 + k * 26) * s, cy - (128 + k * 46) * s); } ctx.globalAlpha = 1; }
    },
  };
  function espumea(q) { if (espuma.length > 90) espuma.shift(); espuma.push({ x: q.x + rnd(-15, 15), y: q.y + rnd(-12, 12), r: 1, R: rnd(6, 13) }); if (espuma.length === 40) avisa('Cuando quieras, enjuágalo'); }
  return G;
}

function Coquito() {
  const [modo, setM] = useState('mimo'), [liga, setL] = useState(() => clamp(guarda.lee('coquito-liga', 1) | 0, 0, COQ_LIGAS.length - 1)), [pista, setP] = useState(COQ_PISTA.mimo), api = useRef();
  useEffect(() => { api.current.oye(setP); ASMR.prepara('felpa', 'dientes', 'colita', 'mordisco', 'arrullo0', 'arrullo1', 'arrullo2', 'arrullo3', 'arrullo4'); }, []);
  useEffect(() => { guarda.pon('coquito-liga', liga); }, [liga]);
  const ir = m => { setM(m); setP(COQ_PISTA[m]); };
  return html`<div className="zona"><${Stage} make=${hazCoquito} opts=${{ modo, liga }} api=${api} label="Coquito, un yorkie de pelo largo y dorado"/><p className="pista" aria-live="polite"><span>${pista}</span></p></div>
  <div className="charola"><${Fila} de=${[['mimo', 'Caricias'], ['peinar', 'Peinar'], ['banar', 'Bañar'], ['hueso', 'Hueso']]} val=${modo} pon=${ir}/>
  <div className="fila">${modo === 'peinar' && html`<${Op} onClick=${() => api.current.enreda()}>Despeinar<//>`}${modo === 'banar' && html`<${Op} onClick=${() => api.current.enjuaga()}>Enjuagar<//>`}<${Op} onClick=${() => { setL((liga + 1) % COQ_LIGAS.length); ASMR.gota(0, 1.3, .1); }}>${COQ_LIGAS[liga][0]}<//><${Op} onClick=${() => ir(modo === 'duerme' ? 'mimo' : 'duerme')}>${modo === 'duerme' ? 'Despertar' : 'A dormir'}<//></div></div>`;
}
