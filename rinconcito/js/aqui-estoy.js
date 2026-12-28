// "Me siento mal": una sola cosa a la vez, letra grande, sin sonidos ni juegos. Enlace directo: rinconcito/#aqui
const QUIEN = 'Dani', TEL_DANI = '' /* Completar solo si se acepta que el número sea visible en el código publicado. */;
// Grabaciones con su voz. Cuando existan los archivos, pon su ruta aquí y aparece el botón para oírlas.
const VOZ = { hola: '', respira: '', pies: '', ratito: '' };
// Sus niñas: { n: 'Nombre', audio: 'audio/nombre.m4a', video: 'video/nombre.mp4', tel: '+52…' }. El audio sale siempre; el video, solo cuando ya se siente mejor.
const NINAS = window.ES_PRUEBA ? [{ n: 'Kika', tel: '' }, { n: 'Amiga 2' }, { n: 'Amiga 3' }] : [];
const PIES = [['Estira las puntas de tus piecitos', 'Despacito, hasta donde se sienta cómodo.'], ['Ahora jálalas hacia ti', 'Suave. Y suéltalas.'], ['Dibuja circulitos con tus tobillos', 'Hacia un lado, y luego hacia el otro.'], ['Abre y cierra tus manos', 'Lento, como apretando un squishy.'], ['Estira tus bracitos', 'Hacia arriba o hacia enfrente. Y déjalos caer.'], ['Abraza una almohada', 'Fuerte, como si fuera yo.']];
// La técnica que Kika usó con ella
const CINCO = [['Dime 5 cosas que ves', 'Con calma. Una por una.'], ['4 que escuchas', 'Aunque sean chiquitas.'], ['3 que hueles', 'Tu almohada, tu cobija, tu cabello. Si no hueles nada, está bien.'], ['2 que sientes', 'La almohada, la cobija, tus pies en el piso.'], ['Ahora dime dónde estás', 'Dilo en voz alta. No estás sola.']];
const RATITO = ['No tienes que hacer nada.', 'Deja caer tus hombros.', 'Suelta tu carita y tu mandíbula.', 'Siente cómo la cama te sostiene.', 'Tus manos pueden descansar.', 'Si llega un pensamiento, déjalo pasar como una olita.', 'Tu respiración ya sabe qué hacer.', 'Aquí estoy contigo.'];
let sonando = null; // solo una voz a la vez
function Voz({ k, src = VOZ[k], n = QUIEN }) {
  const [on, setOn] = useState(false), a = useRef(null);
  useEffect(() => () => { if (a.current) a.current.pause(); }, []);
  if (!src) return window.ES_PRUEBA ? html`<p className="aq-hueco">${k ? 'Aquí irá tu audio' : 'Audio de ' + n}</p>` : null;
  const toca = () => { if (!a.current) { a.current = new Audio(src); a.current.onended = a.current.onpause = () => setOn(false); } if (on) { a.current.pause(); setOn(false); } else { if (sonando && sonando !== a.current) sonando.pause(); sonando = a.current; a.current.play().then(() => setOn(true)).catch(() => setOn(false)); } };
  return html`<button className="aq-b" onClick=${toca}>${on ? 'Pausar' : 'Oír a ' + n}</button>`;
}
const Llamar = ({ fuerte }) => TEL_DANI ? html`<a className=${'aq-b' + (fuerte ? ' f' : '')} href=${'tel:' + TEL_DANI}>Llamar a ${QUIEN}</a>` : null;
// Amigas que dijeron que sí a que les marque a cualquier hora
const LlamarNinas = () => NINAS.filter(a => 'tel' in a).map(a => a.tel ? html`<a key=${a.n} className="aq-b" href=${'tel:' + a.tel}>Llamar a ${a.n}</a>` : html`<p key=${a.n} className="aq-hueco">Llamar a ${a.n} (falta su número)</p>`);
// Entra 4, sostén 2, suelta 6: contando, como en aquella llamada
const TIEMPOS = [['Entra', 4], ['Sostén', 2], ['Suelta', 6]];
function Respira() {
  const [t, setT] = useState([-1, 0]);
  useEffect(() => { const id = setTimeout(() => setT(([f, n]) => f < 0 ? [0, 1] : n < TIEMPOS[f][1] ? [f, n + 1] : [(f + 1) % 3, 1]), t[0] < 0 ? 1800 : 1000); return () => clearTimeout(id); }, [t]);
  const [f, n] = t;
  return html`<div className="aq-aire" aria-hidden="true"><i className=${f === 0 || f === 1 ? 'entra' : 'sale'}></i><b>${f < 0 ? 'Juntos' : TIEMPOS[f][0]}<span>${f < 0 ? '' : n}</span></b></div>`;
}
function Ratito() {
  const [i, setI] = useState(0), [mar, setMar] = useState(false), antes = useRef(null);
  useEffect(() => { const id = setTimeout(() => setI(x => (x + 1) % RATITO.length), 11000); return () => clearTimeout(id); }, [i]);
  const quita = () => { Ambiente.fin(); if (antes.current === false) { S.sonido = false; guarda.pon('ajustes', S); callar(); dispatchEvent(new Event('sonido')); } antes.current = null; };
  useEffect(() => () => { if (antes.current !== null) quita(); }, []);
  const toca = () => { if (mar) quita(); else { antes.current = S.sonido; S.sonido = true; ASMR.prende(); Ambiente.pon('mar', '', .8); } setMar(!mar); };
  return html`<h1 tabIndex="-1" className="aq-lento" key=${i}>${RATITO[i]}</h1><div className="aq-m"><${Voz} k="ratito"/><button className="aq-b" onClick=${toca}>${mar ? 'Quitar el mar' : 'Con sonidito de mar'}</button></div>`;
}
// Acompáñame: un toque y las voces la llevan por todos los pasos. Lo que se dice también sale escrito.
// [quién, qué dice, segundos, 'aire' si se respira con el círculo]. Falta amarrarlo a los audios reales; por ahora solo sale en la prueba.
const GUIA = [
  ['Dani', 'Aquí estoy, mi amor.', 5], ['Dani', 'Todo va a estar bien. Vamos a hacerlo juntos, ¿va?', 7], ['Dani', 'Respira conmigo. Lo estás haciendo muy bien.', 38, 'aire'],
  ['Dani', 'Estira las puntas de tus piecitos… y suéltalas.', 12], ['Dani', 'Ahora abraza tu almohada, fuerte, como si fuera yo.', 12],
  ['Kika', 'Amiga, aquí estoy. Dime 5 cosas que ves.', 16], ['Kika', 'Muy bien. Ahora 4 que escuchas.', 14], ['Kika', '3 que hueles.', 12], ['Kika', '2 que sientes.', 10], ['Kika', 'Y dime dónde estás.', 9],
  ['Dani', 'Eso. Ya va bajando. Aquí sigo contigo.', 8],
];
function Acompana({ fin }) {
  const [i, setI] = useState(0), [alto, setAlto] = useState(false), [q, t, seg, aire] = GUIA[i];
  useEffect(() => { if (alto) return; const id = setTimeout(() => i < GUIA.length - 1 ? setI(i + 1) : fin(), seg * 1000); return () => clearTimeout(id); }, [i, alto]);
  return html`<p className="aq-voz"><i className=${alto ? '' : 'habla'}></i>${q} contigo</p>${aire && !alto && html`<${Respira}/>`}<h1 tabIndex="-1" className="aq-lento" key=${i}>${t}</h1><div className="aq-m"><button className="aq-b" onClick=${() => setAlto(!alto)}>${alto ? 'Seguir' : 'Pausar'}</button><${Llamar}/></div>`;
}
function AquiEstoy({ sal }) {
  const [p, setP] = useState('hola'), [i, setI] = useState(0), caja = useRef();
  useEffect(() => { if (caja.current) { caja.current.scrollTop = 0; const h = caja.current.querySelector('h1'); if (h) h.focus({ preventScroll: true }); } }, [p, i]);
  const va = k => () => { setI(0); setP(k); }, B = (t, on, c = '') => html`<button className=${'aq-b ' + c} onClick=${on}>${t}</button>`, H = t => html`<h1 tabIndex="-1">${t}</h1>`;
  const V = {
    hola: () => html`${H('Aquí estoy, mi amor.')}<p>Todo va a estar bien. Se siente horrible, pero va a pasar.</p><div className="aq-m"><${Llamar} fuerte=${true}/>${window.ES_PRUEBA ? B('Acompáñame', va('guia')) : html`<${Voz} k="hola"/>${B('Respira conmigo', va('respira'))}`}${NINAS.length > 0 && B('Oír a mis niñas', va('ninas'))}</div>`,
    guia: () => html`<${Acompana} fin=${va('como')}/>`,
    ninas: () => html`${H('Tus niñas están contigo.')}<p>Escucha a la que quieras, las veces que quieras.</p><div className="aq-m">${NINAS.map(a => html`<${Voz} key=${a.n} src=${a.audio} n=${a.n}/>`)}<${LlamarNinas}/>${B('Respira conmigo', va('respira'), 'f')}</div>`,
    videos: () => html`${H('Mira quiénes te quieren.')}<div className="aq-m">${NINAS.map(a => a.video ? html`<video key=${a.n} src=${a.video} controls playsInline preload="metadata" aria-label=${'Video de ' + a.n}></video>` : window.ES_PRUEBA && html`<p key=${a.n} className="aq-hueco">Video de ${a.n}</p>`)}${B('Volver al rinconcito', sal)}</div>`,
    respira: () => html`${H('Suelta el aire despacito.')}<${Respira}/><p>Si sostener el aire te cuesta, sáltatelo. Solo suéltalo lento, como apagando una velita.</p><div className="aq-m"><${Voz} k="respira"/>${B('Seguir', va('pies'), 'f')}</div>`,
    pies: () => html`${H(PIES[i][0])}<p>${PIES[i][1]}</p><div className="aq-m">${i === 0 && html`<${Voz} k="pies"/>`}${B('Ya', () => i < PIES.length - 1 ? setI(i + 1) : va('mira')(), 'f')}</div>`,
    mira: () => html`${H(CINCO[i][0])}<p>${CINCO[i][1]}</p><div className="aq-m">${B('Ya', () => i < CINCO.length - 1 ? setI(i + 1) : va('como')(), 'f')}</div>`,
    ratito: () => html`<${Ratito}/><div className="aq-m">${B('Ya estoy mejor', va('mejor'))}</div>`,
    como: () => html`${H('¿Cómo vas?')}<p>Va bajando poquito a poquito. No hay prisa.</p><div className="aq-m">${B('Un poquito mejor', va('mejor'), 'f')}${B('Otra vez, contigo', va('respira'))}${B('Sigo mal', va('ayuda'))}</div>`,
    mejor: () => html`${H('Lo hiciste muy bien.')}<p>Quédate aquí lo que quieras. Si quieres, mándame un mensajito, aunque sea de madrugada.</p><div className="aq-m">${NINAS.some(a => a.video || window.ES_PRUEBA) && B('Ver a mis niñas', va('videos'))}${B('Quedarme un ratito', va('ratito'), 'f')}${B('Ver las medusas', () => { location.hash = 'medusas'; })}<${Llamar}/>${B('Volver al rinconcito', sal)}</div>`,
    ayuda: () => html`${H('No tienes que pasarlo sola.')}<div className="aq-m"><${Llamar} fuerte=${true}/><${LlamarNinas}/></div><p>Si no te contestamos, aquí hay alguien despierto. Es gratis, a cualquier hora:</p><div className="aq-m"><a className="aq-b" href="tel:8009112000">Línea de la Vida<small>800 911 2000</small></a><a className="aq-b" href="tel:5552598121">SAPTEL<small>55 5259 8121</small></a></div>
      <section><h2>Llama al 911 si</h2><ul><li>te duele o te aprieta el pecho</li><li>te desmayas o sientes que te vas a desmayar</li><li>te falta mucho el aire y no mejora, o se siente distinto a otras veces</li><li>ya pasaron 20 minutos y no baja</li></ul><a className="aq-b" href="tel:911">Llamar al 911</a><p>Si piensas en hacerte daño, llama ahora a la Línea de la Vida o al 911, y dile a alguien que esté contigo.</p></section>`,
  };
  return html`<div className="aqui" ref=${caja}><div className="aq-top"><button onClick=${p === 'hola' ? sal : va('hola')}>${p === 'hola' ? 'Salir' : 'Al principio'}</button>${p !== 'ayuda' && html`<button onClick=${va('ayuda')}>Necesito ayuda</button>`}</div><div className="aq-c" key=${p + i}>${V[p]()}</div></div>`;
}
