// Medusas, estanque y estrellitas
function hazMedusas(env) {
  const { ctx } = env, ch = chispas(), COL = [['#ffc6da', '#f0699b'], ['#ffe9a6', '#eda63f'], ['#c5e2ff', '#5f9cec'], ['#e3d0ff', '#9a78e0'], ['#c4f5e6', '#46b7a0']]; let M = [], K = []; const amb = ASMR.roce('hondo'); ASMR.prepara('hondo', ...PLIPS);
  const toca = p => { let m = null; for (const q of M) if (Math.hypot(q.x - p.x, q.y - p.y) < q.r * 1.5) m = q; if (m) { m.c = (m.c + 1) % 5; m.im = 1; const a = Math.atan2(m.y - p.y, m.x - p.x); m.vx += Math.cos(a) * 26; m.vy -= 40; ch.echa(m.x, m.y, COL[m.c][0], 16, 100); ASMR.gota(p.x / env.w * 2 - 1, 1.8, .24); vibra(8); } else { ch.echa(p.x, p.y, '#d8f0ff', 5, 40); ASMR.gota(p.x / env.w * 2 - 1, 1.5, .14); } };
  return {
    size(w, h) { const n = clamp(Math.round(w * h / 42000), 6, 13); M = Array.from({ length: n }, (_, i) => ({ i, x: w * (.14 + .72 * ((i * .618) % 1)), y: h * (.1 + .8 * i / n), r: clamp(w * .075, 24, 46) * [1.35, .75, 1, .6][i % 4], c: i % 5, f: rnd(TAU), vx: 0, vy: 0, im: 0 })).sort((a, b) => a.r - b.r); K = Array.from({ length: 50 }, () => [rnd(w), rnd(h), rnd(.6, 2), rnd(TAU)]); },
    down: toca, fin: () => amb.fin(),
    frame(dt, t) {
      amb.pon(1);
      const { w, h } = env, v = S.calma ? .4 : 1, g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2f68c0'); g.addColorStop(.5, '#1c3f93'); g.addColorStop(1, '#101f5c'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#7fb4ee'; for (let i = 0; i < 5; i++) { ctx.globalAlpha = .07 + .03 * Math.sin(t * .5 + i); const x = w * (i * .24 - .02) + Math.sin(t * .2 + i) * 18; ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + w * .07, 0); ctx.lineTo(x + w * .3, h); ctx.lineTo(x + w * .06, h); ctx.fill(); }
      ctx.fillStyle = '#d8f0ff'; for (const k of K) { ctx.globalAlpha = .25 + .2 * Math.sin(t + k[3]); ctx.beginPath(); ctx.arc(k[0] + Math.sin(t * .3 + k[3]) * 12, (k[1] - t * 6 * k[2] % h + h) % h, k[2], 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
      for (const m of M) {
        const pu = Math.sin(t * 1.7 + m.f), r = m.r, ap = 1 + pu * .1 + m.im * .15; m.im = Math.max(0, m.im - dt * 1.4); m.vx *= 1 - dt; m.vy *= 1 - dt;
        m.x += (m.vx + Math.sin(t * .3 + m.f) * 7 * v) * dt; m.y += (m.vy - (6 + Math.max(0, pu) * 11) * v) * dt; if (m.y < -r * 3.4) { m.y = h + r * 1.5; } m.x = clamp(m.x, r, w - r);
        const [a, b] = COL[m.c]; ctx.save(); ctx.translate(m.x, m.y); ctx.rotate(Math.sin(t * .4 + m.f) * .14 + m.vx * .004); ctx.lineCap = 'round';
        for (let i = 0; i < 7; i++) { const x = (i - 3) / 3 * r * .72 * ap, L = r * (i % 2 ? 2.5 : 1.9); ctx.strokeStyle = i % 2 ? a : b; ctx.globalAlpha = .7; ctx.lineWidth = i % 2 ? r * .05 : r * .11; ctx.beginPath(); ctx.moveTo(x, r * .1); for (let j = 1; j <= 8; j++) ctx.lineTo(x * (1 - j * .03) + Math.sin(t * 2 - j * .6 + m.f + i) * r * .035 * j, r * .1 + L * j / 8); ctx.stroke(); }
        const q = ctx.createRadialGradient(-r * .3, -r * .6, r * .1, 0, -r * .2, r * 1.3); q.addColorStop(0, '#fff'); q.addColorStop(.35, a); q.addColorStop(1, b); ctx.globalAlpha = .93; ctx.fillStyle = q; const W = r * ap, H = r * (1.1 - pu * .08);
        ctx.beginPath(); ctx.moveTo(-W, r * .12); ctx.bezierCurveTo(-W * 1.05, -H * 1.25, W * 1.05, -H * 1.25, W, r * .12); for (let i = 0; i < 5; i++) { const x = W - (i + 1) * W * .4; ctx.quadraticCurveTo(x + W * .2, r * .34, x, r * .12); } ctx.fill(); ctx.globalAlpha = 1;
        ctx.fillStyle = '#43295e'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * r * .27, -r * .22, r * .065, 0, TAU); ctx.fill(); } ctx.strokeStyle = '#43295e'; ctx.lineWidth = r * .045; ctx.beginPath(); ctx.arc(0, -r * .17, r * .1, .3, Math.PI - .3); ctx.stroke(); ctx.restore();
      }
      ch.pinta(ctx, dt);
    },
  };
}
const Medusas = () => html`<div className="zona"><${Stage} make=${hazMedusas} label="Medusas flotando que cambian de color al tocarlas"/><${Pista}>Tócalas, o nada más míralas<//></div>`;

// Estanque zen: agua quieta entre piedras y arena rastrillada, carpas lentas y una fuente de bambú.
// El agua es una ecuación de onda en una malla chica, así las ondas de verdad se cruzan.
function hazEstanque(env) {
  const { ctx } = env, off = document.createElement('canvas'), oc = off.getContext('2d'), Q = 3, marco = document.createElement('canvas');
  let W, H, a, b, img, hojas = [], koi = [], prox = 2.5, vel = 0, lado = 0, llena = .35, cae = 0, bx, by, z, acum = 0, sprF, sprL;
  const amb = ASMR.roce('arroyo'), mano = ASMR.roce('agua'); ASMR.prepara('arroyo', 'bambu', 'chapoteo', ...PLIPS);
  // Orilla: una forma de riñón suave
  const orilla = (c, k = 1, w = env.w, h = env.h) => { c.beginPath(); for (let i = 0; i <= 80; i++) { const t = i / 80 * TAU, r = 1 + .055 * Math.sin(t * 2 + .6) + .04 * Math.sin(t * 3 + 2), x = w * .5 + Math.cos(t) * r * (w * .4 + (k - 1) * z * 300), y = h * .52 + Math.sin(t) * r * (h * .37 + (k - 1) * z * 300); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.closePath(); };
  const dentro = (x, y) => ((x / env.w - .5) / .39) ** 2 + ((y / env.h - .52) / .36) ** 2 < 1;
  const gota = (x, y, f = 1, r = 4) => { const X = x / Q | 0, Y = y / Q | 0; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const d = Math.hypot(i, j) / r, u = X + i, v = Y + j; if (d <= 1 && u > 0 && v > 0 && u < W - 1 && v < H - 1) a[v * W + u] -= (1 + Math.cos(d * Math.PI)) * 4 * f; } };
  const piedra = (c, x, y, r, g, t) => { c.save(); c.translate(x, y); c.rotate(g); c.fillStyle = '#5d6a5f55'; c.beginPath(); c.ellipse(2, r * .34, r * 1.06, r * .7, 0, 0, TAU); c.fill(); c.fillStyle = t[2]; c.beginPath(); c.ellipse(0, 0, r, r * .72, 0, 0, TAU); c.fill(); c.clip(); c.fillStyle = t[1]; c.beginPath(); c.ellipse(-r * .1, -r * .14, r * .95, r * .62, 0, 0, TAU); c.fill(); c.fillStyle = t[0]; c.beginPath(); c.ellipse(-r * .24, -r * .28, r * .62, r * .34, 0, 0, TAU); c.fill(); c.restore(); };
  function pintaMarco(w, h) {
    const d = Math.min(2, devicePixelRatio || 1), c = marco.getContext('2d'); marco.width = w * d; marco.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
    c.fillStyle = '#e3dac6'; c.fillRect(0, 0, w, h);
    for (let i = 26; i > 0; i--) { orilla(c, 1 + .055 * i); c.strokeStyle = '#cbbfa6'; c.lineWidth = 2.6 * z; c.stroke(); c.save(); c.translate(0, 2 * z); orilla(c, 1 + .055 * i); c.strokeStyle = '#f0e9d9'; c.lineWidth = 1.8 * z; c.stroke(); c.restore(); }
    // Musgo
    for (const [x, y, r] of [[.03, .93, 62], [.98, .97, 70], [0, .04, 48]]) for (const [k, f] of [[1, '#8fa27c'], [.78, '#9fb18b'], [.5, '#b0c09b']]) { c.fillStyle = f; c.beginPath(); c.ellipse(x * w - 4 * (1 - k), y * h - 9 * (1 - k), r * k * z, r * .74 * k * z, .2, 0, TAU); c.fill(); }
    orilla(c, 1.03); c.fillStyle = '#7d8b7a'; c.fill(); c.globalCompositeOperation = 'destination-out'; orilla(c); c.fill(); c.globalCompositeOperation = 'source-over';
    const TT = [['#c3c6bf', '#a5aaa3', '#858c86'], ['#cfcabd', '#b3aea1', '#918d82'], ['#b3bab6', '#949d99', '#77817d']]; let k = 0;
    for (let t = 0; t < TAU;) { const r = (15 + 10 * Math.abs(Math.sin(k * 2.4))) * z, q = 1 + .055 * Math.sin(t * 2 + .6) + .04 * Math.sin(t * 3 + 2), rx = w * .4 * q + 5 * z, ry = h * .37 * q + 5 * z; piedra(c, w * .5 + Math.cos(t) * rx, h * .52 + Math.sin(t) * ry, r, Math.sin(k * 5) * .5, TT[k % 3]); t += r * 1.75 / Math.hypot(rx * Math.sin(t), ry * Math.cos(t)); k++; }
    piedra(c, w * .1, h * .115, 34 * z, -.2, TT[0]); piedra(c, w * .23, h * .085, 20 * z, .2, TT[1]); piedra(c, w * .9, h * .9, 27 * z, .3, TT[2]);
  }
  function pez(k, dt, t) {
    const v = S.calma ? .5 : 1; let ang = Math.atan2(k.ty - k.y, k.tx - k.x), d = Math.hypot(k.ty - k.y, k.tx - k.x); if (d < 26 || (k.esp -= dt) < 0) { const q = rnd(TAU), r = Math.sqrt(rnd()) * .76; k.tx = env.w * (.5 + Math.cos(q) * r * .38); k.ty = env.h * (.52 + Math.sin(q) * r * .35); k.esp = rnd(9, 16); }
    let g = ang - k.g; g = Math.atan2(Math.sin(g), Math.cos(g)); k.g += clamp(g, -.45, .45) * dt * v; k.x += Math.cos(k.g) * k.v * dt * v * z; k.y += Math.sin(k.g) * k.v * dt * v * z; k.f += dt * v * 2.2;
    const L = k.l * z, n = 12, P = []; for (let i = 0; i <= n; i++) { const u = i / n, s = Math.sin(k.f - u * 3.2) * L * .1 * u * u; P.push([L * (.5 - u), s, L * .135 * Math.sin(Math.pow(1 - u, .75) * Math.PI * .93 + .1) + .6]); }
    ctx.save(); ctx.translate(k.x + 7 * z, k.y + 11 * z); ctx.rotate(k.g); const cu = () => { ctx.beginPath(); P.forEach(([x, y, r], i) => i ? ctx.lineTo(x, y - r) : ctx.moveTo(x, y - r)); const [x, y] = P[n]; ctx.quadraticCurveTo(x - L * .16, y - L * .13, x - L * .25, y - L * .1 + Math.sin(k.f - 3.8) * L * .06); ctx.quadraticCurveTo(x - L * .15, y, x - L * .25, y + L * .1 + Math.sin(k.f - 3.8) * L * .06); ctx.quadraticCurveTo(x - L * .16, y + L * .1, x, y + P[n][2]); for (let i = n; i >= 0; i--) ctx.lineTo(P[i][0], P[i][1] + P[i][2]); ctx.closePath(); };
    ctx.fillStyle = '#2f544f30'; cu(); ctx.fill(); ctx.restore(); ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.g); ctx.globalAlpha = .82; ctx.fillStyle = k.c[0]; for (const q of [-1, 1]) { ctx.beginPath(); ctx.ellipse(L * .16, q * L * .15, L * .1, L * .045, q * (.9 + Math.sin(k.f) * .15), 0, TAU); ctx.fill(); } cu(); ctx.fill(); ctx.clip(); ctx.fillStyle = k.c[1]; for (const [x, y, r] of k.m) { ctx.beginPath(); ctx.ellipse(x * L, y * L, r * L, r * L * .8, 0, 0, TAU); ctx.fill(); } ctx.restore();
  }
  function bambu(dt) {
    // Se llena despacito, se inclina, vacía el agua y al volver toca la piedra
    if (cae <= 0) { llena += dt / 24; if (llena >= 1) { cae = 5; llena = 0; } } else { const an = cae; cae -= dt; if (an > 3.6 && cae <= 3.6) { gota(bx - 92 * z, by + 58 * z, 1.5, 6); ASMR.gota(.35, 1.5, .2); ASMR.gota(.2, 1.2, .1); } if (an > .9 && cae <= .9) ASMR.toca('bambu', { vol: .2, lado: .5, eco: .8, zen: true }); }
    const s = x => x * x * (3 - 2 * x), g = cae > 0 ? (cae > 4 ? s(5 - cae) : cae > 2.2 ? 1 : cae > .9 ? 1 - s((2.2 - cae) / 1.3) : 0) : 0;
    const palo = (x0, y0, x1, y1, r) => { ctx.lineCap = 'round'; ctx.strokeStyle = '#6f7f4f'; ctx.lineWidth = r * 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#9aab70'; ctx.lineWidth = r * 1.35; ctx.beginPath(); ctx.moveTo(x0, y0 - r * .2); ctx.lineTo(x1, y1 - r * .2); ctx.stroke(); ctx.strokeStyle = '#bccb95'; ctx.lineWidth = r * .4; ctx.beginPath(); ctx.moveTo(x0, y0 - r * .5); ctx.lineTo(x1, y1 - r * .5); ctx.stroke(); };
    ctx.save(); ctx.translate(bx, by); ctx.scale(z, z); palo(-16, 46, -16, -12, 5); palo(12, 46, 12, -12, 5); ctx.save(); ctx.translate(-2, 2); ctx.rotate(.2 - g * .62); palo(52, 0, -66, 0, 9); ctx.fillStyle = '#5b6a40'; ctx.beginPath(); ctx.ellipse(-74, 0, 4, 8, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#6f7f4f'; ctx.lineWidth = 2; for (const x of [-34, 26]) { ctx.beginPath(); ctx.moveTo(x, -9); ctx.quadraticCurveTo(x - 4, 0, x, 9); ctx.stroke(); } ctx.restore();
    if (cae > 2.4 && cae < 4.2) { ctx.strokeStyle = '#d9ebe4a0'; ctx.lineWidth = 5 * Math.min(1, (cae - 2.4) * 2); ctx.beginPath(); ctx.moveTo(-70, 30); ctx.quadraticCurveTo(-90, 36, -92, 58); ctx.stroke(); } ctx.restore();
  }
  const sprite = f => { const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 200; x.translate(100, 100); f(x); return c; };
  return {
    size(w, h) {
      z = clamp(Math.min(w / 400, h / 560), .75, 1.7); W = off.width = Math.ceil(w / Q); H = off.height = Math.ceil(h / Q); a = new Float32Array(W * H); b = new Float32Array(W * H); img = oc.createImageData(W, H); bx = w - 46 * z; by = h * .17; pintaMarco(w, h);
      sprL = sprite(x => { for (const [r, c] of [[88, '#6f9470'], [80, '#83a77f']]) { x.fillStyle = c; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r, .3, TAU - .1); x.fill(); } x.strokeStyle = '#9dbd95'; x.lineWidth = 3; for (let i = 0; i < 9; i++) { const q = .55 + i * .64; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(q) * 68, Math.sin(q) * 68); x.stroke(); } });
      sprF = sprite(x => gerbera(x, 0, 0, 88, ['#d99aae', '#ecb9c8', '#f5d2db', '#fbe6ea']));
      hojas = [[.3, .3, 30, 1], [.39, .245, 19, 0], [.73, .7, 34, 1], [.62, .765, 20, 0], [.24, .68, 24, 0]].map(([x, y, r, f]) => ({ x: x * w, y: y * h, x0: x * w, y0: y * h, r: r * z, f, g: rnd(TAU), vx: 0, vy: 0 }));
      koi = [[62, ['#f7f1e6', '#e39a68'], [[.24, 0, .12], [-.06, .02, .13]]], [52, ['#e7a878', '#f3d9bd'], [[.3, 0, .07]]], [46, ['#f4eee4', '#9aa09b'], [[.1, .03, .1], [-.2, 0, .08]]]].map(([l, c, m], i) => ({ x: w * (.4 + i * .1), y: h * (.45 + i * .08), tx: w * .5, ty: h * .5, g: i * 2, f: i, l, c, m, v: 13 + i * 2, esp: 6 }));
      gota(w * .52, h * .5, 1.3, 5);
    },
    down(p) { if (!dentro(p.x, p.y)) return; gota(p.x, p.y, 1.5, 5); lado = p.x / env.w * 2 - 1; ASMR.gota(lado, 1.05); vibra(5); const k = koi.reduce((m, q) => Math.hypot(q.x - p.x, q.y - p.y) < Math.hypot(m.x - p.x, m.y - p.y) ? q : m); k.tx = p.x; k.ty = p.y; k.esp = 12; },
    move(p, q) { if (!dentro(p.x, p.y)) return; vibraRoce(160); const d = Math.hypot(p.x - q.x, p.y - q.y); if (d > 1) gota(p.x, p.y, .22, 4); vel = Math.max(vel, clamp(d / 24, 0, .8)); lado = p.x / env.w * 2 - 1; },
    fin() { amb.fin(); mano.fin(); },
    frame(dt, t) {
      const { w, h } = env; vel *= Math.exp(-dt * 3); amb.pon(1); mano.pon(vel < .012 ? 0 : vel, lado);
      // Una gota sola de vez en cuando, con mucho espacio entre una y otra
      if ((prox -= dt) < 0) { prox = rnd(3.2, 7.5); const q = rnd(TAU), r = Math.sqrt(rnd()) * .8, x = w * (.5 + Math.cos(q) * r * .38); gota(x, h * (.52 + Math.sin(q) * r * .35), .9, 4); ASMR.gota(x / w * 2 - 1, rnd(.9, 1.5), rnd(.1, .19)); }
      acum = Math.min(acum + dt * (S.calma ? 35 : 62), 3); while (acum >= 1) { acum--; for (let y = 1; y < H - 1; y++) for (let x = 1, i = y * W + 1; x < W - 1; x++, i++) b[i] = ((a[i - 1] + a[i + 1] + a[i - W] + a[i + W]) * .5 - b[i]) * .986; [a, b] = [b, a]; }
      const D = img.data; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, j = i * 4, l = clamp(((a[i + 1] || 0) - (a[i - 1] || 0) + (a[i + W] || 0) - (a[i - W] || 0)) * .2, -1, 1), n = Math.sin(x * .03 + Math.sin(y * .04 + t * .15) * 2 + t * .1) * 5, f = y / H, e = l > 0 ? l * 105 : l * 42; D[j] = 104 - 16 * f + e + n; D[j + 1] = 148 - 18 * f + e * .92 + n; D[j + 2] = 143 - 12 * f + e * .88 + n; D[j + 3] = 255; }
      oc.putImageData(img, 0, 0); ctx.drawImage(off, 0, 0, W * Q, H * Q); for (const k of koi) pez(k, dt, t);
      for (const f of hojas) { const X = clamp(f.x / Q | 0, 2, W - 3), Y = clamp(f.y / Q | 0, 2, H - 3), i = Y * W + X; f.vx = (f.vx - (a[i + 2] - a[i - 2]) * .3 + (f.x0 - f.x) * .006) * .97; f.vy = (f.vy - (a[i + 2 * W] - a[i - 2 * W]) * .3 + (f.y0 - f.y) * .006) * .97; f.x += f.vx * dt * 6; f.y += f.vy * dt * 6; f.g += dt * .012; ctx.fillStyle = '#35605a3c'; ctx.beginPath(); ctx.arc(f.x + 5 * z, f.y + 8 * z, f.r * .9, 0, TAU); ctx.fill(); ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.g); ctx.drawImage(sprL, -f.r * 1.1, -f.r * 1.1, f.r * 2.2, f.r * 2.2); if (f.f) ctx.drawImage(sprF, -f.r * .72, -f.r * .78, f.r * 1.36, f.r * 1.36); ctx.restore(); }
      ctx.drawImage(marco, 0, 0, w, h); bambu(dt);
    },
  };
}
const Estanque = () => html`<div className="zona"><${Stage} make=${hazEstanque} label="Estanque zen con carpas, donde cada toque hace ondas"/><${Pista}>Toca el agua, sin prisa<//></div>`;

function hazEstrellas(env) {
  const { ctx } = env, off = document.createElement('canvas'); let E = [], L = [], de = null, dedo = null, pinta = null, ch = chispas(), avisa = () => {}, prox = 3; ASMR.prepara('estrella');
  const cerca = p => { let m = null, d = 34; for (const e of E) { const q = Math.hypot(e.x - p.x, e.y - p.y); if (q < d) { d = q; m = e; } } return m; };
  const une = (a, b) => { if (a === b || L.some(l => l.a === a && l.b === b || l.a === b && l.b === a)) return; L.push({ a, b, k: 0 }); b.b = 1; ASMR.estrella(1 - b.y / env.h, b.x / env.w * 2 - 1, 3, .1); vibra(8); ch.echa(b.x, b.y, '#ffe48f', 8, 60); avisa(L.length); };
  const siembra = () => { const { w, h } = env; E = []; L = []; avisa(0); const n = clamp(Math.round(w * h / 11000), 16, 44); for (let t = 0; E.length < n && t < 3000; t++) { const e = { x: rnd(28, w - 28), y: rnd(28, h - 28), r: rnd(5, 9), f: rnd(TAU) }; if (E.every(o => Math.hypot(o.x - e.x, o.y - e.y) > 54)) E.push(e); } };
  return {
    set(o) { avisa = o2 => window.__lineas && window.__lineas(o2); }, nuevo: siembra, borra() { L.pop(); avisa(L.length); }, limpia() { L = []; avisa(0); },
    size(w, h) { off.width = w; off.height = h; const c = off.getContext('2d'), p = cielo(c, w, h, { remolinos: [{ x: w * .32, y: h * .34, r: w * .24, g: 1 }, { x: w * .72, y: h * .7, r: w * .2, g: -1 }] }); pinta = n => { const f = p(n); if (f) { c.fillStyle = '#101d5299'; c.fillRect(0, 0, w, h); } return f; }; siembra(); },
    down(p) { de = cerca(p); dedo = p; if (!de) { E.push(de = { x: p.x, y: p.y, r: rnd(5, 9), f: 0 }); ch.echa(p.x, p.y, '#fff6cf', 8, 60); } vibra(6); de.b = 1; ASMR.estrella(1 - p.y / env.h, p.x / env.w * 2 - 1, 1, .075); },
    move(p) { dedo = p; const e = cerca(p); if (de && e && e !== de) { une(de, e); de = e; } }, up() { de = dedo = null; },
    frame(dt, t) {
      if (pinta && pinta(2200)) pinta = null; const { w, h } = env; ctx.drawImage(off, 0, 0, w, h); if (pinta) { ctx.fillStyle = '#101d5299'; ctx.fillRect(0, 0, w, h); } ctx.lineCap = 'round';
      // De vez en cuando una estrellita destella sola, muy quedito
      if ((prox -= dt) < 0 && E.length) { prox = rnd(3.5, 7.5); const e = pick(E); e.b = .8; ASMR.estrella(1 - e.y / h, e.x / w * 2 - 1, 1, .035); }
      for (const l of L) { l.k = Math.min(1, l.k + dt * 5); const x = l.a.x + (l.b.x - l.a.x) * l.k, y = l.a.y + (l.b.y - l.a.y) * l.k; for (const [c, W] of [['#ffd66b40', 9], ['#ffe9a6', 2.6]]) { ctx.strokeStyle = c; ctx.lineWidth = W; ctx.beginPath(); ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(x, y); ctx.stroke(); } }
      if (de && dedo) { ctx.strokeStyle = '#ffe9a6'; ctx.lineWidth = 2; ctx.setLineDash([3, 8]); ctx.beginPath(); ctx.moveTo(de.x, de.y); ctx.lineTo(dedo.x, dedo.y); ctx.stroke(); ctx.setLineDash([]); }
      for (const e of E) { if (e.b > .01) { e.b *= Math.exp(-dt * 1.7); const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 6.5); g.addColorStop(0, `rgba(255,236,170,${.6 * e.b})`); g.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, e.r * 6.5, 0, TAU); ctx.fill(); ctx.strokeStyle = `rgba(255,248,216,${.8 * e.b})`; ctx.lineWidth = 1.4; ctx.beginPath(); for (const a of [0, 1.5708]) { const q = e.r * (2 + 2.4 * e.b); ctx.moveTo(e.x - Math.cos(a) * q, e.y - Math.sin(a) * q); ctx.lineTo(e.x + Math.cos(a) * q, e.y + Math.sin(a) * q); } ctx.stroke(); } const r = e.r * (1 + .14 * Math.sin(t * 1.8 + e.f)) * (e === de ? 1.5 : 1); ctx.fillStyle = '#ffd66b38'; ctx.beginPath(); ctx.arc(e.x, e.y, r * 2.3, 0, TAU); ctx.fill(); ctx.fillStyle = '#ffd66b'; ctx.beginPath(); ctx.arc(e.x, e.y, r, 0, TAU); ctx.fill(); ctx.fillStyle = '#fffbe6'; ctx.beginPath(); ctx.arc(e.x, e.y, r * .55, 0, TAU); ctx.fill(); }
      ch.pinta(ctx, dt);
    },
  };
}
function Estrellas() {
  const api = useRef(), [n, setN] = useState(0); useEffect(() => { window.__lineas = setN; return () => { window.__lineas = null; }; }, []);
  return html`<div className="zona"><${Stage} make=${hazEstrellas} opts=${{}} api=${api} label="Cielo con estrellas para unir"/><${Pista}>Desliza de una estrella a otra. Si tocas el cielo, nace una nueva<//></div>
  <div className="charola"><div className="fila"><${Op} disabled=${!n} onClick=${() => api.current.borra()}>Deshacer<//><${Op} disabled=${!n} onClick=${() => api.current.limpia()}>Borrar líneas<//><${Op} onClick=${() => api.current.nuevo()}>Otro cielo<//></div></div>`;
}
