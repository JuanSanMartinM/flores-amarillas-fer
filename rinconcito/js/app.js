// Inicio, navegación, ajustes y salida
const svgF = (fondo, d) => `<rect width="100" height="100" fill="${fondo}"/>${d}`;
const JUEGOS = {
  squishy: { n: 'Squishies', C: Squishy, i: svgF('#5b8de0', '<ellipse cx="52" cy="84" rx="30" ry="5" fill="#2f59ad"/><path d="M50 80C44 80 14 58 14 36C14 22 26 16 34 16C42 16 48 20 50 26C52 20 58 16 66 16C74 16 86 22 86 36C86 58 56 80 50 80Z" fill="#ff7ba8"/><path d="M50 80C66 74 86 56 86 36C86 28 82 22 77 19C82 44 66 66 40 74C44 78 48 80 50 80Z" fill="#d63f7a"/><ellipse cx="28" cy="28" rx="7" ry="4" fill="#fff" transform="rotate(-40 28 28)"/><g fill="#3b2038"><circle cx="38" cy="43" r="3.500"/><circle cx="62" cy="43" r="3.500"/></g><path d="M45 49Q47 53 50 49Q53 53 55 49" fill="none" stroke="#3b2038" stroke-width="2" stroke-linecap="round"/>') },
  burbujas: { n: 'Burbujitas', C: Burbujas, i: svgF('#3f6fd0', [[22, 24], [54, 24], [86, 24], [6, 51], [38, 51], [70, 51], [22, 78], [54, 78], [86, 78]].map(([x, y], i) => i === 4 || i === 8 ? `<circle cx="${x}" cy="${y}" r="13" fill="#2b529f"/><path d="M${x - 6} ${y}Q${x} ${y - 8} ${x + 6} ${y}" fill="none" stroke="#9dc3f7" stroke-width="2"/>` : `<circle cx="${x + 1}" cy="${y + 2}" r="14" fill="#2b529f"/><circle cx="${x}" cy="${y}" r="14" fill="${['#ff9dbf', '#9dc3f7', '#ffd66b'][i % 3]}"/><ellipse cx="${x - 5}" cy="${y - 6}" rx="3.500" ry="2" fill="#fff"/>`).join('')) },
  arena: { n: 'Arena', C: Arena, i: svgF('#f0c474', [40, 31, 22, 13, 5].map(r => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#cf964a" stroke-width="4"/><circle cx="51" cy="52.500" r="${r}" fill="none" stroke="#ffe6b0" stroke-width="2"/>`).join('')) },
  estrellas: { n: 'Estrellitas', C: Estrellas, i: svgF('#101d52', '<path d="M18 70L36 38L58 52L80 22M58 52L70 80" stroke="#ffe9a6" stroke-width="2" fill="none"/>' + [[18, 70, 5], [36, 38, 6], [58, 52, 5], [80, 22, 7], [70, 80, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r * 1.9}" fill="#ffd66b" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffd66b"/>`).join('')) },
  estanque: { n: 'Estanque', C: Estanque, i: svgF('#7fa39b', [40, 28, 16, 6].map((r, i) => `<ellipse cx="52" cy="54" rx="${r}" ry="${r * .8}" fill="none" stroke="#e4efe6" stroke-width="${2 + i * .5}" opacity="${.45 + i * .18}"/>`).join('') + gira(10, '<ellipse cx="0" cy="-10" rx="4" ry="8"/>', 22, 24).map(s => s.replace('/>', ' fill="#ff8db4"/>')).join('') + '<circle cx="22" cy="24" r="5" fill="#ffd66b"/>') },
  medusas: { n: 'Medusas', C: Medusas, i: svgF('#1c3f93', '<g fill="none" stroke="#ffc6da" stroke-width="3" stroke-linecap="round"><path d="M34 50Q28 66 35 84M44 50Q50 68 43 90M56 50Q50 68 57 90M66 50Q72 66 65 84"/></g><path d="M22 52C20 8 80 8 78 52Q71 60 64 52Q57 60 50 52Q43 60 36 52Q29 60 22 52Z" fill="#f0699b"/><path d="M28 44C28 22 44 18 52 20C40 24 36 34 34 46Z" fill="#ffc6da"/><g fill="#43295e"><circle cx="42" cy="40" r="2.500"/><circle cx="58" cy="40" r="2.500"/></g>') },
  colorear: { n: 'Colorear', C: Colorear, i: svgF('#fffaf0', '<g stroke="#3a3560" stroke-width="2">' + gira(9, '<path d="M0 0C-10 -16 -8 -34 0 -38C8 -34 10 -16 0 0Z"/>', 50, 50).map((s, i) => s.replace('/>', ` fill="${i < 5 ? '#ff8db4' : '#fffaf0'}"/>`)).join('') + '<circle cx="50" cy="50" r="11" fill="#e09a2f"/></g>') },
  cuarto: { n: 'Mi cuartito', C: Cuarto, i: svgF('#a9cff5', `<path d="M0 74H100V100H0Z" fill="#d9a06b"/><g transform="translate(24 30) scale(.42)">${COSAS.ventana.d}</g><g transform="translate(56 66) scale(.5)">${COSAS.cama.d}</g>`) },
  coquito: { n: 'Coquito', C: Coquito, bloq: coquitoAbierto, i: '<image href="img/coquito.jpg" width="100" height="100" preserveAspectRatio="xMidYMid slice"/>' },
  mensaje: { n: 'Un mensajito', C: Mensaje, i: svgF('#e0407d', '<path d="M14 28H86V76H14Z" fill="#fff6e4"/><path d="M14 28L50 56L86 28Z" fill="#ffd3e0"/><path d="M50 66C46 66 36 58 36 51C36 43 47 43 50 49C53 43 64 43 64 51C64 58 54 66 50 66Z" fill="#e0407d"/>') },
};
const SECCIONES = [
  ['s1', 'Aplasta y juega', 'Squishies, burbujitas y arena.', ['squishy', 'burbujas', 'arena']],
  ['s2', 'Mundo mágico', 'Estrellas, agua y medusas.', ['estrellas', 'estanque', 'medusas']],
  ['s3 par', 'Crear', 'Pintar y decorar.', ['colorear', 'cuarto']],
  ['s4 par', 'Un poquito de amor', 'Coquito y algo escrito para ti.', ['coquito', 'mensaje']],
];
const ATAJOS = [['Estoy cansadita', 'medusas'], ['Tengo muchas cosas en la cabeza', 'arena'], ['Quiero distraerme', 'burbujas'], ['Solamente quiero jugar', 'squishy']];

function Mensaje() {
  const [i, setI] = useState(-1);
  return html`<div className="zona"><div className="carta">${i < 0 ? html`<button className="sobre" aria-label="Abrir el sobre" onClick=${() => { setI(0); ASMR.toca('hoja', { vol: .16, vel: .8 }); vibra(10); }}><svg viewBox="0 0 300 210"><rect y="8" width="300" height="202" rx="14" fill="#f3a9c0"/><rect width="300" height="200" rx="14" fill="#fff6e4"/><path d="M4 196L120 96H180L296 196Z" fill="#ffe7cf"/><path d="M6 4H294L164 118Q150 130 136 118Z" fill="#ffc2d5"/><path d="M150 142C142 142 116 124 116 106C116 86 142 86 150 101C158 86 184 86 184 106C184 124 158 142 150 142Z" fill="#e0407d"/></svg></button><h2>Para Fer</h2><span>Ábrelo cuando quieras</span>` : html`<div key=${i} className="papel">${MENSAJES[i]}</div>${MENSAJES.length > 1 && html`<button className="pill" onClick=${() => setI((i + 1) % MENSAJES.length)}>Otro mensajito</button>`}<button className="pill" onClick=${() => setI(-1)}>Guardar en el sobre</button>`}</div></div>`;
}
function Portada() {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current; let raf, ancho = 0;
    const pinta = () => {
      const w = cv.clientWidth, h = cv.clientHeight; if (!w || w === ancho) return; ancho = w; cancelAnimationFrame(raf);
      const d = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d'); cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      const m = Math.min(w, h * 1.5), colina = x => h * .7 + Math.sin(x / w * 5) * h * .05;
      const paso = cielo(c, w, h, { colina, luces: [{ x: w * .16, y: h * .3, r: m * .1 }, { x: w * .46, y: h * .15, r: m * .055 }, { x: w * .87, y: h * .42, r: m * .075 }, { x: w * .05, y: h * .6, r: m * .04 }], remolinos: [{ x: w * .5, y: h * .43, r: m * .19, g: 1 }, { x: w * .72, y: h * .3, r: m * .11, g: -1 }] });
      const flores = () => { const F = [[.1, .86, .12], [.9, .84, .13], [.32, .8, .1], [.7, .78, .095], [.5, .9, .16]]; c.lineCap = 'round'; for (const [x, y, r] of F) { c.strokeStyle = '#2b7473'; c.lineWidth = m * .014; c.beginPath(); c.moveTo(x * w, y * h); c.quadraticCurveTo(x * w + 6, h * .95, x * w - 4, h + 20); c.stroke(); } for (const [x, y, r] of F) gerbera(c, x * w, y * h, r * m); };
      const loop = () => { const fin = paso(S.calma ? 1e9 : 900); if (fin) flores(); else raf = requestAnimationFrame(loop); }; loop();
    };
    const ro = new ResizeObserver(pinta); ro.observe(cv); return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);
  return html`<canvas ref=${ref} role="img" aria-label="Cielo de noche pintado con remolinos sobre un campo de gerberas rosas"></canvas>`;
}
// Prender y apagar el sonido desde cualquier lado
const alSonar = () => { if (S.sonido) { ASMR.prende(); ASMR.gota(0, 1.1); } else callar(); dispatchEvent(new Event('sonido')); };
const usaSonido = () => { const [on, setOn] = useState(S.sonido); useEffect(() => { const f = () => setOn(S.sonido); addEventListener('sonido', f); return () => removeEventListener('sonido', f); }, []); return [on, () => { S.sonido = !S.sonido; guarda.pon('ajustes', S); alSonar(); }]; };
const Bocina = ({ on }) => html`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9.500H7.500L12 5.500V18.500L7.500 14.500H4Z" fill="currentColor"/>${on ? html`<path d="M15.500 9Q17.500 12 15.500 15M18.300 6.500Q22 12 18.300 17.500"/>` : html`<path d="M16 9.500L21 14.500M21 9.500L16 14.500"/>`}</svg>`;
function BotonSonido({ largo }) { const [on, cambia] = usaSonido(); return html`<button className=${largo ? 'pill sonido' : 'pill redondo'} aria-pressed=${on} aria-label=${on ? 'Apagar sonido' : 'Prender sonido'} onClick=${cambia}><${Bocina} on=${on}/>${largo && html`<span>${on ? 'Sonido prendido' : 'Prender sonidos'}</span>`}</button>`; }
function Ajustes({ cierra }) {
  const [, re] = useState(0), pon = k => { S[k] = !S[k]; guarda.pon('ajustes', S); re(n => n + 1); if (k === 'sonido') alSonar(); if (k === 'vibra') vibra(20); };
  useEffect(() => { const f = e => e.key === 'Escape' && cierra(); addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, []);
  const fila = (k, n, d) => html`<button key=${k} className="ajuste" role="switch" aria-checked=${S[k]} onClick=${() => pon(k)}><span><b>${n}</b><small>${d}</small></span><i className="sw"></i></button>`;
  return html`<div className="velo" onClick=${e => e.target === e.currentTarget && cierra()}><div className="hoja" role="dialog" aria-modal="true" aria-label="Ajustes"><h2>A tu gusto</h2>${fila('sonido', 'Sonido', 'Bajito y suave. Con audífonos se siente mejor')}<label className="volumen" htmlFor="vol"><b>Volumen</b><input id="vol" type="range" min="0" max="1" step="0.05" defaultValue=${S.vol} onChange=${e => { S.vol = +e.target.value; guarda.pon('ajustes', S); ASMR.vol(); }}/></label>${navigator.vibrate && fila('vibra', 'Vibración', 'Un toquecito al tocar')}${fila('calma', 'Más tranquilo', 'Todo se mueve menos y más lento')}<button className="pill" autoFocus onClick=${cierra}>Listo</button></div></div>`;
}
function Inicio({ ajustes, salir }) {
  return html`<main><div className="hero"><${Portada}/><div className="top"><a className="pill volver" href=${HISTORIA}>Nuestra historia</a><button className="pill" onClick=${ajustes}>Ajustes</button><button className="pill" onClick=${salir}>Salir</button></div></div>
  <div className="intro in"><div><h1>El rinconcito de Fer</h1><p>Un pequeño lugar donde no tienes que preocuparte por nada.</p><div className="oir"><${BotonSonido} largo=${true}/><small>Mejor con audífonos</small></div></div><div className="atajos">${ATAJOS.map(([t, k]) => html`<button key=${k} onClick=${() => { location.hash = k; }}>${t}</button>`)}</div></div>
  ${SECCIONES.map(([c, t, d, js]) => html`<section key=${t} className=${'sec ' + c}><div className="in"><h2>${t}</h2><p>${d}</p><div className="fichas">${js.map(k => { const bloqueado = !!JUEGOS[k].bloq && !JUEGOS[k].bloq(); return html`<button key=${k} className="ficha" disabled=${bloqueado} onClick=${() => { location.hash = k; }}><svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML=${{ __html: JUEGOS[k].i }}></svg>${JUEGOS[k].n}${bloqueado && html`<small>Se abre el 24 de diciembre</small>`}</button>`; })}</div></div></section>`)}</main>`;
}
// Todo el rinconcito se abre el 24 de diciembre a las 00:00 de CDMX (la fecha está en coquito.js).
// Para revisarlo antes, agrega ?preview al enlace.
const HISTORIA = '../index.html' + (/preview/.test(location.search) ? '?preview' : '') + '#rinconcito';
function Cerrado({ abre }) {
  useEffect(() => { const id = setInterval(() => coquitoAbierto() && abre(), 1000); return () => clearInterval(id); }, []);
  return html`<main><div className="hero"><${Portada}/></div><div className="intro in"><div><h1>Todavía no se abre</h1><p>El rinconcito de Fer te espera el 24 de diciembre.</p></div><div><a className="pill volver" href=${HISTORIA}>Volver a nuestra historia</a></div></div></main>`;
}
function App() {
  const [abierto, setAb] = useState(coquitoAbierto);
  return abierto ? html`<${Rinconcito}/>` : html`<${Cerrado} abre=${() => setAb(true)}/>`;
}
function Rinconcito() {
  const lee = () => { const k = location.hash.slice(1), J0 = JUEGOS[k]; return J0 && (!J0.bloq || J0.bloq()) ? k : ''; };
  const [v, setV] = useState(lee), [aj, setA] = useState(false), [fuera, setF] = useState(false), y = useRef(0);
  useEffect(() => { const f = () => setV(a => { const b = lee(); if (!a && b) y.current = scrollY; return b; }); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  React.useLayoutEffect(() => { document.body.style.overflow = v || fuera ? 'hidden' : ''; if (!v) scrollTo(0, y.current); }, [v, fuera]);
  const salir = () => { callar(); setA(false); setF(true); }, casa = () => { location.hash = ''; setV(''); };
  if (fuera) return html`<div className="adios"><h2>Aquí se queda todo como lo dejaste.</h2><p>Ya puedes cerrar la página.</p><button className="pill" style=${{ background: '#2b459f' }} onClick=${() => { setF(false); y.current = 0; casa(); }}>Volver al rinconcito</button><a className="pill volver" href=${HISTORIA}>Volver a nuestra historia</a></div>`;
  const J = JUEGOS[v];
  return html`${J ? html`<div className="juego" key=${v}><div className="barra"><button className="pill" onClick=${casa}>Volver</button><h2>${J.n}</h2><${BotonSonido}/><button className="pill redondo" aria-label="Ajustes" onClick=${() => setA(true)}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true"><path d="M4 8H11M17 8H20M4 16H7M13 16H20"/><circle cx="14" cy="8" r="2.800"/><circle cx="10" cy="16" r="2.800"/></svg></button><button className="pill" onClick=${salir}>Salir</button></div><${J.C}/></div>` : html`<${Inicio} ajustes=${() => setA(true)} salir=${salir}/>`}${aj && html`<${Ajustes} cierra=${() => setA(false)}/>`}`;
}
ReactDOM.createRoot(document.getElementById('root')).render(html`<${App}/>`);
