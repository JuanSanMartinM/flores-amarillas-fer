// Sonidos ASMR hechos con código: granos, gotas, lápiz, plástico y pelito. Sin archivos ni notas musicales.
// Cada sonido es un búfer que se dibuja una vez y luego se reproduce con pequeñas variaciones, para que nunca suene igual.
const ASMR = (() => {
  let AC = null, salida, salidaSeca, eco, jardin, maestro;
  const fuerza = () => 1.3 * Math.pow(clamp(S.vol ?? .5, 0, 1), 1.6); // volumen general: bajito a propósito
  const B = {}; // búferes ya hechos
  const R = Math.random, ra = (a, b) => a + R() * (b - a), rlog = (a, b) => a * Math.pow(b / a, R());

  function listo() {
    if (!S.sonido) return null;
    if (AC) return AC;
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      // En iPhone: que se escuche aunque el botón lateral esté en silencio (ella ya eligió prenderlo)
      try { navigator.audioSession.type = 'playback'; } catch {}
      const comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = .003; comp.release.value = .18;
      maestro = AC.createGain(); maestro.gain.value = 0; maestro.gain.linearRampToValueAtTime(fuerza(), AC.currentTime + 1.2);
      // Todo pasa por un filtro que quita lo filoso: nada chilla ni truena
      salida = AC.createGain(); const f1 = AC.createBiquadFilter(), f2 = AC.createBiquadFilter(); f1.type = 'lowpass'; f1.frequency.value = 4200; f1.Q.value = .5; f2.type = 'highshelf'; f2.frequency.value = 2200; f2.gain.value = -7;
      salida.connect(f1).connect(f2).connect(comp).connect(maestro).connect(AC.destination);
      salidaSeca=AC.createGain();salidaSeca.gain.value=.45;const seco=AC.createBiquadFilter();seco.type='lowpass';seco.frequency.value=8800;seco.Q.value=.5;salidaSeca.connect(seco).connect(comp);
      // Un cuartito pequeño alrededor del sonido
      const n = AC.sampleRate * .9 | 0, ir = AC.createBuffer(2, n, AC.sampleRate);
      for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let y = 0; for (let i = 0; i < n; i++) { y += ((R() * 2 - 1) - y) * .35; d[i] = y * Math.exp(-i / AC.sampleRate / .16); } }
      eco = AC.createConvolver(); eco.buffer = ir; eco.connect(salida);
      // Eco del jardín: cola larga y oscura, como gotas dentro de una vasija de piedra
      const m = AC.sampleRate * 4.5 | 0, il = AC.createBuffer(2, m, AC.sampleRate);
      for (let c = 0; c < 2; c++) { const d = il.getChannelData(c), pre = AC.sampleRate * (.03 + c * .011) | 0; let y = 0; for (let i = pre; i < m; i++) { const t = (i - pre) / AC.sampleRate; y += ((R() * 2 - 1) - y) * (.05 + .28 * Math.exp(-t * 1.6)); d[i] = y * Math.exp(-t / 1.05) * Math.min(1, t * 30); } }
      const cv = AC.createConvolver(), dl = AC.createDelay(1), fb = AC.createGain(), lp = AC.createBiquadFilter(); cv.buffer = il; dl.delayTime.value = .46; fb.gain.value = .34; lp.type = 'lowpass'; lp.frequency.value = 1300;
      jardin = AC.createGain(); jardin.connect(cv).connect(salida); jardin.connect(dl).connect(lp).connect(fb).connect(dl); lp.connect(cv);
    } catch { AC = null; }
    return AC;
  }
  const despierta = () => { if (listo() && AC.state !== 'running') AC.resume().catch(() => {}); };
  for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, despierta, true);

  /* ── Ladrillos ── */
  // Grano: un cliquito diminuto que resuena y se apaga en milésimas
  function grano(d, p, f, tau, a, sr) { const n = Math.min(d.length, tau * 6 * sr | 0), w = 2 * Math.PI * f / sr, k = Math.exp(-1 / (tau * sr)); let e = a; const s = R() * 6.28; for (let i = 0; i < n; i++) { d[(p + i) % d.length] += Math.sin(w * i + s) * e; e *= k; } }
  // Gota: una burbujita de aire en el agua; el tono sube mientras se apaga
  function gota(d, p, f, dur, a, sube, sr, vuelta) { const n = dur * sr | 0; let fase = 0; for (let i = 0; i < n; i++) { const t = i / n, j = p + i; if (j >= d.length && !vuelta) break; fase += 2 * Math.PI * f * (1 + sube * t * t) / sr; d[j % d.length] += Math.sin(fase) * a * Math.min(1, i / (sr * .0015)) * Math.exp(-t * 4.6) * (1 - t); } }
  // Ruido filtrado entre dos frecuencias
  function ruido(d, sr, lo, hi, amp) { const a = 1 - Math.exp(-2 * Math.PI * hi / sr), b = 1 - Math.exp(-2 * Math.PI * lo / sr); let x = 0, x2 = 0, y = 0, y2 = 0; for (let i = -2000; i < d.length; i++) { const w = R() * 2 - 1; x += (w - x) * a; x2 += (x - x2) * a; y += (x2 - y) * b; y2 += (x2 - y - y2) * b; if (i >= 0) d[i] += (x2 - y - y2) * amp * (typeof amp === 'function' ? 0 : 1); } }
  // Vaivén lento, para que el ruido respire en vez de ser parejo
  function vaiven(d, sr, hz, min) { const paso = sr / hz | 0, m = Math.ceil(d.length / paso), v = Array.from({ length: m }, () => ra(min, 1)); for (let i = 0; i < d.length; i++) { const q = i / paso, k = q | 0, t = q - k, s = t * t * (3 - 2 * t); d[i] *= v[k % m] * (1 - s) + v[(k + 1) % m] * s; } }
  // Une el final con el principio para que el ciclo no brinque
  function cose(d, sr) { const n = Math.min(d.length / 4, sr * .08) | 0, N = d.length; for (let i = 0; i < n; i++) { const t = i / n; d[N - n + i] = d[N - n + i] * (1 - t) + d[n - i] * t; } }
  // Temblor de gelatina: un tono grave que se bambolea hasta quedarse quieto
  function tiembla(d, sr, f0, hz, prof, cae, am) { let f = 0; for (let i = 0; i < d.length; i++) { const t = i / sr, q = Math.sin(2 * Math.PI * hz * t); f += 2 * Math.PI * f0 * (1 + prof * q * Math.exp(-t * 3)) / sr; d[i] += (Math.sin(f) + .22 * Math.sin(2 * f)) * Math.min(1, t / .014) * Math.exp(-t * cae) * (1 - am + am * (.5 + .5 * q)); } }
  function nivel(L, pico) { let m = 0; for (const d of L) for (let i = 0; i < d.length; i++) m = Math.max(m, Math.abs(d[i])); if (m) for (const d of L) for (let i = 0; i < d.length; i++) d[i] *= pico / m; }
  function suave(L, g) { for (const d of L) for (let i = 0; i < d.length; i++) d[i] = Math.tanh(d[i] * g); }

  /* ── Recetas: [segundos, función(canales, sr)] ── */
  const granos = (seg, porSeg, f1, f2, t1, t2, exp, gan = 1.5) => [seg, (L, sr) => { for (const d of L) for (let i = 0; i < seg * porSeg; i++) grano(d, R() * d.length | 0, rlog(f1, f2), ra(t1, t2) / 1000, Math.pow(R(), exp), sr); nivel(L, 1); suave(L, gan); nivel(L, .8); }];
  const siseo = (seg, lo, hi, hz, min) => [seg, (L, sr) => { for (const d of L) { ruido(d, sr, lo, hi, 1); vaiven(d, sr, hz, min); cose(d, sr); } nivel(L, .8); }];
  const pop = () => [.24, ([d], sr) => {
    const p = sr * .004 | 0; for (let i = 0; i < 3; i++) grano(d, R() * p | 0, ra(2500, 5000), .0004, .12, sr);       // el plástico cede
    const f0 = ra(330, 430), f1 = ra(120, 160); let fase = 0;
    for (let i = 0; i + p < d.length; i++) { const t = i / sr; fase += 2 * Math.PI * (f1 + (f0 - f1) * Math.exp(-t / .009)) / sr; d[p + i] += Math.sin(fase) * Math.exp(-t / .026) * .9 * Math.min(1, t / .0012) + (R() * 2 - 1) * Math.exp(-t / .0006) * .16; }  // tronido y cuerpo
    grano(d, p, ra(1100, 1500), .003, .13, sr); grano(d, p, ra(620, 820), .008, .24, sr);
    const aire = new Float32Array(sr * .07 | 0); ruido(aire, sr, 500, 3200, 1); nivel([aire], .2); for (let i = 0; i < aire.length; i++) d[p + i] += aire[i] * Math.exp(-i / sr / .016);   // el airecito
    for (let i = 0, n = ra(5, 10); i < n; i++) grano(d, p + ra(.02, .16) * sr | 0, rlog(2000, 6500), ra(.0004, .0012), ra(.005, .025), sr);   // el plástico se arruga
    nivel([d], .6);
  }];
  const plip = () => [.8, ([d], sr) => { const f = ra(360, 640); gota(d, 0, f, ra(.16, .24), .8, ra(.35, .6), sr); if (R() < .6) gota(d, sr * ra(.14, .3) | 0, f * ra(1.3, 1.7), ra(.08, .13), .2, .4, sr); nivel([d], .6); }];
  const RECETA = {
    // Arena: polvo fino, granos gruesos que crujen y el "shhh" de fondo
    arenaFina: granos(4, 3000, 1400, 5200, .2, .8, 3.4, 1.6), arenaGruesa: granos(5, 150, 800, 2800, .5, 1.6, 4, 1.1), arenaShh: siseo(5, 500, 2400, 7, .5),
    // Agua: un hilito que corre, y el chapoteo del dedo
    arroyo: [12, (L, sr) => { for (const d of L) { ruido(d, sr, 160, 620, 1); vaiven(d, sr, .6, .45); cose(d, sr); nivel([d], .3); } for (let i = 0; i < 12 * 5; i++) { const f = rlog(300, 900), a = Math.pow(R(), 2) * .16, p = R() * L[0].length | 0, pan = R(), dur = ra(.07, .16); gota(L[0], p, f, dur, a * Math.sqrt(1 - pan), .4, sr, 1); gota(L[1], p, f, dur, a * Math.sqrt(pan), .4, sr, 1); } }],
    brisa: [2.4, (L, sr) => { for (const d of L) { ruido(d, sr, 220, 900, 1); vaiven(d, sr, 3, .6); for (let i = 0; i < d.length; i++) d[i] *= Math.sin(Math.pow(i / d.length, .7) * Math.PI) ** 2; } nivel(L, .5); }],
    bambu: [.5, ([d], sr) => { const n = .004 * sr; grano(d, 0, 236, .045, .8, sr); grano(d, 0, 412, .026, .4, sr); grano(d, 0, 705, .01, .14, sr); for (let i = 0; i < n; i++) d[i] *= i / n; nivel([d], .6); }],
    mordisco: [.3, ([d], sr) => { for (let i = 0; i < 26; i++) grano(d, ra(0, .16) * sr | 0, rlog(260, 1100), ra(.001, .004), R() ** 2, sr); for (let i = 0; i < d.length; i++) d[i] *= Math.sin(Math.min(1, i / sr / .2) * Math.PI); nivel([d], .5); }],
    chapoteo: [4, (L, sr) => { for (const d of L) { for (let i = 0; i < 4 * 26; i++) gota(d, R() * d.length | 0, rlog(300, 1000), ra(.05, .13), Math.pow(R(), 2.2), ra(.2, .9), sr, 1); const r = new Float32Array(d.length); ruido(r, sr, 200, 900, 1); vaiven(r, sr, 3, .4); cose(r, sr); nivel([r], 1.1); for (let i = 0; i < d.length; i++) d[i] += r[i]; } nivel(L, .8); }],
    hondo: [8, (L, sr) => { for (const d of L) { ruido(d, sr, 50, 260, 1); vaiven(d, sr, .7, .35); cose(d, sr); nivel([d], .55); for (let i = 0; i < 9; i++) gota(d, R() * d.length | 0, rlog(240, 620), ra(.06, .14), ra(.03, .12), .6, sr, 1); } }],
    // Lápiz sobre hoja: el grano del papel frena la punta muchas veces por segundo
    papel: [3, ([d], sr) => { ruido(d, sr, 600, 2400, 1); let g = 1, z = 1, m = 0; for (let i = 0; i < d.length; i++) { if (--m <= 0) { m = sr / ra(110, 420) | 0; g = ra(.12, 1); } z += (g - z) * .02; d[i] *= z; } const w = new Float32Array(d.length); ruido(w, sr, 260, 620, 1); vaiven(w, sr, 60, .1); nivel([w], .3); nivel([d], 1); for (let i = 0; i < d.length; i++) d[i] += w[i]; for (let i = 0; i < 700; i++) grano(d, R() * d.length | 0, rlog(1800, 5000), ra(.0003, .001), R() ** 3 * .6, sr); cose(d, sr); nivel([d], .8); }],
    // Texturas nuevas: transitorios secos, corte, vinilo adhesivo y masa húmeda.
    crujido: [.36, ([d], sr) => { for(let k=0;k<7;k++){const p=(.008+k*.018+ra(0,.014))*sr|0;grano(d,p,ra(110,250),.009,ra(.25,.6),sr);for(let j=0;j<22;j++)grano(d,p+ra(0,.018)*sr|0,rlog(850,6000),ra(.00025,.0014),R()**2*.52,sr)} const r=new Float32Array(d.length);ruido(r,sr,650,4300,1);nivel([r],.4);for(let i=0;i<d.length;i++){let t=i/sr;d[i]+=r[i]*Math.exp(-t*9)*Math.min(1,t*600)}nivel([d],.78); }],
    corteJabon: [.45, ([d], sr) => { ruido(d,sr,400,3400,1);vaiven(d,sr,38,.16);nivel([d],.62);for(let i=0;i<d.length;i++){let t=i/sr;d[i]*=Math.sin(Math.PI*i/d.length)**.65*(.85+.15*Math.sin(t*110));}for(let k=0;k<24;k++)grano(d,ra(.022,.37)*sr|0,rlog(380,2400),ra(.001,.006),R()**2*.32,sr);nivel([d],.72); }],
    corteLoop: granos(3,390,620,4000,.2,1.5,2,1.4),
    adhesivo: [.36, ([d],sr)=>{ruido(d,sr,900,5200,1);vaiven(d,sr,57,.04);nivel([d],.7);for(let k=0;k<44;k++)grano(d,ra(0,.30)*sr|0,rlog(1250,5200),ra(.0003,.0016),R()**2*.36,sr);for(let i=0;i<d.length;i++)d[i]*=Math.sin(Math.PI*i/d.length)**.7;nivel([d],.74);}],
    despega: [.33,([d],sr)=>{grano(d,0,190,.014,.8,sr);for(let k=0;k<25;k++)grano(d,ra(0,.075)*sr|0,rlog(1100,5700),ra(.0004,.002),R()**2*.65,sr);for(let i=0;i<3;i++)gota(d,ra(.04,.16)*sr|0,ra(240,560),.08,.13,.4,sr);nivel([d],.75);}],
    cristalSeco: [.72,([d],sr)=>{for(let k=0;k<7;k++){let p=ra(0,.1)*sr|0;grano(d,p,rlog(1000,5200),ra(.008,.024),ra(.05,.3),sr);grano(d,p,ra(160,500),.006,ra(.05,.16),sr)}for(let k=0;k<12;k++)grano(d,ra(.05,.4)*sr|0,rlog(700,3200),ra(.005,.018),ra(.02,.2),sr);nivel([d],.58);}],
    masaWet: [2.8, (L,sr)=>{for(const d of L){for(let k=0;k<112;k++)gota(d,R()*d.length|0,rlog(90,510),ra(.03,.12),R()**1.5,.9,sr,1);const z=new Float32Array(d.length);ruido(z,sr,120,1100,1);nivel([z],.2);for(let i=0;i<d.length;i++)d[i]+=z[i];cose(d,sr);}nivel(L,.69);}],
    masaPull: [.55,([d],sr)=>{gota(d,0,112,.35,.65,.9,sr);for(let k=0;k<17;k++)gota(d,ra(.025,.42)*sr|0,rlog(150,700),ra(.018,.08),R()**2*.4,1,sr);nivel([d],.71);}],
    masaBubble: [.23,([d],sr)=>{gota(d,0,190,.14,.85,-.4,sr);grano(d,0,940,.003,.32,sr);for(let k=0;k<8;k++)gota(d,ra(.02,.17)*sr|0,rlog(250,690),.042,R()**2*.25,.5,sr);nivel([d],.72);}],
    orbitBell: [.95,([d],sr)=>{for(let i=0;i<d.length;i++){let t=i/sr;d[i]=(Math.sin((Math.PI*2)*440*t)+.23*Math.sin((Math.PI*2)*880*t)+.09*Math.sin((Math.PI*2)*1320*t))*Math.min(1,t*100)*Math.exp(-t*4.6)}nivel([d],.55);}],
    orbitBass: [1.8,([d],sr)=>{for(let i=0;i<d.length;i++){let t=i/sr;d[i]=(Math.sin((Math.PI*2)*110*t)+.23*Math.sin((Math.PI*2)*220*t))*Math.min(1,t*14)*Math.exp(-t*2.9)}nivel([d],.5);}],
    // Coquito
    // Felpa: una caricia redonda y calientita, sin siseo
    felpa: [6, (L, sr) => { for (const d of L) { ruido(d, sr, 110, 420, 1); vaiven(d, sr, 1.6, .4); cose(d, sr); } nivel(L, .8); }],
    // Peine de madera: dientes redonditos que van pasando uno por uno, como gotitas secas
    dientes: [6, (L, sr) => { let t = 0; while (t < 5.9) { const f = ra(330, 560), a = ra(.35, 1) * (.65 + .35 * Math.sin(t * 2.1)), p = t * sr | 0, dur = ra(.05, .085); L.forEach((d) => gota(d, p, f * ra(.995, 1.005), dur, a * ra(.8, 1), .12, sr, 1)); t += ra(.06, .1); } nivel(L, .7); }],
    // Golpecitos de la colita contra el cojín
    colita: [1.5, ([d], sr) => { [0, .24, .47, .73].forEach((t, i) => { const p = t * sr | 0, a = [1, .8, .65, .45][i]; gota(d, p, ra(92, 104), .17, a, -.15, sr); gota(d, p, 210, .05, a * .22, -.2, sr); }); nivel([d], .6); }],
    espuma: granos(4, 3600, 1500, 5200, .15, .6, 3.4, 1.4), regadera: [4, (L, sr) => { for (const d of L) { ruido(d, sr, 300, 1700, 1); nivel([d], .5); for (let i = 0; i < 4 * 90; i++) gota(d, R() * d.length | 0, rlog(500, 1800), ra(.008, .03), Math.pow(R(), 3) * .5, .3, sr, 1); cose(d, sr); } nivel(L, .8); }],
    respira: [4.6, ([d], sr) => { ruido(d, sr, 220, 1100, 1); nivel([d], .7); for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] *= t < 1.7 ? .5 * Math.sin(t / 1.7 * Math.PI) ** 1.5 : t > 1.9 && t < 4.2 ? .85 * Math.sin(Math.pow((t - 1.9) / 2.3, .65) * Math.PI) ** 1.5 : 0; } }],
    // Cositas
    // Squishies: cada material tiene su forma de hundirse (Ap), de soltarse (So) y de estirarse (Es)
    espumaAp: [.6, ([d], sr) => { grano(d, 0, 88, .04, .5, sr); for (let i = 0; i < 260; i++) grano(d, Math.pow(R(), 1.2) * .42 * sr | 0, rlog(260, 1300), ra(.001, .004), R() ** 2, sr); for (let i = 0; i < d.length; i++) d[i] *= Math.min(1, i / sr / .03) * Math.exp(-i / sr * 2.6); nivel([d], .55); }],
    espumaSo: [.9, ([d], sr) => { for (let i = 0; i < 150; i++) grano(d, R() * .7 * sr | 0, rlog(300, 1500), ra(.001, .003), R() ** 2, sr); for (let i = 0; i < d.length; i++) d[i] *= Math.sin(i / d.length * Math.PI) ** 1.5; nivel([d], .4); }],
    espumaEs: granos(4, 300, 260, 1300, 1, 4, 2.4, 1),
    gelatinaAp: [.8, ([d], sr) => { tiembla(d, sr, 142, 8.5, .2, 5.5, 0); for (let i = 0; i < 3; i++) gota(d, ra(.02, .2) * sr | 0, ra(210, 400), ra(.08, .14), .28, .5, sr); nivel([d], .55); }],
    gelatinaSo: [1, ([d], sr) => { tiembla(d, sr, 178, 8.5, .27, 4.2, .5); nivel([d], .5); }],
    gelatinaEs: [4, ([d], sr) => { for (let i = 0; i < 56; i++) gota(d, R() * d.length | 0, rlog(170, 480), ra(.08, .17), ra(.15, .7), .4, sr, 1); nivel([d], .6); }],
    mochiAp: [.5, ([d], sr) => { gota(d, 0, 118, .22, .9, -.25, sr); for (let i = 0; i < 12; i++) gota(d, ra(.04, .28) * sr | 0, rlog(340, 850), ra(.02, .045), ra(.05, .2), .9, sr); nivel([d], .55); }],
    mochiSo: [.6, ([d], sr) => { for (let i = 0; i < 16; i++) gota(d, ra(0, .16) * sr | 0, rlog(420, 980), ra(.015, .035), ra(.05, .2), 1, sr); let f = 0; const n = .15 * sr | 0; for (let i = 0; i < n; i++) { const t = i / n; f += 2 * Math.PI * (150 + 190 * t * t) / sr; d[i + (.05 * sr | 0)] += Math.sin(f) * Math.sin(t * Math.PI) * .6; } gota(d, .2 * sr | 0, 390, .1, .5, .3, sr); nivel([d], .5); }],
    mochiEs: [4, ([d], sr) => { for (let i = 0; i < 170; i++) gota(d, R() * d.length | 0, rlog(320, 950), ra(.018, .045), R() ** 1.6, 1, sr, 1); nivel([d], .6); }],
    brillosAp: [.8, ([d], sr) => { gota(d, 0, 205, .2, .4, .2, sr); for (let i = 0; i < 46; i++) grano(d, Math.pow(R(), 1.5) * .5 * sr | 0, rlog(1500, 3700), ra(.004, .011), R() ** 1.6 * .6, sr); nivel([d], .55); }],
    brillosSo: [.9, ([d], sr) => { for (let i = 0; i < 30; i++) grano(d, R() * .6 * sr | 0, rlog(1700, 3900), ra(.005, .013), R() ** 1.6 * Math.exp(-i / 30), sr); nivel([d], .45); }],
    brillosEs: granos(4, 85, 1500, 3800, 4, 11, 2.2, 1),
    // Estrellita: vidrio muy fino que apenas se toca y se queda brillando
    estrella: [2.6, (L, sr) => { L.forEach((d, c) => { for (const [m, a, tau] of [[1, .7, .62], [1.004, .3, .7], [2.76, .2, .26], [5.4, .05, .09]]) { const w = 2 * Math.PI * 1046.5 * m * (c ? 1.0012 : 1) / sr; for (let i = 0; i < d.length; i++) { const t = i / sr; d[i] += Math.sin(w * i) * a * Math.min(1, t / .007) * Math.exp(-t / tau); } } }); nivel(L, .5); }],
    aprieta: [.42, ([d], sr) => { ruido(d, sr, 160, 1000, 1); nivel([d], .6); for (let i = 0; i < 46; i++) grano(d, ra(.02, .3) * sr | 0, rlog(500, 2200), ra(.001, .003), R() * .25, sr); for (let i = 0; i < d.length; i++) { const t = i / d.length; d[i] *= Math.sin(Math.pow(t, .55) * Math.PI) ** 1.4; } nivel([d], .6); }],
    plastico: [1, ([d], sr) => { for (let k = 0; k < 15; k++) { const p = ra(0, .8) * sr; for (let i = 0; i < 26; i++) grano(d, p + R() ** 2 * .09 * sr | 0, rlog(1500, 7000), ra(.0003, .0016), R() ** 2, sr); } for (let i = 0; i < d.length; i++) d[i] *= Math.sin(i / d.length * Math.PI); nivel([d], .5); }],
    hoja: [.8, ([d], sr) => { ruido(d, sr, 900, 5200, 1); vaiven(d, sr, 34, .02); nivel([d], .7); for (let i = 0; i < 90; i++) grano(d, ra(0, .7) * sr | 0, rlog(1300, 5200), ra(.0004, .002), R() ** 2 * .7, sr); for (let i = 0; i < d.length; i++) d[i] *= Math.sin(i / d.length * Math.PI) ** .8; nivel([d], .55); }],
    madera: [.16, ([d], sr) => { grano(d, 0, ra(190, 230), .02, .8, sr); grano(d, 0, ra(430, 520), .011, .5, sr); grano(d, 0, ra(900, 1200), .005, .3, sr); nivel([d], .6); }],
    mullido: [.22, ([d], sr) => { grano(d, 0, 92, .035, 1, sr); const r = new Float32Array(sr * .09 | 0); ruido(r, sr, 200, 1300, 1); nivel([r], .4); for (let i = 0; i < r.length; i++) d[i] += r[i] * Math.exp(-i / sr / .02); nivel([d], .7); }],
  };
  // Arrullo: el "mmm" contento de un perrito chiquito, muy suave y con airecito
  const arrullo = (f0, sube, dur) => [dur + .25, ([d], sr) => { let f = 0, y = 0; const n = dur * sr | 0, v = ra(4.6, 5.6); for (let i = 0; i < n; i++) { const t = i / n, s = i / sr, h = f0 * (1 + sube * Math.sin(Math.PI * Math.pow(t, .8)) - .1 * t) * (1 + .008 * Math.sin(2 * Math.PI * v * s)); f += 2 * Math.PI * h / sr; const e = Math.pow(Math.sin(Math.PI * Math.pow(t, .7)), 1.6); y += ((R() * 2 - 1) - y) * .07; d[i] = (Math.sin(f) + .2 * Math.sin(2 * f) + .05 * Math.sin(3 * f) + y * .22) * e; } nivel([d], .6); }];
  [[340, .2, .55], [385, .14, .42], [310, .27, .7], [365, -.12, .6], [330, .1, .36]].forEach((q, i) => { RECETA['arrullo' + i] = arrullo(...q); });
  for (let i = 0; i < 10; i++) RECETA['pop' + i] = pop();
  for (let i = 0; i < 10; i++) RECETA['plip' + i] = plip();
  const DOS = new Set(['arenaFina', 'arenaGruesa', 'arenaShh', 'arroyo', 'chapoteo', 'hondo', 'felpa', 'dientes', 'espuma', 'regadera', 'brisa', 'estrella']);
  function bufer(n) { if (!B[n]) { const [s, f] = RECETA[n], c = DOS.has(n) ? 2 : 1, b = AC.createBuffer(c, s * AC.sampleRate | 0, AC.sampleRate); f(Array.from({ length: c }, (_, i) => b.getChannelData(i)), AC.sampleRate); B[n] = b; } return B[n]; }

  // Suena de un lado o del otro según dónde está el dedo (con audífonos se nota mucho)
  function cadena(vol, lado, humedo, zen, seco=false) {
    const g = AC.createGain(); g.gain.value = vol; let fin = g;
    if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(lado, -1, 1) * .75; g.connect(p); fin = p; g.lado = p; }
    fin.connect(seco?salidaSeca:salida); if (humedo) { const h = AC.createGain(); h.gain.value = humedo; fin.connect(h).connect(zen ? jardin : eco); }
    return g;
  }
  function toca(n, { vol = .5, vel = 1, lado = 0, eco: h = .15, en = 0, zen } = {}) {
    if (!listo()) return; const s = AC.createBufferSource(); s.buffer = bufer(n); s.playbackRate.value = vel; s.connect(cadena(vol, lado, h, zen,['crujido','corteJabon','adhesivo','despega','cristalSeco'].includes(n))); s.start(AC.currentTime + en);
  }

  // Texturas continuas: siguen la velocidad del dedo y se callan cuando se detiene. [búfer, volumen, ritmo base, cuánto acelera]
  const CAPAS = {
    crujiente: [['corteLoop',.34,.83,.44],['arenaGruesa',.18,.78,.3]], tallado: [['corteLoop',.30,.8,.3]], masa: [['masaWet',.36,.72,.4]],
    dedo: [['arenaFina', .2, .75, .15], ['arenaGruesa', .12, .7, .2], ['arenaShh', .2, .7, .2]],
    rastrillo: [['arenaFina', .17, .62, .15], ['arenaGruesa', .2, .55, .2], ['arenaShh', .24, .55, .18]],
    monte: [['arenaFina', .24, .9, .12], ['arenaShh', .12, .95, .12]],
    agua: [['chapoteo', .16, .7, .2]], arroyo: [['arroyo', .27, 1, 0]], hondo: [['hondo', .17, 1, 0]],
    espumaEs: [['espumaEs', .3, .85, .2]], gelatinaEs: [['gelatinaEs', .3, .8, .25]], mochiEs: [['mochiEs', .26, .8, .25]], brillosEs: [['brillosEs', .5, .85, .2], ['gelatinaEs', .1, .75, .2]],
    pelo: [['felpa', .3, .9, .12]], cepillo: [['dientes', .2, .8, .3], ['felpa', .16, .9, .1]],
    enjabona: [['mochiEs', .1, .8, .2], ['felpa', .2, .85, .12]], regadera: [['regadera', .16, 1, 0]], duerme: [['respira', .2, 1, 0]],
  };
  function roce(tipo) {
    let C = null, v = 0;
    return {
      // v de 0 a 1, lado de -1 a 1. Llámalo en cada cuadro.
      pon(fuerza, lado = 0) {
        if (!S.sonido) return; if (!C) { if (fuerza < .02 || !listo()) return; C = CAPAS[tipo].map(([n, vol, r, a]) => { const s = AC.createBufferSource(), b = bufer(n), g = cadena(0, lado, .12); s.buffer = b; s.loop = true; s.connect(g); s.start(0, R() * b.duration); return { s, g, vol, r, a }; }); }
        const t = AC.currentTime, baja = fuerza < v; v = fuerza;
        for (const c of C) { c.g.gain.setTargetAtTime(c.vol * Math.pow(fuerza, .6), t, c.a ? (baja ? .22 : .09) : 1.4); /* entra y se va suave, nunca de golpe */ if (c.a) c.s.playbackRate.setTargetAtTime(c.r + c.a * fuerza, t, .05); if (c.g.lado) c.g.lado.pan.setTargetAtTime(clamp(lado, -1, 1) * .75, t, .05); }
      },
      fin() { if (!C) return; const t = AC.currentTime; for (const c of C) { c.g.gain.setTargetAtTime(0, t, .3); try { c.s.stop(t + 2); } catch {} } C = null; },
    };
  }

  let ult = 0, ultMimo = -9999; const alAzar = n => n + (R() * 10 | 0);
  return {
    toca, roce, despierta,
    // Si truena varias seguidas, cada una suena más quedito
    pop(tam = 1, lado = 0) { const t = performance.now(), d = t - ult; if (d < 55) return; ult = t; toca(alAzar('pop'), { vol: d < 160 ? .15 : .27, vel: ra(.86, .98) / Math.pow(tam, .4), lado, eco: .16 }); },
    gota: (lado = 0, tam = 1, vol = .26) => toca(alAzar('plip'), { vol, vel: ra(.82, 1.08) / tam, lado, eco: .85, zen: true }),
    // Estrellitas: `alto` de 0 a 1 (arriba del cielo, más agudo). `n` destellos que caen uno tras otro
    estrella(alto = .5, lado = 0, n = 1, vol = .2) {
      const E = [.75, .841, 1, 1.122, 1.26, 1.498, 1.682, 2], b = Math.round(alto * 5);
      for (let i = 0; i < n; i++) toca('estrella', { vol: vol * Math.pow(.62, i), vel: E[Math.min(7, b + (i ? [2, 1, 3][(i - 1) % 3] : 0))], lado: clamp(lado + (i ? ra(-.4, .4) : 0), -1, 1), en: i * ra(.13, .2), eco: .55, zen: true });
    },
    // Coquito contento: un arrullito y, a veces, la colita. Con espacio entre uno y otro para que no canse
    mimito(lado = 0, ya = false) { const t = performance.now(); if (!ya && t - ultMimo < 4200) return; ultMimo = t + ra(0, 2200); toca('arrullo' + (R() * 5 | 0), { vol: .15, vel: ra(.95, 1.07), lado: lado * .4, eco: .22 }); if (ya || R() < .45) toca('colita', { vol: .3, vel: ra(.9, 1.05), en: .55, eco: .12 }); },
    // Lápiz: `n` rayones de ida y vuelta en `dur` segundos
    lapiz(dur, n, lado = 0) {
      if (!listo()) return; const b = bufer('papel'), t0 = AC.currentTime + .01, paso = dur / n;
      for (let i = 0; i < n; i++) { const s = AC.createBufferSource(), g = cadena(0, lado, .07), t = t0 + i * paso, v = (i % 2 ? .18 : .26) * ra(.8, 1.1); s.buffer = b; s.playbackRate.value = (i % 2 ? 1.12 : .92) * ra(.95, 1.05); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + paso * .4); g.gain.linearRampToValueAtTime(v * .7, t + paso * .75); g.gain.linearRampToValueAtTime(.0001, t + paso * .98); s.connect(g); s.start(t, R() * 2, paso + .02); }
    },
    prepara(...L) { if (listo()) setTimeout(() => { if (AC) L.forEach(bufer); }, 60); },
    vol() { if (AC) maestro.gain.setTargetAtTime(fuerza(), AC.currentTime, .08); },
    calla() { if (AC) AC.suspend().catch(() => {}); try { navigator.audioSession.type = 'auto'; } catch {} },
    prende() { try { navigator.audioSession.type = 'playback'; } catch {} despierta(); },
    // Para el ambiente y la musiquita (temporada.js)
    bus: () => listo() && { AC, salida, jardin, bufer }, util: { grano, gota, ruido, vaiven, cose, nivel, ra, rlog },
    receta(n, r) { RECETA[n] = r; DOS.add(n); },
    _prueba: () => { listo(); return { AC, salida: maestro, bufer, nombres: Object.keys(RECETA) }; },
  };
})();
const POPS = Array.from({ length: 10 }, (_, i) => 'pop' + i), PLIPS = Array.from({ length: 10 }, (_, i) => 'plip' + i);
const callar = () => ASMR.calla();
