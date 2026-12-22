// Squishy: un contorno de 96 puntos con resortes. El dedo hunde, empuja y estira; el material decide cómo regresa.
const FORMAS = {
  corazon: { n: 'Corazón', c: ['#ffb3cb', '#ff7ba8', '#d63f7a'], cara: 0, d: 'M0 84C-14 84 -98 30 -98 -28C-98 -66 -70 -84 -46 -84C-24 -84 -8 -74 0 -58C8 -74 24 -84 46 -84C70 -84 98 -66 98 -28C98 30 14 84 0 84Z' },
  gatito: { n: 'Gatito', c: ['#ffe9c4', '#ffc987', '#e0914a'], cara: 8, d: 'M-76 -50C-82 -80 -76 -99 -65 -99C-54 -99 -38 -86 -27 -75C-10 -80 10 -80 27 -75C38 -86 54 -99 65 -99C76 -99 82 -80 76 -50C92 -34 98 -8 96 14C92 62 50 80 0 80C-50 80 -92 62 -96 14C-98 -8 -92 -34 -76 -50Z' },
  osito: { n: 'Osito', c: ['#e9c6a2', '#c8935f', '#8d5a34'], cara: 8, d: 'M-44 -66C-50 -98 -100 -96 -98 -56C-97 -44 -90 -36 -82 -32C-104 20 -84 80 0 80C84 80 104 20 82 -32C90 -36 97 -44 98 -56C100 -96 50 -98 44 -66C20 -78 -20 -78 -44 -66Z' },
  nube: { n: 'Nubecita', c: ['#ffffff', '#cfe2fb', '#8fb3e6'], cara: 14, d: 'M-60 62C-108 62 -112 6 -74 -4C-78 -50 -28 -66 -8 -42C10 -80 70 -64 64 -16C108 -14 110 62 62 62C30 66 -30 66 -60 62Z' },
  gerbera: { n: 'Gerbera', c: ['#ffc3d7', '#ff6fa1', '#c22f68'], cara: 0 },
};
const MATERIAS = {
  espuma: { n: 'Esponjoso', k: 90, c: 15, sube: .55, est: .55 },
  gelatina: { n: 'Gelatina', k: 230, c: 5, sube: 7, est: .6 },
  mochi: { n: 'Mochi', k: 70, c: 9, sube: 2, est: 1 },
  brillos: { n: 'Con brillitos', k: 130, c: 8, sube: 1.6, est: .7 },
};
const NP = 96;
function contorno(f) {
  if (!f.d) return Array.from({ length: NP }, (_, i) => { const a = i / NP * TAU, r = 84 + 12 * Math.cos(a * 12); return [Math.cos(a) * r, Math.sin(a) * r]; });
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', f.d);
  const L = p.getTotalLength(); return Array.from({ length: NP }, (_, i) => { const q = p.getPointAtLength(L * i / NP); return [q.x, q.y]; });
}
function hazSquishy(env) {
  const { ctx } = env, R_ = {}; let mat = 'espuma', vel = 0, lado = 0, F, M, R, P, motas = [], dedos = [], s = 1, cx, cy, clave = '', feliz = 0, parp = 0;
  const caida = (dx, dy, r) => Math.exp(-(dx * dx + dy * dy) / (r * r));
  const dentro = (x, y) => { let c = false; for (let i = 0, j = NP - 1; i < NP; j = i++) { const a = P[i], b = P[j]; if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) c = !c; } return c; };
  // Mueve un punto interior junto con el cuerpo
  const mapa = (x, y) => {
    let W = 0, ox = 0, oy = 0;
    for (let i = 0; i < NP; i += 3) { const p = P[i], dx = p.x0 - x, dy = p.y0 - y, w = 1 / ((dx * dx + dy * dy + 300) ** 1.5); W += w; ox += (p.x - p.x0) * w; oy += (p.y - p.y0) * w; }
    ox /= W; oy /= W;
    for (const f of dedos) if (f.in) { const dx = x - f.x0, dy = y - f.y0, d = Math.hypot(dx, dy) || 1, g = caida(dx, dy, 60); ox += f.ox * g * .8 - dx / d * f.h * 9 * g * (d / 40); oy += f.oy * g * .8 - dy / d * f.h * 9 * g * (d / 40); }
    return [x + ox, y + oy];
  };
  const traza = (k = 1, ox = 0, oy = 0) => { ctx.beginPath(); for (let i = 0; i <= NP; i++) { const a = P[i % NP], b = P[(i + 1) % NP], mx = (a.x + b.x) / 2 * k + ox, my = (a.y + b.y) / 2 * k + oy; i ? ctx.quadraticCurveTo(a.x * k + ox, a.y * k + oy, mx, my) : ctx.moveTo(mx, my); } };
  function paso(dt) {
    const m = M;
    for (let i = dedos.length; i--;) {
      const f = dedos[i];
      f.h += ((f.on ? 1 : 0) - f.h) * Math.min(1, dt * (f.on ? 9 : m.sube));
      const tx = f.on ? (f.x - f.x0) * m.est : 0, ty = f.on ? (f.y - f.y0) * m.est : 0;
      f.vx += ((tx - f.ox) * m.k * (f.on ? 3 : 1) - f.vx * m.c * (f.on ? 2 : 1)) * dt; f.vy += ((ty - f.oy) * m.k * (f.on ? 3 : 1) - f.vy * m.c * (f.on ? 2 : 1)) * dt; f.ox += f.vx * dt; f.oy += f.vy * dt;
      if (!f.on && f.h < .01 && Math.hypot(f.ox, f.oy) < .4) dedos.splice(i, 1);
    }
    for (let i = 0; i < NP; i++) {
      const p = P[i], a = P[(i + NP - 1) % NP], b = P[(i + 1) % NP]; let tx = p.x0, ty = p.y0;
      for (const f of dedos) if (f.in) {
        const dx = p.x0 - f.x0, dy = p.y0 - f.y0, d = Math.hypot(dx, dy) || 1, g = caida(dx, dy, 130), e = caida(dx, dy, 85);
        tx += dx / d * f.h * 26 * g + (f.on ? (f.x - f.x0) * m.est * e : 0); ty += dy / d * f.h * 26 * g + (f.on ? (f.y - f.y0) * m.est * e : 0);
      }
      const ex = (a.x - a.x0 + b.x - b.x0) / 2 - (p.x - p.x0), ey = (a.y - a.y0 + b.y - b.y0) / 2 - (p.y - p.y0);
      p.vx += ((tx - p.x) * m.k + ex * 900 - p.vx * m.c) * dt; p.vy += ((ty - p.y) * m.k + ey * 900 - p.vy * m.c) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      // Dedo que empuja desde afuera
      for (const f of dedos) if (!f.in && f.on) { const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 34) { const q = (34 - d) * .35; p.x += dx / d * q; p.y += dy / d * q; } }
    }
  }
  function ojo(x, y, apretado) {
    const [a, b] = mapa(x, y); ctx.lineWidth = 4; ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = ctx.fillStyle = '#3b2038';
    if (apretado > .45) { const q = x < 0 ? 1 : -1; ctx.beginPath(); ctx.moveTo(a - 7 * q, b - 6); ctx.lineTo(a + 5 * q, b); ctx.lineTo(a - 7 * q, b + 6); ctx.stroke(); }
    else if (feliz > 0) { ctx.beginPath(); ctx.arc(a, b + 3, 7, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(a, b, 6, parp > 0 ? 1 : 7.5, 0, 0, TAU); ctx.fill(); if (parp <= 0) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(a - 2, b - 3, 2.2, 0, TAU); ctx.fill(); } }
  }
  return {
    size(w, h) { cx = w / 2; cy = h / 2; s = Math.min(w / 270, h / 270, 2.3); },
    set(o) {
      M = MATERIAS[o.mat || 'espuma']; mat = o.mat || 'espuma'; ASMR.prepara(mat + 'Ap', mat + 'So', mat + 'Es'); const nk = o.forma + '|' + o.mat; if (nk === clave) return;
      if (!P || !clave.startsWith(o.forma + '|')) { F = FORMAS[o.forma]; R = contorno(F); P = R.map(([x, y]) => ({ x: x * .75, y: y * .75, x0: x, y0: y, vx: 0, vy: 0 })); dedos = []; }
      clave = nk; motas = []; const viejos = P.map(p => [p.x, p.y]); P.forEach(p => { p.x = p.x0; p.y = p.y0; });
      const n = { espuma: 90, gelatina: 16, mochi: 0, brillos: 80 }[o.mat]; let t = 0;
      while (motas.length < n && t++ < 3000) { const x = rnd(-92, 92), y = rnd(-92, 80); if (dentro(x, y) && dentro(x * 1.08, y * 1.08)) motas.push([x, y, rnd(1, 2.6), pick(['#fff', '#ffe48f', '#bfe0ff', '#ffd0e2']), rnd(TAU)]); }
      P.forEach((p, i) => { [p.x, p.y] = viejos[i]; }); this.mat = o.mat; this.forma = o.forma;
    },
    down(p) { const x = (p.x - cx) / s, y = (p.y - cy) / s; dedos = dedos.filter(f => f.id !== p.id || !f.on); dedos.push({ id: p.id, x, y, x0: x, y0: y, h: 0, ox: 0, oy: 0, vx: 0, vy: 0, on: true, in: dentro(x, y) }); if (dedos.length > 8) dedos.shift(); lado = p.x / env.w * 2 - 1; const nv = { espuma: 1, gelatina: .68, mochi: 1, brillos: 1.4 }[mat]; ASMR.toca(mat + 'Ap', { vol: .34 * nv, vel: rnd(.9, 1.06), lado }); vibra([9, 40, 5]); },
    fin() { Object.values(R_).forEach(r => r.fin()); },
    move(p, a) { vibraRoce(130); vel = Math.max(vel, clamp(Math.hypot(p.x - a.x, p.y - a.y) / 18, 0, .9)); lado = p.x / env.w * 2 - 1; const f = dedos.find(f => f.id === p.id && f.on); if (!f) return; f.x = (p.x - cx) / s; f.y = (p.y - cy) / s; const d = Math.hypot(f.x - f.x0, f.y - f.y0), mx = 115; if (f.in && d > mx) { f.x = f.x0 + (f.x - f.x0) * mx / d; f.y = f.y0 + (f.y - f.y0) * mx / d; } },
    up(p) { const f = dedos.find(f => f.id === p.id && f.on); if (f) { f.on = false; feliz = 1.6; ASMR.toca(mat + 'So', { vol: .24 * ({ gelatina: .68, brillos: 1.4 }[mat] || 1), vel: rnd(.92, 1.08), lado: p.x / env.w * 2 - 1 }); vibra(6); } },
    frame(dt, t) {
      vel *= Math.exp(-dt * 5); if (vel < .012) vel = 0; for (const k in MATERIAS) if (R_[k] || k === mat) (R_[k] = R_[k] || ASMR.roce(k + 'Es')).pon(k === mat ? vel : 0, lado);
      for (let i = 0; i < 4; i++) paso(dt / 4);
      feliz -= dt; parp -= dt; if (parp < -3.5) parp = .13;
      const { w, h } = env, [c1, c2, c3] = F.c, resp = 1 + Math.sin(t * 1.6) * .012;
      ctx.fillStyle = '#5b8de0'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#4a7bd2'; ctx.beginPath(); ctx.ellipse(cx, h * 1.02, w * .95, h * .4, 0, 0, TAU); ctx.fill();
      ctx.save(); ctx.translate(cx, cy); ctx.scale(s * resp, s / resp);
      const hu = clamp(dedos.reduce((a, f) => a + (f.in ? f.h : .5 * f.h), 0), 0, 1.4);
      ctx.fillStyle = '#2f59ad'; ctx.beginPath(); ctx.ellipse(6, 96, 84 + hu * 14, 13, 0, 0, TAU); ctx.fill();
      traza(); ctx.save(); ctx.clip();
      const g = ctx.createRadialGradient(-34, -46, 8, 0, 0, 135); g.addColorStop(0, c1); g.addColorStop(.55, c2); g.addColorStop(1, c3); ctx.fillStyle = g; ctx.fillRect(-250, -250, 500, 500);
      // Volumen: sombra abajo a la derecha, luz arriba a la izquierda
      ctx.lineJoin = 'round'; for (let i = 0; i < 5; i++) { ctx.globalAlpha = .1; ctx.strokeStyle = c3; ctx.lineWidth = 10 + i * 9; traza(1, 5, 6); ctx.stroke(); }
      for (let i = 0; i < 3; i++) { ctx.globalAlpha = mat === 'gelatina' ? .24 : .13; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 + i * 6; traza(1, -3, -4); ctx.stroke(); } ctx.globalAlpha = 1;
      if (this.forma === 'gerbera') { ctx.strokeStyle = c3; ctx.globalAlpha = .4; ctx.lineWidth = 3; for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU, p = mapa(Math.cos(a) * 48, Math.sin(a) * 48), q = mapa(Math.cos(a) * 74, Math.sin(a) * 74); ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); } ctx.globalAlpha = 1; ctx.fillStyle = '#ffd66b'; ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, p = mapa(Math.cos(a) * 42, Math.sin(a) * 42); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.fill(); }
      if (this.forma === 'gatito') { ctx.fillStyle = '#ff9fb8'; for (const q of [-1, 1]) { ctx.beginPath(); [[-66, -56], [-66, -86], [-42, -70]].forEach(([x, y], i) => { const p = mapa(x * q, y); i ? ctx.lineTo(...p) : ctx.moveTo(...p); }); ctx.closePath(); ctx.fill(); } }
      if (this.forma === 'osito') { ctx.fillStyle = '#f2b59a'; for (const q of [-72, 72]) { const p = mapa(q, -62); ctx.beginPath(); ctx.arc(...p, 13, 0, TAU); ctx.fill(); } const p = mapa(0, 28); ctx.fillStyle = '#f6dfc4'; ctx.beginPath(); ctx.ellipse(...p, 32, 24, 0, 0, TAU); ctx.fill(); }
      for (const [x, y, r, c, f] of motas) {
        const [a, b] = mapa(x, y);
        if (mat === 'espuma') { ctx.fillStyle = c3; ctx.globalAlpha = .28; ctx.beginPath(); ctx.arc(a, b, r * .8, 0, TAU); ctx.fill(); }
        else if (mat === 'gelatina') { ctx.strokeStyle = '#fff'; ctx.globalAlpha = .5; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(a, b, r * 2, 0, TAU); ctx.stroke(); }
        else { ctx.fillStyle = c; ctx.globalAlpha = .35 + .65 * Math.abs(Math.sin(t * 1.5 + f + a * .06)); const z = r * 1.7; ctx.beginPath(); ctx.moveTo(a, b - z); ctx.lineTo(a + z * .4, b); ctx.lineTo(a, b + z); ctx.lineTo(a - z * .4, b); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      // Hundimiento bajo el dedo
      for (const f of dedos) if (f.in && f.h > .02) {
        const x = f.x0 + f.ox, y = f.y0 + f.oy, r = 46; let q = ctx.createRadialGradient(x, y, 4, x, y, r); q.addColorStop(0, c3 + 'd0'); q.addColorStop(.55, c3 + '70'); q.addColorStop(1, c3 + '00');
        ctx.globalAlpha = f.h * .85; ctx.fillStyle = q; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; ctx.globalAlpha = f.h * .32; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r * .86, .15, 1.45); ctx.stroke(); ctx.globalAlpha = 1;
      }
      const [bx, by] = mapa(-46, -44); ctx.fillStyle = '#fff'; ctx.globalAlpha = mat === 'espuma' ? .22 : .6; if (this.forma !== 'gatito' && this.forma !== 'osito') { ctx.beginPath(); ctx.ellipse(bx, by, 17, 9, -.7, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
      const y0 = F.cara, ch = this.forma === 'gerbera' ? .55 : 1; ctx.fillStyle = '#ff5f8f'; ctx.globalAlpha = .4; for (const q of [-1, 1]) { const p = mapa(52 * q * ch, y0 + 14); ctx.beginPath(); ctx.ellipse(...p, 11 * ch, 7 * ch, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
      ojo(-31 * ch, y0, hu); ojo(31 * ch, y0, hu);
      const [mx, my] = mapa(0, y0 + 14); ctx.strokeStyle = '#3b2038'; ctx.lineWidth = 3.4; ctx.beginPath();
      if (hu > .45) { ctx.ellipse(mx, my + 2, 5, 6, 0, 0, TAU); ctx.fillStyle = '#a8325c'; ctx.fill(); } else { ctx.arc(mx - 5, my, 5, .1, Math.PI * .95); ctx.moveTo(mx + 10, my); ctx.arc(mx + 5, my, 5, .1, Math.PI * .95); }
      ctx.stroke(); ctx.restore(); ctx.restore();
    },
  };
}
function Squishy() {
  const [forma, setF] = useState(() => guarda.lee('forma', 'corazon')), [mat, setM] = useState(() => guarda.lee('mat', 'espuma'));
  useEffect(() => { guarda.pon('forma', forma); guarda.pon('mat', mat); }, [forma, mat]);
  const f = FORMAS[forma] ? forma : 'corazon', m = MATERIAS[mat] ? mat : 'espuma';
  return html`<div className="zona"><${Stage} make=${hazSquishy} opts=${{ forma: f, mat: m }} label="Un squishy que se aplasta y se estira con el dedo"/><${Pista}>Apriétalo o jálalo, con uno o varios dedos<//></div>
  <div className="charola"><${Fila} de=${Object.entries(FORMAS).map(([k, v]) => [k, v.n])} val=${f} pon=${setF}/><${Fila} de=${Object.entries(MATERIAS).map(([k, v]) => [k, v.n])} val=${m} pon=${setM}/></div>`;
}
