// Burbujitas y arena
function hazBurbujas(env) {
  ASMR.prepara('brisa', ...POPS); const { ctx } = env, ch = chispas(); let B = [], tam = 'medianas', entra = 1, espera = 0;
  const COL = [['#fbeaee', '#f2d3da', '#d8aebb'], ['#eaf1f9', '#d0deef', '#a8bddb'], ['#fbf4e1', '#f1e5c6', '#d6c69c']];
  const hoja = () => {
    const { w, h } = env; if (!w) return; B = []; const d = { chiquitas: 44, medianas: 62, grandes: 88 }[tam], col = Math.max(3, Math.floor((w - 14) / d)), D = (w - 14) / (col + .5), dy = D * .88, fil = Math.max(2, Math.floor((h - 14 - D) / dy) + 1), y0 = (h - (fil - 1) * dy) / 2, c0 = Math.floor(rnd(3));
    for (let f = 0; f < fil; f++) for (let c = 0; c < col; c++) B.push({ x: 7 + D / 2 + c * D + (f % 2 ? D / 2 : 0), y: y0 + f * dy, r: D * .44, c: COL[c0], p: 0, a: 0, g: rnd(TAU) });
    entra = S.calma ? 0 : 1; espera = 0;
  };
  const toca = p => { for (const b of B) if (!b.p && Math.hypot(b.x - p.x, b.y - p.y) < b.r * 1.05) { b.p = 1; b.a = 1; ASMR.pop(b.r / 27, b.x / env.w * 2 - 1); vibra(10); ch.echa(b.x, b.y, b.c[0], 3, 45); } if (B.length && B.every(b => b.p) && !espera) { espera = 1.6; ASMR.toca('brisa', { vol: .2, en: .3 }); } };
  return {
    size: hoja, nueva: hoja, set(o) { if (o.tam !== tam) { tam = o.tam; hoja(); } },
    down: toca, move(p, a) { const n = Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / 14); for (let i = 1; i <= n; i++) toca({ x: a.x + (p.x - a.x) * i / n, y: a.y + (p.y - a.y) * i / n }); },
    frame(dt) {
      const { w, h } = env; if (espera) { espera -= dt; if (espera <= 0) hoja(); } entra = Math.max(0, entra - dt * 1.1);
      ctx.fillStyle = '#8fa6c8'; ctx.fillRect(0, 0, w, h); ctx.save(); ctx.translate(0, entra * entra * h);
      for (const b of B) {
        const { x, y, r } = b; b.a = Math.max(0, b.a - dt * 5);
        if (!b.p || b.a > .5) {
          const k = b.p ? 1 + (1 - b.a) * .3 : 1; ctx.fillStyle = '#7b93b7'; ctx.beginPath(); ctx.arc(x + r * .07, y + r * .13, r * k, 0, TAU); ctx.fill();
          ctx.fillStyle = b.c[2]; ctx.beginPath(); ctx.arc(x, y, r * k, 0, TAU); ctx.fill(); ctx.fillStyle = b.c[1]; ctx.beginPath(); ctx.arc(x - r * .05, y - r * .07, r * .9 * k, 0, TAU); ctx.fill();
          ctx.fillStyle = b.c[0]; ctx.beginPath(); ctx.arc(x - r * .13, y - r * .17, r * .66 * k, 0, TAU); ctx.fill(); ctx.fillStyle = '#ffffffc0'; ctx.beginPath(); ctx.ellipse(x - r * .34, y - r * .4, r * .22, r * .12, -.7, 0, TAU); ctx.fill();
        } else {
          ctx.globalAlpha = .55; ctx.fillStyle = b.c[2]; ctx.beginPath(); ctx.arc(x, y, r * .92, 0, TAU); ctx.fill(); ctx.globalAlpha = .8; ctx.strokeStyle = b.c[1]; ctx.lineWidth = Math.max(1.4, r * .06); ctx.lineCap = 'round';
          for (let i = 0; i < 4; i++) { const a = b.g + i * 1.7, q = r * (.3 + i * .13); ctx.beginPath(); ctx.arc(x, y, q, a, a + 1.5); ctx.stroke(); } ctx.globalAlpha = 1;
        }
      }
      ctx.restore(); ch.pinta(ctx, dt);
    },
  };
}
function Burbujas() {
  const [tam, setT] = useState('medianas'), api = useRef();
  return html`<div className="zona"><${Stage} make=${hazBurbujas} opts=${{ tam }} api=${api} label="Hoja de burbujitas para reventar"/><${Pista}>Truénalas una por una o desliza el dedo<//></div>
  <div className="charola"><${Fila} de=${[['chiquitas', 'Chiquitas'], ['medianas', 'Medianas'], ['grandes', 'Grandes']]} val=${tam} pon=${setT}/><div className="fila"><${Op} onClick=${() => api.current.nueva()}>Hoja nueva<//></div></div>`;
}

// Arena: mapa de alturas con luz rasante. Solo se vuelve a pintar la parte que cambió.
function hazArena(env) {
  const { ctx } = env, off = document.createElement('canvas'), oc = off.getContext('2d'); let W, H, A, G, img, k = 1, o = { modo: 'dedo', giro: 1 }, barre = -1, vel = 0, lado = 0; const R = {}, roce = n => R[n] || (R[n] = ASMR.roce(n)); ASMR.prepara('arenaFina', 'arenaGruesa', 'arenaShh');
  const TON = { miel: [240, 196, 116], rosa: [248, 170, 190], luna: [176, 196, 236] };
  const luz = (x0, y0, x1, y1) => {
    x0 = Math.max(0, x0 | 0); y0 = Math.max(0, y0 | 0); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); if (x1 <= x0 || y1 <= y0) return; const D = img.data, [r, g, b] = TON[o.tono || 'miel'];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = y * W + x, dx = A[y * W + Math.min(W - 1, x + 1)] - A[y * W + Math.max(0, x - 1)], dy = A[Math.min(H - 1, y + 1) * W + x] - A[Math.max(0, y - 1) * W + x], l = clamp(1 + (dx + dy * 1.2) * .13 + A[i] * .012 + G[i], .45, 1.3), j = i * 4; D[j] = r * l; D[j + 1] = g * l; D[j + 2] = b * l; D[j + 3] = 255; }
    oc.putImageData(img, 0, 0, x0, y0, x1 - x0, y1 - y0);
  };
  const surco = (x, y, r, monte) => { const R = Math.ceil(r * 2.1); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const X = Math.round(x) + i, Y = Math.round(y) + j; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const d = Math.hypot(X - x, Y - y) / r, q = Y * W + X; if (d > 2.1) continue; if (monte) { A[q] = Math.min(20, A[q] + Math.exp(-d * d * 1.6) * .9); continue; } const t = d < 1 ? -7 * (1 - d * d) : 3.2 * Math.sin((d - 1) / 1.1 * Math.PI), f = d < 1 ? .65 : .22 * (1 - (d - 1) / 1.1); A[q] += (t - A[q]) * f; } luz(x - R - 2, y - R - 2, x + R + 3, y + R + 3); };
  const pasa = (p, a) => {
    const m = o.modo, dx = p.x - a.x, dy = p.y - a.y, L = Math.hypot(dx, dy), n = Math.max(1, Math.ceil(L * k / 1.6)), an = L ? Math.atan2(dy, dx) + Math.PI / 2 : 0, pu = m === 'rastrillo' ? [-32, -16, 0, 16, 32] : [0], r = (m === 'rastrillo' ? 5 : m === 'monte' ? 22 : 10) * k, N = +o.giro || 1, cx = env.w / 2, cy = env.h / 2;
    for (let i = 1; i <= n; i++) for (const q of pu) { const x = a.x + dx * i / n + Math.cos(an) * q - cx, y = a.y + dy * i / n + Math.sin(an) * q - cy; for (let g = 0; g < N; g++) { const c = Math.cos(g / N * TAU), s = Math.sin(g / N * TAU); surco((cx + x * c - y * s) * k, (cy + x * s + y * c) * k, r, m === 'monte'); } }
  };
  return {
    size(w, h) { k = Math.min(1, Math.sqrt(420000 / (w * h))); W = off.width = Math.round(w * k); H = off.height = Math.round(h * k); A = new Float32Array(W * H); G = Float32Array.from({ length: W * H }, () => rnd(-.055, .055)); img = oc.createImageData(W, H); luz(0, 0, W, H); if (!this.ya) { this.ya = 1; let a = null; for (let t = 0; t < 21; t += .09) { const p = { x: w / 2 + Math.cos(t) * (8 + t * w * .017), y: h / 2 + Math.sin(t) * (8 + t * w * .017) }; if (a) { const g = o.giro; o.giro = 1; pasa(p, a); o.giro = g; } a = p; } } },
    set(n) { const t = o.tono !== n.tono; o = { ...n }; if (t && A) luz(0, 0, W, H); },
    alisa() { barre = 0; },
    down(p) { pasa(p, p); vel = Math.max(vel, .3); lado = p.x / env.w * 2 - 1; vibra(5); }, move(p, a) { pasa(p, a); vibraRoce(80); vel = Math.max(vel, clamp(Math.hypot(p.x - a.x, p.y - a.y) / 16, .08, 1)); lado = p.x / env.w * 2 - 1; },
    fin() { Object.values(R).forEach(r => r.fin()); },
    frame(dt) {
      vel *= Math.exp(-dt * 5); if (vel < .012) vel = 0; for (const m of ['dedo', 'rastrillo', 'monte']) if (R[m] || m === o.modo || m === 'rastrillo') roce(m).pon(barre >= 0 && m === 'rastrillo' ? .8 : m === o.modo ? vel : 0, barre >= 0 ? Math.sin(barre * 9) * .5 : lado);
      if (barre >= 0) { const y0 = barre * H | 0; barre += dt * (S.calma ? .35 : .55); const y1 = Math.min(H, barre * H | 0); A.fill(0, y0 * W, y1 * W); luz(0, y0 - 2, W, y1 + 2); if (y1 >= H) barre = -1; }
      ctx.imageSmoothingEnabled = true; ctx.drawImage(off, 0, 0, env.w, env.h); if (barre >= 0) { ctx.fillStyle = '#8a5a2e'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(8, barre * env.h - 7, env.w - 16, 14, 7) : ctx.rect(8, barre * env.h - 7, env.w - 16, 14); ctx.fill(); }
    },
  };
}
function Arena() {
  const [modo, setM] = useState('dedo'), [tonoA, setT] = useState('miel'), [giro, setG] = useState(false), api = useRef();
  return html`<div className="zona"><${Stage} make=${hazArena} opts=${{ modo, tono: tonoA, giro: giro ? 6 : 1 }} api=${api} label="Arena para dibujar con el dedo"/><${Pista}>Dibuja lo que quieras en la arena<//></div>
  <div className="charola"><${Fila} de=${[['dedo', 'Dedo'], ['rastrillo', 'Rastrillo'], ['monte', 'Montañitas']]} val=${modo} pon=${setM}/>
  <div className="fila"><${Op} onClick=${() => api.current.alisa()}>Alisar<//><${Op} on=${giro} onClick=${() => setG(!giro)}>Mandala<//>${[['miel', '#f0c474', 'Arena miel'], ['rosa', '#f8aabe', 'Arena rosa'], ['luna', '#b0c4ec', 'Arena luna']].map(([k, c, n]) => html`<button key=${k} className="color" aria-label=${n} aria-pressed=${tonoA === k} style=${{ background: c }} onClick=${() => setT(k)}></button>`)}</div></div>`;
}
