// La mascotita. Nunca tiene hambre ni se pone triste si no la visitan.
const MASCOTAS = {
  gatito: { n: 'Gatito', c: '#f5b469', s: '#d98a3d', p: '#fff0d8', come: 'pescadito' },
  conejito: { n: 'Conejito', c: '#f4e8e6', s: '#d6bfc4', p: '#ffffff', come: 'zanahoria' },
  capibara: { n: 'Capibara', c: '#b9824f', s: '#8f5e35', p: '#d9ab7c', come: 'sandía' },
};
const COMIDA = {
  gatito: '<path d="M-22 0C-10 -16 14 -16 24 0C14 16 -10 16 -22 0Z" fill="#7db4ee"/><path d="M-18 0L-36 -12V12Z" fill="#4f8be0"/><circle cx="13" cy="-3" r="3" fill="#1b1a45"/>',
  conejito: '<path d="M-26 6C-10 -12 16 -14 22 -4C24 8 0 16 -26 6Z" fill="#f58a3c"/><path d="M20 -6L38 -20M21 -3L42 -6M20 1L38 10" stroke="#5fae6d" stroke-width="6" stroke-linecap="round"/>',
  capibara: '<path d="M-30 -10H30A30 30 0 0 1 -30 -10Z" fill="#3d8f63"/><path d="M-24 -10H24A24 24 0 0 1 -24 -10Z" fill="#f25c6c"/><path d="M-10 -2V3M2 0V5M12 -3V2" stroke="#1b1a45" stroke-width="3" stroke-linecap="round"/>',
};
function cuerpo(k) {
  const m = MASCOTAS[k]; let t = '';
  if (k === 'gatito') t += `<path class="cola" d="M92 78C150 84 158 24 128 6" fill="none" stroke="${m.s}" stroke-width="22" stroke-linecap="round"/>`;
  if (k === 'conejito') t += `<circle cx="100" cy="66" r="22" fill="#fff"/>`;
  t += `<path d="M-104 104C-122 30 -72 -14 0 -14C72 -14 122 30 104 104Z" fill="${m.c}"/><path d="M40 -8C96 8 118 48 104 104H62C84 66 74 26 40 -8Z" fill="${m.s}"/><path d="M-46 104C-52 58 -30 34 0 34C30 34 52 58 46 104Z" fill="${m.p}"/>`;
  return t + `<ellipse cx="-44" cy="100" rx="29" ry="15" fill="${m.p}"/><ellipse cx="44" cy="100" rx="29" ry="15" fill="${m.p}"/><path d="M-52 98V108M-38 98V108M36 98V108M50 98V108" stroke="${m.s}" stroke-width="3" stroke-linecap="round"/>`;
}
function cabeza(k, cara) {
  const m = MASCOTAS[k]; let t = '', oy = -52, sep = 32, bo = -30;
  if (k === 'gatito') t = `<path d="M-74 -72C-82 -116 -78 -136 -68 -136C-54 -134 -38 -120 -28 -106C-10 -112 10 -112 28 -106C38 -120 54 -134 68 -136C78 -136 82 -116 74 -72C94 -20 58 14 0 14C-58 14 -94 -20 -74 -72Z" fill="${m.c}"/><path d="M-68 -90C-72 -110 -70 -120 -65 -120C-56 -118 -48 -110 -42 -102ZM68 -90C72 -110 70 -120 65 -120C56 -118 48 -110 42 -102Z" fill="#ff9fb8"/><path d="M-12 -109L-7 -86M12 -109L7 -86M0 -111V-82" stroke="${m.s}" stroke-width="8" stroke-linecap="round"/><ellipse cy="-24" rx="30" ry="21" fill="${m.p}"/><path d="M-62 -32L-94 -38M-62 -24L-92 -18M62 -32L94 -38M62 -24L92 -18" stroke="${m.s}" stroke-width="3" stroke-linecap="round"/>`;
  if (k === 'conejito') t = `<g transform="rotate(-9 -30 -90)"><ellipse cx="-32" cy="-138" rx="19" ry="56" fill="${m.c}"/><ellipse cx="-32" cy="-134" rx="9" ry="40" fill="#ffbdd0"/></g><g transform="rotate(13 30 -90)"><ellipse cx="32" cy="-138" rx="19" ry="56" fill="${m.c}"/><ellipse cx="32" cy="-134" rx="9" ry="40" fill="#ffbdd0"/></g><ellipse cy="-46" rx="78" ry="62" fill="${m.c}"/><ellipse cy="-24" rx="28" ry="20" fill="#fff"/>`;
  if (k === 'capibara') { oy = -70; sep = 48; bo = -18; t = `<circle cx="-56" cy="-108" r="15" fill="${m.s}"/><circle cx="56" cy="-108" r="15" fill="${m.s}"/><path d="M-72 -70C-72 -112 -40 -120 0 -120C40 -120 72 -112 72 -70C84 -20 62 14 0 14C-62 14 -84 -20 -72 -70Z" fill="${m.c}"/><path d="M-50 -34C-50 -62 50 -62 50 -34C56 2 36 10 0 10C-36 10 -56 2 -50 -34Z" fill="${m.p}"/><circle cy="-136" r="19" fill="#ff9d3c"/><circle cx="-6" cy="-142" r="5" fill="#ffc27a"/><path d="M0 -154C6 -164 18 -164 22 -158C16 -150 6 -150 0 -154Z" fill="#5fae6d"/>`; }
  const T = '#3b2038'; for (const q of [-1, 1]) { const x = sep * q; t += cara === 'abre' || cara === 'come' ? `<g class="ojo"><ellipse cx="${x}" cy="${oy}" rx="9" ry="11" fill="${T}"/><circle cx="${x - 3}" cy="${oy - 4}" r="3.500" fill="#fff"/></g>` : cara === 'feliz' ? `<path d="M${x - 11} ${oy + 4}Q${x} ${oy - 12} ${x + 11} ${oy + 4}" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>` : `<path d="M${x - 11} ${oy}Q${x} ${oy + 10} ${x + 11} ${oy}" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"/>`; t += `<ellipse cx="${(sep + 20) * q}" cy="${oy + 21}" rx="12" ry="7" fill="#ff7ba8" opacity=".5"/>`; }
  t += k === 'capibara' ? `<ellipse cx="-13" cy="-38" rx="5" ry="4" fill="${T}"/><ellipse cx="13" cy="-38" rx="5" ry="4" fill="${T}"/>` : `<path d="M-7 -36H7L0 -28Z" fill="#e0407d"/>`;
  return t + (cara === 'come' ? `<ellipse class="masca" cy="${bo + 12}" rx="9" ry="8" fill="#a8325c"/>` : `<path d="M0 ${bo + 3}Q-5 ${bo + 14} -13 ${bo + 8}M0 ${bo + 3}Q5 ${bo + 14} 13 ${bo + 8}" fill="none" stroke="${T}" stroke-width="4" stroke-linecap="round"/>`);
}
function Mascota() {
  const [k, setK] = useState(() => { const v = guarda.lee('mascota', 'gatito'); return MASCOTAS[v] ? v : 'gatito'; }), [nom, setN] = useState(() => guarda.lee('nombre', '')), [cara, setC] = useState('abre'), [manta, setM] = useState(false), [come, setCo] = useState(0), [cor, setCor] = useState([]), [dicho, setD] = useState('');
  const r = useRef({ mimo: 0, tot: 0, ult: 0, on: false }), hd = useRef(), svg = useRef(), tm = useRef();
  useEffect(() => { guarda.pon('mascota', k); }, [k]); useEffect(() => { guarda.pon('nombre', nom); }, [nom]); useEffect(() => () => clearTimeout(tm.current), []);
  const luego = (f, ms) => { clearTimeout(tm.current); tm.current = setTimeout(f, ms); }, quien = nom.trim() || 'Tu ' + MASCOTAS[k].n.toLowerCase();
  const duerme = () => { setC('duerme'); setD(quien + ' se quedó dormidito'); if (hd.current) hd.current.style.transform = 'translate(0,10px)'; };
  const mimo = e => {
    const q = r.current; if (!q.on) return; const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.current.getScreenCTM().inverse()), d = q.x === undefined ? 0 : Math.hypot(p.x - q.x, p.y - q.y); q.x = p.x; q.y = p.y; if (Math.hypot(p.x, p.y + 20) > 190) return;
    q.mimo += d; q.tot += d; if (cara !== 'duerme' && hd.current) hd.current.style.transform = `translate(${clamp(p.x * .07, -9, 9)}px,${clamp(p.y * .03, -4, 6)}px) rotate(${clamp(p.x * .05, -6, 6)}deg)`;
    if (q.mimo > 70) { q.mimo = 0; if (cara !== 'duerme') { setC('feliz'); setD(k === 'gatito' ? 'Prrrr…' : 'Le encanta'); } tono(58, .28, .16, 'triangle', 50); vibra(8); const id = performance.now(); setCor(c => [...c.slice(-7), { id, x: p.x, y: p.y - 20 }]); setTimeout(() => setCor(c => c.filter(o => o.id !== id)), 1500); if (q.tot > 3200) { q.tot = 0; duerme(); clearTimeout(tm.current); return; } }
    if (cara !== 'duerme') luego(() => { if (manta) return duerme(); setC('abre'); setD(''); hd.current && (hd.current.style.transform = ''); }, 1600);
  };
  const alimenta = () => { if (come) return; r.current.tot = 0; setCo(1); setC('come'); setD('Ñam, ñam'); [0, 400, 800].forEach(t => setTimeout(plop, t + 700)); luego(() => { setCo(0); setC('feliz'); setD('¡Qué rico!'); luego(() => { setC('abre'); setD(''); if (manta) luego(duerme, 2500); }, 1800); }, 2200); };
  const arropa = () => { if (manta || cara === 'duerme') { setM(false); setC('abre'); setD(''); r.current.tot = 0; clearTimeout(tm.current); hd.current.style.transform = ''; } else { setM(true); setC('feliz'); setD('Calientito'); nota(2); luego(duerme, 2600); } };
  const dor = cara === 'duerme';
  return html`<div className="zona" style=${{ background: dor ? '#1d3478' : '#ffc2d5', transition: 'background 1.2s' }}>
  <style>${`.cabeza{transition:transform .25s ease-out}.resp{animation:resp 3.4s ease-in-out infinite;transform-origin:0 104px}@keyframes resp{50%{transform:scale(1.015,1.03)}}.cola{animation:cola 3s ease-in-out infinite;transform-origin:92px 78px}@keyframes cola{50%{transform:rotate(9deg)}}.ojo{animation:ojo 4.5s infinite;transform-origin:0 -55px}@keyframes ojo{0%,95%,100%{transform:none}97%{transform:scaleY(.1)}}.masca{animation:masca .4s infinite;transform-box:fill-box;transform-origin:center}@keyframes masca{50%{transform:scaleY(.3)}}.cor{animation:cor 1.5s ease-out forwards}@keyframes cor{to{transform:translateY(-90px);opacity:0}}.zz{animation:cor 3.2s ease-out infinite}.bocado{animation:boca 2.2s ease-in forwards}@keyframes boca{0%{transform:translate(120px,60px)}35%{transform:translate(0,-6px)}70%{transform:translate(0,-10px) scale(.6)}100%{transform:translate(0,-12px) scale(0)}}.manta{animation:mant .6s ease-out}@keyframes mant{from{transform:translateY(150px)}}`}</style>
  <svg ref=${svg} viewBox="-180 -230 360 400" role="img" aria-label=${quien} onPointerDown=${e => { r.current.on = true; r.current.x = undefined; try { svg.current.setPointerCapture(e.pointerId); } catch {} mimo(e); }} onPointerMove=${mimo} onPointerUp=${() => { r.current.on = false; }} onPointerCancel=${() => { r.current.on = false; }}>
    <ellipse cx="0" cy="620" rx="1100" ry="530" fill=${dor ? '#2a4796' : '#ff9dbd'} style=${{ transition: 'fill 1.2s' }}/>${dor && html`<g fill="#ffe48f"><circle cx="116" cy="-176" r="24"/><circle cx="-128" cy="-180" r="4"/><circle cx="-60" cy="-206" r="3"/><circle cx="40" cy="-212" r="4"/><circle cx="-150" cy="-110" r="3"/></g>`}
    <ellipse cx="0" cy="108" rx="150" ry="28" fill="#e0407d"/><ellipse cx="0" cy="102" rx="138" ry="21" fill="#ffd66b"/>
    <g className="resp"><g dangerouslySetInnerHTML=${{ __html: cuerpo(k) }}/><g ref=${hd} className="cabeza" dangerouslySetInnerHTML=${{ __html: cabeza(k, cara) }}/></g>
    ${manta && html`<g className="manta" pointerEvents="none"><path d="M-126 112C-136 40 -96 22 0 26C96 22 136 40 126 112C90 124 -90 124 -126 112Z" fill="#4f8be0"/><path d="M-124 60C-112 30 -80 22 0 26C80 22 112 30 124 60C90 46 -90 46 -124 60Z" fill="#fff6e4"/>${[[-80, 80], [-30, 92], [24, 78], [76, 94], [-52, 64], [52, 60]].map(([x, y], i) => html`<circle key=${i} cx=${x} cy=${y} r="7" fill="#ffd66b"/>`)}</g>`}
    ${!!come && html`<g className="bocado" dangerouslySetInnerHTML=${{ __html: COMIDA[k] }}/>`}
    ${cor.map(c => html`<g key=${c.id} transform=${`translate(${c.x} ${c.y})`} pointerEvents="none"><path className="cor" d="M0 12C-4 12 -18 2 -18 -8C-18 -20 -4 -20 0 -11C4 -20 18 -20 18 -8C18 2 4 12 0 12Z" fill="#e0407d"/></g>`)}
    ${dor && html`<g fill="#fff6e4" fontFamily="Grandstander,sans-serif" fontWeight="700"><text className="zz" x="72" y="-96" fontSize="26">z</text><text className="zz" x="94" y="-112" fontSize="34" style=${{ animationDelay: '1.4s' }}>z</text></g>`}
  </svg><p className="pista" aria-live="polite"><span>${dicho || 'Acarícialo con el dedo'}</span></p></div>
  <div className="charola"><div className="fila"><${Op} disabled=${dor || !!come} onClick=${alimenta}>Darle ${MASCOTAS[k].come}<//><${Op} onClick=${arropa}>${manta || dor ? 'Despertar' : 'Arropar'}<//></div>
  <${Fila} de=${Object.entries(MASCOTAS).map(([a, v]) => [a, v.n])} val=${k} pon=${v => { clearTimeout(tm.current); setK(v); setM(false); setCo(0); setC('abre'); setD(''); }}/>
  <div className="fila"><input id="nombre" className="nombre" value=${nom} maxLength="18" placeholder="Ponle nombre" aria-label="Nombre de la mascotita" autoComplete="off" onChange=${e => setN(e.target.value)}/></div></div>`;
}
