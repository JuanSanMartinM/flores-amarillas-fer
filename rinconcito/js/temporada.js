// Temporadas: el rinconcito cambia solo según la fecha (hora de CDMX): colores, lo que cae, guirnalda, sonido y música.
// Para revisar una: index.html?preview&temporada=muertos
const TEMPORADAS = {
  navidad: { n: 'Navidad', art: 'Navidad en tu cuartito', saludo: 'FELIZ NAVIDAD, MI MORITA', cae: 'nieve', guia: 'foco', esc: 'chimenea', mus: 'noche', papel: '#f8f4ef', a: ['#f7dcdc', '#dcebdc'], acento: '#b03a4a', flor: ['#8f1d2f', '#c2303f', '#e25560', '#f59a9a'], cielo: ['#1b2a66', '#6f7fc0'] },
  anio: { n: 'Año Nuevo', art: 'Año Nuevo en tu cuartito', saludo: 'FELIZ AÑO, MI MORITA', cae: 'luz', guia: 'estrella', esc: 'noche', mus: 'anio', papel: '#f8f5ee', a: ['#f7ebc8', '#e4dcf5'], acento: '#96701c', flor: ['#a8741a', '#e0a63a', '#ffd66b', '#fff0b8'], cielo: ['#14194d', '#5a4a94'] },
  reyes: { n: 'Día de Reyes', art: 'Reyes en tu cuartito', saludo: 'FELIZ DÍA DE REYES, MI MORITA', cae: 'luz', guia: 'estrella', esc: 'noche', mus: 'caja', papel: '#f7f4f0', a: ['#f4e3c4', '#d9e2f6'], acento: '#6c4fa0', flor: ['#6d3f9a', '#9b6fc9', '#c3a0e6', '#e6d5f7'], cielo: ['#151d56', '#465aa6'] },
  invierno: { n: 'Invierno', art: 'Invierno en tu cuartito', saludo: 'ABRÍGATE, MI MORITA', cae: 'nieve', guia: 'copo', esc: 'viento', mus: 'caja', papel: '#f3f5f9', a: ['#dce8f6', '#ece4f6'], acento: '#4b6ba8', flor: ['#4f74b8', '#83a6dd', '#b3cdf0', '#e2eefb'], cielo: ['#5d82c0', '#d8e4f2'] },
  amor: { n: 'San Valentín', art: 'San Valentín en tu cuartito', saludo: 'TE AMO, MI MORITA', cae: 'corazon', guia: 'corazon', esc: 'medusas', mus: 'vals', papel: '#fcf3f4', a: ['#fbd5df', '#f3dcf3'], acento: '#c23a68', flor: ['#a81f4e', '#dc4577', '#ff7ba8', '#ffc0d4'], cielo: ['#c86a9c', '#ffd9d2'] },
  primavera: { n: 'Primavera', art: 'Primavera en tu cuartito', saludo: 'FELIZ PRIMAVERA, MI MORITA', cae: 'jacaranda', guia: 'flor', esc: 'pajaros', mus: 'caja', papel: '#f8f5f9', a: ['#e6dcf7', '#dcefdc'], acento: '#7a55b0', flor: ['#c22f68', '#ef5e94', '#ff8db4', '#ffb7ce'], cielo: ['#7fb4ea', '#e6f2fb'] },
  amarillas: { n: 'Flores amarillas', art: 'Flores amarillas en tu cuartito', saludo: 'FLORES AMARILLAS PARA TI, MORITA', cae: 'amarillo', guia: 'girasol', esc: 'pajaros', mus: 'vals', papel: '#fbf7ea', a: ['#fdeeb4', '#fbe0c4'], acento: '#9a6a08', flor: ['#c98310', '#f2ab24', '#ffc93f', '#ffe48f'], cielo: ['#8ec1ec', '#fff1c4'] },
  lluvias: { n: 'Lluvias', art: 'Tarde de lluvia en tu cuartito', saludo: 'TARDE DE LLUVIA, MI MORITA', cae: 'lluvia', guia: 'gota', esc: 'lluvia', mus: 'caja', papel: '#f2f6f6', a: ['#d4e8ea', '#dfe2f5'], acento: '#31737c', flor: ['#c22f68', '#ef5e94', '#ff8db4', '#ffb7ce'], cielo: ['#5b7796', '#b9cbd6'] },
  patrias: { n: 'Fiestas patrias', art: 'Fiestas patrias en tu cuartito', saludo: '¡VIVA MÉXICO, MORITA!', cae: 'confeti', guia: 'papel', esc: 'noche', mus: 'marimba', papel: '#f8f6f0', a: ['#d3ead6', '#f8d6d6'], acento: '#1d7a4a', flor: ['#a11f35', '#d23a4c', '#ec6f74', '#f9b4ae'], cielo: ['#1b2560', '#7a5a98'] },
  otono: { n: 'Otoño', art: 'Otoño en tu cuartito', saludo: 'FELIZ OTOÑO, MI MORITA', cae: 'hoja', guia: 'hoja', esc: 'hojas', mus: 'caja', papel: '#f9f4ec', a: ['#f6dfc2', '#f3d5c8'], acento: '#a3521f', flor: ['#a8431a', '#d9702c', '#f09a4a', '#ffcb8a'], cielo: ['#e0935e', '#ffe3b8'] },
  nuestro: { n: 'Nuestro día', art: 'Nuestro día en tu cuartito', saludo: 'HOY ES NUESTRO DÍA, MORITA', cae: 'petalo', guia: 'corazon', esc: 'medusas', mus: 'vals', papel: '#fcf4f3', a: ['#fbd8e0', '#fdeec0'], acento: '#c23a68', flor: ['#c22f68', '#ef5e94', '#ff8db4', '#ffb7ce'], cielo: ['#3a3f92', '#f0a3b8'] },
  muertos: { n: 'Día de Muertos', art: 'Día de Muertos en tu cuartito', saludo: 'NOCHE DE CEMPASÚCHIL, MORITA', cae: 'cempa', guia: 'papel', esc: 'grillos', mus: 'marimbaLenta', papel: '#faf4ea', a: ['#fcdcae', '#e6d2ee'], acento: '#a84f0a', flor: ['#c25a08', '#ee8412', '#ffa92e', '#ffcf6b'], cielo: ['#2a1c52', '#a8527c'] },
};
// [desde, hasta, temporada] en mes*100+día. Gana la primera que coincida.
const FECHAS_TEMP = [[1009, 1009, 'nuestro'], [319, 322, 'amarillas'], [917, 922, 'amarillas'], [1201, 1230, 'navidad'], [1231, 1231, 'anio'], [101, 104, 'anio'], [105, 106, 'reyes'], [107, 206, 'invierno'], [207, 214, 'amor'], [215, 229, 'invierno'], [301, 531, 'primavera'], [601, 912, 'lluvias'], [913, 916, 'patrias'], [923, 1024, 'otono'], [1025, 1102, 'muertos'], [1103, 1130, 'otono']];
const hoyMX = (ms = Date.now()) => { const d = new Date(ms - 6 * 36e5); return [d.getUTCFullYear(), (d.getUTCMonth() + 1) * 100 + d.getUTCDate()]; };
const temporadaDe = ms => { const q = hoyMX(ms)[1]; return (FECHAS_TEMP.find(([a, b]) => q >= a && q <= b) || [0, 0, 'primavera'])[2]; };
const pedida = window.TODO_ABIERTO && new URLSearchParams(location.search).get('temporada');
const temporada = () => TEMPORADAS[pedida] ? pedida : temporadaDe();
// Las cositas de cada temporada se desbloquean un mes antes de que empiece, y ya no se van.
const DESDE_TEMP = Date.UTC(2026, 11, 24, 12);
const ahoraTemp = () => { let t = Date.now(); if (TEMPORADAS[pedida]) for (let i = 0; i < 400 && temporadaDe(t) !== pedida; i++) t += 864e5; return t; };
const temporadasLlegadas = () => { const f = new Date(ahoraTemp() - 6 * 36e5), n = new Date(Date.UTC(f.getUTCFullYear(), f.getUTCMonth() + 2, 0)).getUTCDate(), tope = Date.UTC(f.getUTCFullYear(), f.getUTCMonth() + 1, Math.min(n, f.getUTCDate()), 23), V = new Set(); for (let t = Math.min(DESDE_TEMP, tope - 1), i = 0; t <= tope && i < 460; t += 864e5, i++) V.add(temporadaDe(t)); return [...V]; };
function vistete() { const T = TEMPORADAS[temporada()], s = document.documentElement.style; s.setProperty('--papel', T.papel); s.setProperty('--ta', T.a[0]); s.setProperty('--tb', T.a[1]); s.setProperty('--acento', T.acento); return T; }
vistete();

/* ── Lo que cae: nieve, pétalos, hojas, lluvia… siempre poquito y lento ── */
function Cae({ tipo }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current, c = cv.getContext('2d'); let raf, w = 0, h = 0, ult = performance.now(), P = [];
    const COL = { nieve: ['#ffffff', '#e8f0ff'], luz: ['#ffe48f', '#fff6cf', '#ffd66b'], corazon: ['#ff8db4', '#ffc0d4', '#f0699b'], jacaranda: ['#a98be0', '#c9b3f2', '#8f6fd6'], amarillo: ['#ffd23f', '#ffe48f', '#f9bd4a'], lluvia: ['#cfe4f5'], confeti: ['#3f9d62', '#fff6e4', '#d23a4c'], hoja: ['#d9702c', '#f0a24a', '#b5532a', '#e8c04f'], petalo: ['#ff8db4', '#ffb7ce', '#ffd66b'], cempa: ['#ffa92e', '#ee8412', '#ffc95c'] }[tipo];
    const nace = y => ({ x: rnd(-10, w + 10), y: y ?? -12, r: rnd(.6, 1.2), a: rnd(TAU), va: rnd(-.7, .7), v: rnd(.7, 1.25), f: rnd(TAU), c: pick(COL) });
    const mide = () => { const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!W || (W === w && H === h)) return; w = W; h = H; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0); P = Array.from({ length: Math.round((tipo === 'lluvia' ? 34 : tipo === 'nieve' ? 30 : 15) * (S.calma ? .4 : 1)) }, () => nace(rnd(h))); };
    const ro = new ResizeObserver(mide); ro.observe(cv); mide();
    const loop = now => {
      const dt = Math.min(.05, (now - ult) / 1000) * (S.calma ? .35 : 1); ult = now; c.clearRect(0, 0, w, h);
      P.forEach((p, i) => {
        const sube = tipo === 'luz'; p.f += dt; p.a += p.va * dt; p.y += dt * p.v * (tipo === 'lluvia' ? 210 : sube ? -11 : tipo === 'nieve' ? 20 : 26); p.x += Math.sin(p.f * .9) * dt * (tipo === 'lluvia' ? 0 : 13);
        if (p.y > h + 14) P[i] = nace(); if (p.y < -14 && sube) P[i] = nace(h + 10);
        c.save(); c.translate(p.x, p.y); c.fillStyle = c.strokeStyle = p.c; const r = p.r;
        if (tipo === 'lluvia') { c.globalAlpha = .4; c.lineWidth = 1.3; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(-1, 11 * r); c.stroke(); }
        else if (tipo === 'nieve') { c.globalAlpha = .75; c.beginPath(); c.arc(0, 0, 2.3 * r, 0, TAU); c.fill(); }
        else if (sube) { const g = .35 + .35 * Math.sin(p.f * 1.3); c.globalAlpha = g * .3; c.beginPath(); c.arc(0, 0, 6 * r, 0, TAU); c.fill(); c.globalAlpha = g + .15; c.beginPath(); c.arc(0, 0, 1.7 * r, 0, TAU); c.fill(); }
        else { c.globalAlpha = .88; c.rotate(p.a); c.scale(r, r * (.55 + .45 * Math.abs(Math.sin(p.f)))); c.beginPath();
          if (tipo === 'corazon') { c.moveTo(0, 5); c.bezierCurveTo(-9, -1, -5, -8, 0, -3); c.bezierCurveTo(5, -8, 9, -1, 0, 5); }
          else if (tipo === 'confeti') c.rect(-3, -4, 6, 8);
          else if (tipo === 'hoja') { c.moveTo(0, -8); c.quadraticCurveTo(8, -1, 0, 8); c.quadraticCurveTo(-8, -1, 0, -8); }
          else { c.moveTo(0, 6); c.bezierCurveTo(-6, 1, -5, -6, 0, -5); c.bezierCurveTo(5, -6, 6, 1, 0, 6); } c.fill(); }
        c.restore();
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop); return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [tipo]);
  return html`<canvas ref=${ref} className="cae11" aria-hidden="true"></canvas>`;
}
const florcita = (x, y, r, c, c2 = '#ffd66b', n = 6) => Array.from({ length: n }, (_, i) => `<ellipse cx="0" cy="${-r * .62}" rx="${r * .34}" ry="${r * .5}" fill="${c}" transform="translate(${x} ${y}) rotate(${i * 360 / n})"/>`).join('') + `<circle cx="${x}" cy="${y}" r="${r * .3}" fill="${c2}"/>`;
const corazoncito = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0 9C-16 -1 -9 -13 0 -5C9 -13 16 -1 0 9Z" fill="${c}"/>`;
const estrellita = (x, y, r, c) => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0 -10L3 -3.500L10 -3L4.600 1.600L6.200 8.600L0 4.800L-6.200 8.600L-4.600 1.600L-10 -3L-3 -3.500Z" fill="${c}"/>`;
const papelPicado = (x, y, w, h, c) => `<path d="M${x} ${y}H${x + w}V${y + h - 5}l${-w / 8} 5l${-w / 8} -5l${-w / 8} 5l${-w / 8} -5l${-w / 8} 5l${-w / 8} -5l${-w / 8} 5l${-w / 8} -5Z" fill="${c}"/><g fill="#1b1a45" opacity=".32"><circle cx="${x + w / 2}" cy="${y + h * .42}" r="${w * .15}"/><circle cx="${x + w * .2}" cy="${y + h * .26}" r="${w * .06}"/><circle cx="${x + w * .8}" cy="${y + h * .26}" r="${w * .06}"/><circle cx="${x + w * .2}" cy="${y + h * .62}" r="${w * .06}"/><circle cx="${x + w * .8}" cy="${y + h * .62}" r="${w * .06}"/></g>`;
// Guirnalda de la temporada, de x0 a x1 colgando desde y
function guirnalda(tipo, x0, x1, y, cuelga = 16, paso = 34) {
  const n = Math.round((x1 - x0) / paso), COL = { foco: ['#ffd66b', '#e25560', '#7fcf9a', '#8fc0f5'], papel: temporada() === 'muertos' ? ['#ee8412', '#8f4fc0', '#e0407d', '#ffc93f'] : ['#3f9d62', '#fff6e4', '#d23a4c'], hoja: ['#d9702c', '#f0a24a', '#b5532a'], flor: ['#ff8db4', '#c9b3f2', '#ffd66b'], corazon: ['#ff8db4', '#e0407d', '#ffc0d4'], estrella: ['#ffd66b', '#fff0b8'], copo: ['#ffffff', '#cfe0f7'], gota: ['#a9d3ea', '#7fb4d8'], girasol: ['#ffc93f', '#ffd96b'] }[tipo];
  const Y = u => y + cuelga * 4 * u * (1 - u); let s = `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + cuelga * 2} ${x1} ${y}" fill="none" stroke="#3a3560" stroke-width="1.500" opacity=".7"/>`;
  for (let i = 0; i < n; i++) { const u = (i + .5) / n, x = x0 + (x1 - x0) * u, b = Y(u), c = COL[i % COL.length];
    s += tipo === 'foco' ? `<circle cx="${x}" cy="${b + 7}" r="11" fill="${c}" opacity=".22"/><path d="M${x - 2} ${b}h4v3h-4Z" fill="#3a3560"/><ellipse cx="${x}" cy="${b + 8}" rx="4" ry="6" fill="${c}"/>` : tipo === 'papel' ? papelPicado(x - 13, b, 26, 24, c) : tipo === 'corazon' ? corazoncito(x, b + 8, 8, c) : tipo === 'estrella' ? estrellita(x, b + 8, 8, c) : tipo === 'copo' ? `<g stroke="${c}" stroke-width="1.800" stroke-linecap="round" transform="translate(${x} ${b + 9})"><path d="M0 -7V7M-6 -3.500L6 3.500M-6 3.500L6 -3.500"/></g>` : tipo === 'gota' ? `<path d="M${x} ${b + 1}C${x + 7} ${b + 10} ${x + 4} ${b + 16} ${x} ${b + 16}S${x - 7} ${b + 10} ${x} ${b + 1}Z" fill="${c}"/>` : tipo === 'hoja' ? `<path d="M${x} ${b}Q${x + 9} ${b + 8} ${x} ${b + 18}Q${x - 9} ${b + 8} ${x} ${b}Z" fill="${c}"/>` : florcita(x, b + 7, 9, c, tipo === 'girasol' ? '#7a4a22' : '#fff6cf', tipo === 'girasol' ? 9 : 6); }
  return s;
}

/* ── Sonido ambiental y musiquita ── */
{ const { grano, gota, ruido, vaiven, cose, nivel, ra, rlog } = ASMR.util, R = Math.random;
  const olas = (d, sr, hz, min, fase) => { const N = d.length, k = Math.max(1, Math.round(hz * N / sr)); for (let i = 0; i < N; i++) d[i] *= min + (1 - min) * Math.pow(.5 + .5 * Math.sin(i / N * k * TAU + fase), 1.7); };
  ASMR.receta('ambLluvia', [7, (L, sr) => { L.forEach(d => { ruido(d, sr, 350, 2100, 1); nivel([d], .34); for (let i = 0; i < 260; i++) gota(d, R() * d.length | 0, rlog(420, 1500), ra(.015, .05), R() ** 3 * .4, .3, sr, 1); cose(d, sr); }); nivel(L, .6); }]);
  ASMR.receta('ambFuego', [9, (L, sr) => { L.forEach(d => { ruido(d, sr, 50, 330, 1); vaiven(d, sr, 2.2, .45); nivel([d], .42); cose(d, sr); }); for (let k = 0; k < 30; k++) { const p = R() * L[0].length | 0, v = R() ** 2.2, l = R(); for (let j = 0, n = ra(2, 7); j < n; j++) L.forEach((d, c) => grano(d, p + ra(0, .05) * sr | 0, rlog(500, 2100), ra(.001, .005), v * .6 * (c ? l : 1 - l), sr)); } nivel(L, .6); }]);
  ASMR.receta('ambMar', [14, (L, sr) => { L.forEach((d, c) => { ruido(d, sr, 110, 950, 1); olas(d, sr, 2 / 14, .1, c * .5); cose(d, sr); }); nivel(L, .6); }]);
  ASMR.receta('ambViento', [11, (L, sr) => { L.forEach((d, c) => { ruido(d, sr, 90, 480, 1); olas(d, sr, 2 / 11, .3, c); vaiven(d, sr, .8, .6); cose(d, sr); }); nivel(L, .55); }]);
  ASMR.receta('ambHojas', [8, (L, sr) => { L.forEach((d, c) => { ruido(d, sr, 500, 2600, 1); vaiven(d, sr, 5, .1); olas(d, sr, 2 / 8, .06, c * .7); nivel([d], .4); for (let i = 0; i < 50; i++) grano(d, R() * d.length | 0, rlog(900, 2600), ra(.0006, .002), R() ** 2 * .22, sr); cose(d, sr); }); nivel(L, .5); }]);
  // Grillos lejanos: tres pulsitos y descanso
  ASMR.receta('ambGrillos', [8, (L, sr) => { L.forEach((d, c) => { ruido(d, sr, 90, 380, 1); nivel([d], .28); for (let t = c * .45; t < 7.4; t += ra(1, 1.7)) for (let j = 0; j < 3; j++) { const p = (t + j * .075) * sr | 0, n = .05 * sr | 0, f = c ? 2550 : 2420; for (let i = 0; i < n; i++) if (p + i < d.length) d[p + i] += Math.sin(TAU * f * i / sr) * Math.sin(i / n * Math.PI) ** 2 * .13; } cose(d, sr); }); nivel(L, .5); }]);
  // Pajaritos lejanos y contentos
  ASMR.receta('ambPajaros', [12, (L, sr) => { L.forEach(d => { ruido(d, sr, 120, 600, 1); vaiven(d, sr, .7, .4); nivel([d], .2); cose(d, sr); }); for (let k = 0; k < 7; k++) { let t = ra(.2, 10.5); const f0 = ra(1700, 2500), l = R(), a = ra(.05, .13); for (let j = 0, m = ra(2, 5); j < m; j++) { const n = ra(.07, .13) * sr | 0, p = t * sr | 0, df = ra(-.16, .2); let f = 0; for (let i = 0; i < n; i++) { const u = i / n; f += TAU * f0 * (1 + df * Math.sin(u * Math.PI)) / sr; const v = Math.sin(f) * Math.sin(u * Math.PI) ** 2 * a; if (p + i < L[0].length) { L[0][p + i] += v * (1 - l * .8); L[1][p + i] += v * (.2 + l * .8); } } t += ra(.14, .24); } } nivel(L, .5); }]);
}
const ESCENAS = {
  medusas: { n: 'Medusas', c: [['hondo', .24]], gota: 1 }, lluvia: { n: 'Lluvia', c: [['ambLluvia', .2]] }, chimenea: { n: 'Chimenea', c: [['ambFuego', .3]] }, mar: { n: 'Mar', c: [['ambMar', .26]] },
  grillos: { n: 'Noche con grillos', c: [['ambGrillos', .2]] }, pajaros: { n: 'Pajaritos', c: [['ambPajaros', .2]] }, viento: { n: 'Viento suave', c: [['ambViento', .24]] }, hojas: { n: 'Hojas secas', c: [['ambHojas', .15], ['ambViento', .12]] }, noche: { n: 'Noche', c: [['ambViento', .14], ['ambGrillos', .08]] }, nada: { n: 'Silencio', c: [] },
};
const Ambiente = (() => {
  // Melodías de dominio público, muy despacito. [nota midi, tiempos]
  const nocheA = [[67, 3], [69, 1], [67, 2], [64, 6]], nocheB = [[69, 4], [69, 2], [72, 3], [71, 1], [69, 2], [67, 3], [69, 1], [67, 2], [64, 6]];
  const MEL = {
    noche: { t: .46, comp: 6, ac: [48, 48, 48, 48, 43, 43, 48, 48, 53, 53, 48, 48, 53, 53, 48, 48, 43, 43, 48, 48, 48, 43, 48, 48], n: [...nocheA, ...nocheA, [74, 4], [74, 2], [71, 6], [72, 4], [72, 2], [67, 6], ...nocheB, ...nocheB, [74, 4], [74, 2], [77, 3], [74, 1], [71, 2], [72, 6], [76, 6], [72, 3], [67, 1], [64, 2], [67, 3], [65, 1], [62, 2], [60, 12]] },
    anio: { t: .72, comp: 4, ini: 1, ac: [53, 48, 53, 46, 53, 48, 46, 53, 53, 48, 53, 46, 53, 48, 46, 53], n: [[60, 1], [65, 1.5], [65, .5], [65, 1], [69, 1], [67, 1.5], [65, .5], [67, 1], [69, 1], [65, 1.5], [65, .5], [69, 1], [72, 1], [74, 3], [74, 1], [72, 1.5], [69, .5], [69, 1], [65, 1], [67, 1.5], [65, .5], [67, 1], [69, 1], [65, 1.5], [62, .5], [62, 1], [60, 1], [65, 3]] },
  };
  // Musiquita inventada al momento: acordes largos y notas sueltas de la misma escala, para que nunca choque
  const GEN = {
    caja: { p: 1.05, k: 4, ac: [[48, 55, 64], [45, 52, 60], [41, 48, 57], [43, 50, 59]], e: [72, 74, 76, 79, 81, 84], pr: .42, tim: 'caja' },
    vals: { p: .74, k: 6, ac: [[41, 48, 57], [38, 45, 53], [46, 53, 62], [48, 55, 64]], e: [65, 67, 69, 72, 74, 77, 79], pr: .44, tim: 'caja' },
    marimba: { p: .42, k: 8, ac: [[43, 50, 59], [48, 55, 64], [38, 45, 54], [43, 50, 59]], e: [67, 69, 71, 74, 76, 79], pr: .5, tim: 'marimba' },
    marimbaLenta: { p: .62, k: 6, ac: [[45, 52, 60], [41, 48, 57], [38, 45, 53], [40, 47, 56]], e: [69, 72, 74, 76, 81], pr: .42, tim: 'marimba' },
  };
  const MUS = .4; // la musiquita siempre por debajo
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  let act = null, reloj = 0, adios = 0, meta = null, B = null;
  const nota = (m, t, tim, v, dur = 4) => {
    const { AC } = B, g = AC.createGain(); g.connect(act.mus); const P = tim === 'pad' ? [[1, 1, 0], [1.004, .6, 0], [2, .1, 0]] : tim === 'marimba' ? [[1, 1, .55], [3.98, .16, .09]] : [[1, 1, 1.5], [2, .13, .8], [3.01, .07, .4]];
    for (const [k, a, tau] of P) { const o = AC.createOscillator(), q = AC.createGain(); o.type = 'sine'; o.frequency.value = hz(m) * k; q.gain.setValueAtTime(0, t); o.connect(q).connect(g); o.start(t);
      if (tim === 'pad') { q.gain.linearRampToValueAtTime(a * v, t + dur * .35); q.gain.setValueAtTime(a * v, t + dur * .65); q.gain.linearRampToValueAtTime(0, t + dur * 1.25); o.stop(t + dur * 1.3); }
      else { q.gain.linearRampToValueAtTime(a * v, t + .012); q.gain.setTargetAtTime(0, t + .012, tau / 2.2); o.stop(t + tau * 3.5); } }
  };
  // Escribe el siguiente pedacito de música cuando ya casi se acaba el anterior
  function compone() {
    const a = act, M = MEL[a.m], G = GEN[a.m]; if (a.sig < B.AC.currentTime) a.sig = B.AC.currentTime + .6;
    if (M && a.turno % 2 === 0) { let x = 0; for (const [m, l] of M.n) { nota(m + 12, a.sig + x * M.t, 'caja', .11 * ASMR.util.ra(.85, 1.05)); x += l; } const c = M.comp * M.t; M.ac.forEach((m, i) => { const t = a.sig + (M.ini || 0) * M.t + i * c; if (t < a.sig + x * M.t) [m, m + 7].forEach(q => nota(q, t, 'pad', .06, c)); }); a.sig += x * M.t + 5; }
    else { const g = G || GEN.caja; let ult = pick(g.e); for (const ac of g.ac) { const c = g.p * g.k; ac.forEach(m => nota(m, a.sig, 'pad', .055, c)); for (let i = 0; i < g.k; i++) if (Math.random() < (i ? g.pr : .75)) { const cerca = g.e.filter(e => Math.abs(e - ult) <= 5); ult = pick(cerca); nota(ult , a.sig + i * g.p + rnd(0, .02), g.tim, .1 * rnd(.6, 1)); } a.sig += c; } a.sig += 1.5; }
    a.turno++;
  }
  function tic() {
    if (!act || !S.sonido || B.AC.state !== 'running') return;
    if (act.m && B.AC.currentTime > act.sig - 2) compone();
    if (act.gota && B.AC.currentTime > act.prox) { act.prox = B.AC.currentTime + rnd(3, 8); ASMR.gota(rnd(-.7, .7), rnd(1.3, 1.9), rnd(.05, .11) * act.nivel); }
  }
  function baja(G, L, s = 1.1) { const t = B.AC.currentTime; for (const g of G) g.gain.setTargetAtTime(0, t, s / 3); L.forEach(x => { try { x.stop(t + s * 2); } catch {} }); setTimeout(() => G.forEach(g => g.disconnect()), s * 2200); }
  const apaga = a => baja([a.amb, a.mus], a.L);
  function arranca() {
    if (!meta || !S.sonido) return; clearTimeout(adios); B = ASMR.bus(); if (!B) return;
    const [esc, m, nivel] = meta; if (act && act.esc === esc && act.m === m) { act.nivel = nivel; act.amb.gain.setTargetAtTime(nivel, B.AC.currentTime, .6); act.mus.gain.setTargetAtTime(nivel * MUS, B.AC.currentTime, .6); return; }
    if (act && act.esc === esc) { act.mus.gain.setTargetAtTime(0, B.AC.currentTime, .3); const viejo = act.mus; setTimeout(() => viejo.disconnect(), 1600); act.m = m; act.mus = canalMusica(nivel); act.sig = B.AC.currentTime + .5; act.turno = 0; return; }
    // Si solo cambia el fondo, la música sigue donde iba
    const { AC } = B, t = AC.currentTime, amb = AC.createGain(); amb.gain.value = 0; amb.gain.setTargetAtTime(nivel, t, 1); amb.connect(B.salida);
    if (act && act.m === m) { baja([act.amb], act.L); Object.assign(act, { esc, nivel, amb, L: [], gota: ESCENAS[esc].gota, prox: t + 3 }); }
    else { if (act) apaga(act); act = { esc, m, nivel, amb, mus: canalMusica(nivel), L: [], sig: t + 1.6, turno: 0, gota: ESCENAS[esc].gota, prox: t + 3 }; }
    const yo = act;
    ESCENAS[esc].c.forEach(([n, v], i) => setTimeout(() => { if (act !== yo || yo.amb !== amb) return; const s = AC.createBufferSource(), g = AC.createGain(), b = B.bufer(n); s.buffer = b; s.loop = true; g.gain.value = v * 2.1; s.connect(g).connect(amb); s.start(0, Math.random() * b.duration); yo.L.push(s); }, 80 + i * 160));
    if (!reloj) reloj = setInterval(tic, 400);
  }
  function canalMusica(nivel) { const g = B.AC.createGain(), h = B.AC.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(nivel * MUS, B.AC.currentTime, .5); g.connect(B.salida); h.gain.value = .35; g.connect(h).connect(B.jardin); return g; }
  addEventListener('sonido', arranca);
  document.addEventListener('visibilitychange', () => { if (document.hidden) callar(); else if (S.sonido) ASMR.prende(); });
  return {
    pon(esc, m, nivel = 1) { meta = [esc, m, nivel]; arranca(); },
    fin() { meta = null; clearTimeout(adios); adios = setTimeout(() => { if (act && !meta) { apaga(act); act = null; } clearInterval(reloj); reloj = 0; if (meta) reloj = setInterval(tic, 400); }, 150); },
    estado: () => act && { esc: act.esc, m: act.m, nivel: act.nivel, sig: act.sig, capas: act.L.length },
  };
})();
