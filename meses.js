/* Mapa de meses: cada día 9 se desbloquea un mes nuevo. Navidad, Año Nuevo y el aniversario también aparecen en el ruta.
   Todo se agrupa por año, así que se puede seguir agregando sin que se amontone.
   Las fechas están en hora de CDMX (UTC-6). Para revisarlo todo antes, agrega ?preview al enlace.
   Cada mes abierto arma un ramo al desplegarse. Para cambiarlo, pon en ramo: el nombre de otra receta (están más abajo).
   Para agregar un mes nuevo, añade una línea a "meses" con [año, mes, día], el título y el texto. */
(function () {
  const contenedor = document.getElementById("mapa-meses");
  if (!contenedor) return;
  const vistaPrevia = window.TODO_ABIERTO; // ver candado.js
  const ahora = Date.now();
  const dia = 86400000;
  const abreCDMX = (f) => Date.UTC(f[0], f[1] - 1, f[2], 6);

  // Meses (cada día 9). Los textos son borradores para que los cambies.
  const meses = [
    { f: [2026, 11, 9], titulo: "Feliz primer mes", ramo: "gerberas", texto: "Un mes. Parece poco, pero ya tengo un montón de cosas que quiero recordarte." },
    { f: [2026, 12, 9], titulo: "Feliz segundo mes", ramo: "navidad", texto: "Dos meses. Y cada vez me cuesta menos imaginar el siguiente." },
    { f: [2027, 1, 9], titulo: "Feliz tercer mes", ramo: "jarron", texto: "Tres meses. Ya empiezo a conocer tus manías, y me encantan." },
    { f: [2027, 2, 9], titulo: "Feliz cuarto mes", ramo: "rosas", texto: "Cuatro meses de risas, de planes y de llamadas que se alargan." },
    { f: [2027, 3, 9], titulo: "Feliz quinto mes", ramo: "amarillo", texto: "Cinco meses. Gracias por dejarme ser parte de tus días." },
    { f: [2027, 4, 9], titulo: "Feliz medio año", ramo: "primavera", texto: "Seis meses. Medio año contigo y ganas de seguir." },
    { f: [2027, 5, 9], titulo: "Feliz séptimo mes", ramo: "lirios", texto: "Siete meses. Lo bonito es que cada mes se siente más nuestro." },
    { f: [2027, 6, 9], titulo: "Feliz octavo mes", ramo: "nocheEstrellada", texto: "Ocho meses. Ya no me imagino el mapa sin ti." },
    { f: [2027, 7, 9], titulo: "Feliz noveno mes", ramo: "silvestre", texto: "Nueve meses. Casi un año, y todavía me sorprendes." },
    { f: [2027, 8, 9], titulo: "Feliz décimo mes", ramo: "girasoles", texto: "Diez meses. Ya casi llegamos a nuestro aniversario." },
    { f: [2027, 9, 9], titulo: "Feliz onceavo mes", ramo: "amarilloLirios", texto: "Once meses. Lo que sigue lo quiero celebrar contigo, de cerca." }
  ];

  // ── Ramos ── hechos con las flores de los ramos que le han gustado a Fer.
  // Receta: grandes (3), medianas (5), chicas (7), varitas (7, de adentro hacia las orillas), botones altos (0 a 2) y envoltura.
  // Flores: gerbera-rosa, gerbera-fucsia, gerbera-sol, girasol, lirio-rosa, lirio-rojo, lirio-sol, rosa-blanca, rosa-sol, rosa-roja,
  //         astro-blanca, astro-rosa, pompon, nochebuena, tulipan-rosa, tulipan-lila, tulipan-rojo, peonia, clavel-rosa,
  //         clavel-rojo, clavel-blanco, margarita, dalia, hortensia, iris. Varitas: nube, statice, statice-lila, solidago, encaje, lavanda, eucalipto, almendro. Botones: boton-verde, boton-rosa.
  const recetas = {
    gerberas: { flores: "gerberas rosas, pompones y nube", grandes: ["gerbera-rosa", "gerbera-rosa", "gerbera-fucsia"], medianas: ["gerbera-fucsia", "astro-rosa", "pompon", "gerbera-fucsia", "astro-blanca"], chicas: ["pompon", "astro-blanca", "pompon", "astro-rosa", "pompon", "astro-blanca", "astro-rosa"], varitas: ["nube", "statice-lila", "nube", "nube", "statice", "statice", "nube"], botones: ["boton-rosa"], papel: "celofan" },
    lirios: { flores: "lirios rosas y gerberas", grandes: ["gerbera-rosa", "lirio-rosa", "lirio-rosa"], medianas: ["gerbera-fucsia", "peonia", "pompon", "astro-blanca", "clavel-rosa"], chicas: ["astro-blanca", "astro-rosa", "pompon", "astro-blanca", "astro-blanca", "pompon", "astro-rosa"], varitas: ["nube", "nube", "statice", "statice-lila", "statice", "nube", "statice-lila"], botones: ["boton-rosa", "boton-verde"], papel: "rosa" },
    jarron: { flores: "girasol, lirios amarillos y rosas rojas", grandes: ["girasol", "rosa-roja", "lirio-sol"], medianas: ["lirio-sol", "astro-rosa", "astro-blanca", "astro-rosa", "rosa-roja"], chicas: ["astro-rosa", "astro-blanca", "astro-rosa", "astro-blanca", "astro-rosa", "astro-rosa", "astro-blanca"], varitas: ["solidago", "solidago", "statice", "statice", "statice-lila", "solidago", "solidago"], botones: ["boton-verde", "boton-verde"], papel: "jarron" },
    girasoles: { flores: "girasoles con rosas blancas y amarillas", grandes: ["girasol", "rosa-sol", "rosa-blanca"], medianas: ["girasol", "rosa-blanca", "rosa-blanca", "rosa-sol", "astro-blanca"], chicas: ["rosa-sol", "rosa-blanca", "rosa-sol", "astro-blanca", "astro-blanca", "rosa-blanca", "rosa-sol"], varitas: ["encaje", "encaje", "encaje", "nube", "nube", "encaje", "encaje"], botones: ["boton-verde"], papel: "verde" },
    rosas: { flores: "rosas rojas y blancas, lirios rojos y tulipanes", grandes: ["rosa-roja", "lirio-rojo", "rosa-blanca"], medianas: ["tulipan-rosa", "clavel-rosa", "tulipan-rojo", "rosa-blanca", "rosa-roja"], chicas: ["astro-rosa", "astro-blanca", "astro-rosa", "astro-blanca", "astro-rosa", "astro-blanca", "astro-rosa"], varitas: ["nube", "nube", "statice", "statice", "nube", "encaje", "encaje"], botones: ["boton-rosa"], papel: "celofan" },
    navidad: { flores: "nochebuenas, lirios rojos y rosas blancas", grandes: ["nochebuena", "lirio-rojo", "nochebuena"], medianas: ["lirio-rojo", "clavel-blanco", "rosa-blanca", "rosa-blanca", "clavel-rojo"], chicas: ["rosa-blanca", "clavel-rojo", "astro-blanca", "astro-blanca", "clavel-rojo", "astro-blanca", "clavel-blanco"], varitas: ["nube", "eucalipto", "eucalipto", "eucalipto", "eucalipto", "nube", "nube"], botones: [], papel: "vino" },
    primavera: { flores: "tulipanes, peonías y flor de almendro", grandes: ["peonia", "tulipan-rosa", "tulipan-lila"], medianas: ["tulipan-lila", "hortensia", "tulipan-rosa", "clavel-rosa", "margarita"], chicas: ["margarita", "clavel-rosa", "margarita", "astro-rosa", "margarita", "clavel-blanco", "astro-blanca"], varitas: ["almendro", "almendro", "eucalipto", "lavanda", "lavanda", "eucalipto", "almendro"], botones: [], papel: "lila" },
    nocheEstrellada: { flores: "girasol, iris, hortensias y flor de almendro", grandes: ["girasol", "iris", "iris"], medianas: ["iris", "hortensia", "hortensia", "margarita", "girasol"], chicas: ["margarita", "astro-blanca", "pompon", "margarita", "pompon", "astro-blanca", "clavel-blanco"], varitas: ["almendro", "almendro", "lavanda", "almendro", "lavanda", "lavanda", "almendro"], botones: [], papel: "noche" },
    silvestre: { flores: "dalias, margaritas, claveles y lavanda", grandes: ["dalia", "margarita", "dalia"], medianas: ["margarita", "clavel-rosa", "clavel-blanco", "peonia", "margarita"], chicas: ["pompon", "margarita", "astro-rosa", "margarita", "margarita", "astro-blanca", "clavel-rosa"], varitas: ["lavanda", "lavanda", "eucalipto", "lavanda", "encaje", "eucalipto", "lavanda"], botones: [], papel: "kraft" },
    amarillo: { flores: "flores amarillas: girasol, gerbera y solidago", grandes: ["girasol", "gerbera-sol", "gerbera-sol"], medianas: ["girasol", "pompon", "rosa-sol", "rosa-sol", "pompon"], chicas: ["pompon", "rosa-sol", "rosa-sol", "pompon", "pompon", "pompon", "rosa-sol"], varitas: ["solidago", "solidago", "solidago", "solidago", "encaje", "solidago", "solidago"], botones: ["boton-verde"], papel: "amarillo" },
    amarilloLirios: { flores: "flores amarillas: lirios, girasol y rosas", grandes: ["girasol", "lirio-sol", "lirio-sol"], medianas: ["lirio-sol", "rosa-sol", "gerbera-sol", "gerbera-sol", "rosa-sol"], chicas: ["pompon", "pompon", "pompon", "rosa-sol", "rosa-sol", "pompon", "pompon"], varitas: ["solidago", "solidago", "encaje", "solidago", "solidago", "solidago", "solidago"], botones: ["boton-verde", "boton-verde"], papel: "amarillo" }
  };

  // Azar fijo, para que cada flor salga siempre igual
  let semilla = 7; const az = (a, b) => { semilla = (semilla * 16807) % 2147483647; return a + (semilla / 2147483647) * (b - a); };
  const f1 = (n) => n.toFixed(1), rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), giro = (g, s) => `<g transform="rotate(${f1(g)})">${s}</g>`;
  const punto = (x, y, r, c) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${c}"/>`;
  const petalo = (l, a, c, linea, punta = .92) => `<path d="M0 0C${f1(-a)} ${f1(-l * .35)} ${f1(-a)} ${f1(-l * punta)} 0 ${f1(-l)}C${f1(a)} ${f1(-l * punta)} ${f1(a)} ${f1(-l * .35)} 0 0Z" fill="${c}"/>${linea ? `<path d="M0 ${f1(-l * .42)}V${f1(-l * .84)}" stroke="${linea}" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>` : ""}`;

  const gerbera = (t) => rep(20, (i) => giro(i * 18, petalo(98, 14, t[0], t[3]) + (t[4] ? `<path d="M-6 -93Q0 -101 6 -93Q0 -96 -6 -93Z" fill="${t[4]}"/>` : ""))) + rep(18, (i) => giro(i * 20 + 9, petalo(84, 13, t[1], t[3]) + (t[4] ? `<path d="M-5.5 -79Q0 -87 5.5 -79Q0 -82 -5.500 -79Z" fill="${t[4]}"/>` : ""))) + rep(24, (i) => giro(i * 15, petalo(47, 5, t[2]))) + rep(30, (i) => giro(i * 12, punto(0, -30, 2.6, i % 2 ? "#e9a94f" : "#c96a4a"))) + `<circle r="25" fill="#4a1c2a"/>` + rep(26, (i) => { const a = i * 2.4, d = Math.sqrt(i / 26) * 21; return punto(Math.cos(a) * d, Math.sin(a) * d, 1.8, "#7d3445"); });
  const girasol = rep(17, (i) => giro(i * 21.2, petalo(99, 17, "#eeb013", "#cf8f0c", .74))) + rep(17, (i) => giro(i * 21.2 + 10.6, petalo(90, 16, i % 3 ? "#fccc27" : "#ffd84a", "#dc9e12", .74))) + `<circle r="43" fill="#3b2114"/>` + rep(90, (i) => { const a = i * 2.4, d = 41 * Math.sqrt(i / 90); return punto(Math.cos(a) * d, Math.sin(a) * d, 2.2, i < 18 ? "#5d6a2c" : i < 48 ? "#54301b" : i % 2 ? "#8a5428" : "#6d3f20"); });
  // Rosa: capas de pétalos que se van cerrando
  const rosa = (t) => [[64, 41, 5, 0], [50, 38, 5, 36], [36, 33, 5, 8], [24, 27, 4, 40], [13, 20, 3, 15]].map(([d, r, n, g], k) => rep(n, (i) => giro(i * 360 / n + g, `<ellipse cy="${-d}" rx="${f1(r * 1.13)}" ry="${r}" fill="${t[3]}"/><ellipse cy="${-d - 4}" rx="${f1(r * 1.06)}" ry="${f1(r * .94)}" fill="${t[Math.min(2, Math.floor((k + i % 2) / 2))]}"/>`))).join("") + `<circle r="17" fill="${t[2]}"/><path d="M-11 3C-12 -11 9 -14 11 -1C12 9 -3 11 -4 2C-4 -4 4 -5 4 0" fill="none" stroke="${t[3]}" stroke-width="3" stroke-linecap="round"/>`;
  // Lirio: seis pétalos anchos con vena, garganta verde y anteras cafés
  const lirio = (t) => { const p = (a, l) => `<path d="M0 0C${-a * .5} -14 ${-a * 1.25} ${-l * .5} ${-a * .72} ${-l * .78}C${-a * .45} ${-l * .93} -7 ${-l * .97} 5 ${-l}C${a * .5} ${-l * .93} ${a * 1.2} ${-l * .62} ${a} ${-l * .42}C${a * .7} ${-l * .2} ${a * .3} -10 0 0Z" fill="${t[0]}"/><path d="M0 0C${-a * .3} ${-l * .3} ${-a * .62} ${-l * .55} 2 ${-l * .92}C${a * .7} ${-l * .6} ${a * .42} ${-l * .3} 0 0Z" fill="${t[1]}"/><path d="M0 -8Q-3 ${-l * .5} 3 ${-l * .88}" stroke="${t[2]}" stroke-width="2.4" fill="none" stroke-linecap="round"/>${t[4] ? rep(7, () => punto(az(-9, 9), -az(24, 48), 1.4, t[2])) : ""}`; return [30, 150, 270].map((g) => giro(g, p(29, 97))).join("") + [90, 210, 330].map((g) => giro(g, p(36, 99))).join("") + rep(6, (i) => giro(i * 60, petalo(25, 5, t[3]))) + [-62, -34, -8, 20, 48, 74].map((g, i) => giro(g, `<path d="M0 0Q5 -24 0 ${-44 - i % 2 * 7}" stroke="#e6e39a" stroke-width="2.6" fill="none"/><ellipse cy="${-46 - i % 2 * 7}" rx="3.8" ry="9.5" transform="rotate(${i % 2 ? 24 : -18} 0 ${-46 - i % 2 * 7})" fill="#5a2a18"/>`)).join("") + giro(7, `<path d="M0 0Q-4 -30 0 -60" stroke="#c8d68a" stroke-width="3.6" fill="none"/><circle cy="-61" r="5" fill="#8d6f86"/>`); };
  const astro = (t) => [0, 120, 240].map((g) => giro(g + 60, `<path d="M0 0C-30 -20 -48 -62 -22 -88Q-9 -96 0 -87Q9 -96 22 -88C48 -62 30 -20 0 0Z" fill="${t[0]}"/><path d="M0 -8C-13 -36 -11 -64 0 -80C11 -64 13 -36 0 -8Z" fill="${t[1]}"/>`)).join("") + [0, 120, 240].map((g, k) => giro(g, `<path d="M0 0C-20 -30 -26 -70 0 -97C26 -70 20 -30 0 0Z" fill="${t[2]}"/>${k ? `<path d="M0 -14C-11 -34 -11 -54 0 -68C11 -54 11 -34 0 -14Z" fill="#f8dc6c"/>` : ""}${[[-9, -44], [-5, -58], [0, -40], [5, -58], [9, -46], [0, -72]].map(([x, y]) => `<path d="M${x} ${y}l${x * .15} -11" stroke="#7c2744" stroke-width="2.6" stroke-linecap="round"/>`).join("")}`)).join("") + rep(5, (i) => giro(i * 30 - 60, `<path d="M0 0V-24" stroke="#e9c6cf" stroke-width="2"/><circle cy="-25" r="2.8" fill="#8a7a52"/>`));
  const pompon = rep(24, (i) => giro(i * 15, petalo(97, 10, "#e8b90f"))) + rep(20, (i) => giro(i * 18 + 7, petalo(80, 10, "#f7cf1f", "#dba90e"))) + rep(16, (i) => giro(i * 22.5, petalo(60, 9, "#ffe04a", "#e6b91a"))) + rep(11, (i) => giro(i * 32.7, petalo(38, 7, "#fdec84"))) + `<circle r="14" fill="#c3cc45"/>`;

  const nochebuena = rep(6, (i) => giro(i * 60 + 30, petalo(100, 27, "#a91226", "#7c0b1a", .6))) + rep(6, (i) => giro(i * 60, petalo(88, 25, "#cf1f33", "#94101f", .6))) + rep(5, (i) => giro(i * 72 + 15, petalo(56, 17, "#e63c47", "#a91226", .6))) + rep(9, (i) => punto(Math.cos(i * 2.4) * (3 + i * 1.3), Math.sin(i * 2.4) * (3 + i * 1.3), 5, i % 3 ? "#f3c93a" : "#9db843"));
  const tulipan = (t) => `<path d="M-50 -58C-72 -4 -62 62 0 76C62 62 72 -4 50 -58C34 -46 26 -34 20 -20L0 -64L-20 -20C-26 -34 -34 -46 -50 -58Z" fill="${t[2]}"/><path d="M-54 -60C-74 0 -62 60 -2 76C-14 40 -18 -18 -54 -60Z" fill="${t[1]}"/><path d="M54 -60C74 0 62 60 2 76C14 40 18 -18 54 -60Z" fill="${t[1]}"/><path d="M0 -74C-46 -30 -44 48 0 76C44 48 46 -30 0 -74Z" fill="${t[0]}"/><path d="M0 -50V56M-18 -20Q-24 20 -10 54M18 -20Q24 20 10 54" stroke="${t[1]}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>`;
  // Pétalo de orilla rizada, para claveles y peonías
  const rizado = (l, a, c, o, n) => { let d = "M0 0"; for (let i = 0; i <= n; i++) { const q = -a + 2 * a * i / n, u = l * (i % 2 ? .9 : 1); d += `L${f1(Math.sin(q) * u)} ${f1(-Math.cos(q) * u)}`; } return `<path d="${d}Z" fill="${c}" stroke="${o}" stroke-width="2" stroke-linejoin="round"/>`; };
  const clavel = (t) => [[96, 7, 0], [80, 7, 25], [63, 6, 8], [46, 5, 40], [29, 4, 10]].map(([l, n, g], k) => rep(n, (i) => giro(i * 360 / n + g, rizado(l, 3.5 / n, t[k % 3], t[3], 8)))).join("");
  const peonia = [[72, 38, 7, 0], [60, 36, 7, 26], [47, 32, 6, 8], [35, 27, 6, 36], [23, 21, 5, 10], [11, 15, 4, 30]].map(([d, r, n, g], k) => rep(n, (i) => giro(i * 360 / n + g, `<path d="M${-r} ${-d + r * .5}C${-r * 1.15} ${-d - r * .55} ${-r * .45} ${-d - r * .8} 0 ${-d - r * .5}C${r * .45} ${-d - r * .8} ${r * 1.15} ${-d - r * .55} ${r} ${-d + r * .5}Q0 ${-d + r * 1.1} ${-r} ${-d + r * .5}Z" fill="${["#fbd5df", "#f8c0cf", "#f4a9bd", "#ef94ad", "#ea809e", "#f7c65a"][k]}" stroke="#d9728f" stroke-width="1.4" stroke-opacity=".55"/>`))).join("");
  const margarita = rep(16, (i) => giro(i * 22.5, petalo(98, 12, i % 2 ? "#fffdf6" : "#f1efe4", "#cfcab6"))) + `<circle r="27" fill="#eeb21d"/>` + rep(24, (i) => { const a = i * 2.4, d = 23 * Math.sqrt(i / 24); return punto(Math.cos(a) * d, Math.sin(a) * d, 2.4, i % 2 ? "#ffd75a" : "#d8930f"); });
  const dalia = [[99, 16, 13, "#c2453f"], [84, 16, 12.5, "#d95a4c"], [67, 14, 11.5, "#e9745c"], [50, 12, 10, "#f28f70"], [33, 9, 8, "#f8ab87"], [18, 6, 6, "#fcc9a4"]].map(([l, n, a, c], k) => rep(n, (i) => giro(i * 360 / n + k * 11, petalo(l, a, c, k < 4 ? "#a2352f" : "", .7)))).join("");
  const hortensia = `<circle r="84" fill="#5f79b8"/>` + rep(46, (i) => { const a = i * 2.4, d = 82 * Math.sqrt((46 - i) / 46), c = ["#8fa9e0", "#a9bdec", "#b7a9e4", "#c9d6f6"][i % 4]; return `<g transform="translate(${f1(Math.cos(a) * d)} ${f1(Math.sin(a) * d)}) rotate(${i * 31 % 90})">${rep(4, (k) => giro(k * 90, `<ellipse cy="-9" rx="8" ry="9.5" fill="${c}" stroke="#6f86c4" stroke-width=".9"/>`))}<circle r="2.6" fill="#f6efc9"/></g>`; });
  const iris = [0, 120, 240].map((g) => giro(g + 60, `<path d="M0 0C-26 -20 -36 -66 -14 -86Q0 -98 14 -86C36 -66 26 -20 0 0Z" fill="#8d7fd6"/><path d="M0 -8V-78M-10 -30Q-16 -56 -8 -74M10 -30Q16 -56 8 -74" stroke="#6455b4" stroke-width="2.200" fill="none"/>`)).join("") + [0, 120, 240].map((g) => giro(g, `<path d="M0 0C-22 -16 -50 -50 -38 -80C-28 -100 -10 -92 0 -98C10 -92 28 -100 38 -80C50 -50 22 -16 0 0Z" fill="#4a3fa6"/><path d="M0 -10C-14 -36 -20 -60 -10 -80M0 -10C14 -36 20 -60 10 -80" stroke="#8b80dc" stroke-width="2.600" fill="none"/><path d="M0 -8C-8 -26 -8 -46 0 -62C8 -46 8 -26 0 -8Z" fill="#f8cf3d"/>`)).join("") + `<circle r="11" fill="#b7acea"/>`;

  // Varitas: nacen en 0,0 y suben 100
  const nube = (() => { let t = "", c = ""; for (let i = 0; i < 26; i++) { const y = -az(48, 104), x = az(-1, 1) * (20 + (y + 104) * .35 + 14); t += `M0 ${f1(Math.max(y * .45, -44))}Q${f1(x * .4)} ${f1(y * .7)} ${f1(x)} ${f1(y)}`; c += punto(x, y, az(3.4, 5.4), i % 4 ? "#fffdf6" : "#ece7db") + punto(x - 1, y - 1, 1.5, "#fff"); } return `<path d="M0 0V-46${t}" stroke="#8ba584" stroke-width="1.3" fill="none"/>${c}`; })();
  const statice = (a, b, c) => { let s = "", t = "M0 0Q3 -40 0 -92"; [[0, -92], [-20, -78], [19, -72], [-13, -56], [15, -50], [-24, -46]].forEach(([x, y]) => { t += `M0 ${y + 24}L${x} ${y}`; for (let i = 0; i < 11; i++) { const u = x + az(-12, 12), v = y + az(-10, 10); s += `<g transform="translate(${f1(u)} ${f1(v)}) rotate(${f1(az(0, 90))})"><path d="M0 -6Q3 -3 6 0Q3 3 0 6Q-3 3 -6 0Q-3 -3 0 -6Z" fill="${i % 3 ? a : b}"/><circle r="1.5" fill="${i % 4 ? c : "#fbe48a"}"/></g>`; } }); return `<path d="${t}" stroke="#6f9163" stroke-width="2.4" fill="none"/>${s}`; };
  const solidago = (() => { let t = "M0 0Q-4 -50 8 -108", c = ""; for (let k = 0; k < 11; k++) { const q = k % 2 ? 1 : -1, y = -28 - k * 7, l = 36 - k * 2.4; t += `M${f1(k * .5 - 1)} ${y}q${f1(q * l * .5)} -14 ${f1(q * l)} ${f1(-5 + k * .4)}`; for (let i = 1; i <= 8; i++) { const u = i / 8; c += punto(q * l * u + az(-2, 2), y - 27 * u * (1 - u) - 5 * u + az(-4, 2), az(2.1, 3.7), i % 3 ? "#f5cf2a" : "#dcb51d"); } } for (let i = 0; i < 8; i++) c += punto(6 + az(-4, 4), -96 - i * 2, 2.8, "#fbdc4c"); return `<path d="${t}" stroke="#87a04c" stroke-width="1.8" fill="none"/>${c}`; })();
  const encaje = (() => { let t = "", c = ""; for (let i = 0; i < 17; i++) { const a = -1.15 + 2.3 * i / 16, r = 62 + (i % 3) * 13, x = Math.sin(a) * r * .8, y = -34 - Math.cos(a) * r; t += `M0 -32Q${f1(x * .4)} ${f1(y * .7)} ${f1(x)} ${f1(y)}`; for (let k = 0; k < 9; k++) c += punto(x + az(-8, 8), y + az(-6, 6), az(1.8, 3), k % 3 ? "#f7f6ea" : "#dfe3cb"); } return `<path d="M0 0V-32${t}" stroke="#8fa67c" stroke-width="1.5" fill="none"/>${c}`; })();
  const lavanda = `<path d="M0 0Q2 -50 0 -104" stroke="#7f9d6b" stroke-width="2.200" fill="none"/>` + rep(9, (k) => rep(5, (i) => { const x = (i - 2) * (5.4 - k * .4), y = -40 - k * 7.6 + Math.abs(i - 2) * 2.5; return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="3.6" ry="5.4" transform="rotate(${(i - 2) * 16} ${f1(x)} ${f1(y)})" fill="${(i + k) % 3 ? "#9a86d4" : "#7a63bd"}"/>`; }));
  const eucalipto = `<path d="M0 0Q-5 -54 3 -104" stroke="#7d8f78" stroke-width="2.600" fill="none"/>` + rep(7, (k) => [-1, 1].map((q) => { const r = 14.5 - k * 1.3, y = -20 - k * 13; return `<ellipse cx="${f1(q * (r + 1) - 1.5)}" cy="${y - 4}" rx="${f1(r)}" ry="${f1(r * .8)}" transform="rotate(${q * -24} ${f1(q * r)} ${y})" fill="${(k + (q > 0)) % 2 ? "#8fb0a0" : "#a9c5b4"}"/>`; }).join("")) + `<ellipse cx="3" cy="-108" rx="5" ry="8" fill="#a9c5b4"/>`;
  const almendro = `<path d="M0 0Q-8 -36 4 -62T2 -108M-2 -34Q-18 -48 -27 -68M3 -58Q20 -66 28 -86M1 -82Q-10 -90 -14 -102" stroke="#6d5a48" stroke-width="3.400" fill="none" stroke-linecap="round"/>` + [[2, -108, 10], [-27, -70, 11], [28, -88, 11], [-14, -102, 8], [6, -66, 12], [-7, -40, 9], [16, -70, 7]].map(([x, y, r], k) => `<g transform="translate(${x} ${y}) rotate(${k * 29})">${rep(5, (i) => giro(i * 72, `<circle cy="${f1(-r * .62)}" r="${f1(r * .5)}" fill="${k % 2 ? "#fdf3f4" : "#fbe3e8"}" stroke="#e8bcc7" stroke-width=".8"/>`))}<circle r="${f1(r * .22)}" fill="#d98aa0"/></g>`).join("") + punto(-18, -54, 4, "#f0b6c4") + punto(22, -76, 3.6, "#f0b6c4") + punto(-3, -92, 3.8, "#f0b6c4");
  const boton = (a, b, c) => `<path d="M0 0Q-3 -26 0 -46" stroke="#6b9a4a" stroke-width="5" fill="none"/><path d="M0 -40C-17 -52 -16 -92 1 -112C17 -92 17 -52 0 -40Z" fill="${a}"/><path d="M0 -42C-7 -58 -6 -92 1 -110C8 -92 7 -58 0 -42Z" fill="${b}"/><path d="M1 -106Q-3 -76 0 -46" stroke="${c}" stroke-width="1.8" fill="none"/>`;
  const blancas = ["#fffdf4", "#f9f3df", "#f1e7c6", "#d9cda6"];
  const flor = {
    "gerbera-rosa": gerbera(["#ee7b93", "#f796a8", "#fbb9c0", "#dc6480"]), "gerbera-fucsia": gerbera(["#c81f7c", "#df3391", "#ee6fae", "#a81566", "#f9cfe3"]), "gerbera-sol": gerbera(["#f3bd14", "#fdd22f", "#ffe57a", "#dda010"]),
    girasol, "lirio-rosa": lirio(["#f4a9ca", "#e667a2", "#c73f83", "#cfdc8c", 1]), "lirio-sol": lirio(["#fbd62e", "#f2c312", "#d49f0c", "#b9cc55"]),
    "rosa-blanca": rosa(blancas), "rosa-sol": rosa(["#ffdc6b", "#fcc748", "#f6a93a", "#dc8f28"]), "rosa-roja": rosa(["#d3203f", "#b91534", "#9a0f2a", "#6f0a1f"]),
    "astro-blanca": astro(["#fffdf8", "#eef0dc", "#fdf8ee"]), "astro-rosa": astro(["#fbd3dc", "#f09cb2", "#fdeaee"]), pompon,
    "lirio-rojo": lirio(["#df3040", "#b91529", "#7d0c1c", "#c3cf74", 1]), nochebuena, "tulipan-rosa": tulipan(["#f7a8bf", "#e97f9f", "#d05f83"]), "tulipan-lila": tulipan(["#c3a5e6", "#a07fd0", "#7f5fb3"]), "tulipan-rojo": tulipan(["#e2455a", "#c22841", "#94152c"]),
    peonia, "clavel-rosa": clavel(["#f49ab6", "#f8b4c8", "#fccfdc", "#db6f92"]), "clavel-rojo": clavel(["#b9182f", "#cf2a40", "#e14556", "#8a0e20"]), "clavel-blanco": clavel(["#f3eedd", "#faf6e9", "#fffdf6", "#d3cbb0"]), margarita, dalia, hortensia, iris
  };
  const vara = { lavanda, eucalipto, almendro, nube, statice: statice("#ea7fb4", "#f6a6cb", "#fff"), "statice-lila": statice("#a8439f", "#c566b8", "#f6e3f4"), solidago, encaje, "boton-verde": boton("#8fb84d", "#b4d36d", "#6f9a3a"), "boton-rosa": boton("#d9849c", "#eeb1bb", "#8ea65a") };
  const simbolos = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${Object.entries({ ...flor, ...vara }).map(([k, s]) => `<symbol id="fl-${k}" viewBox="-100 -100 200 200" overflow="visible">${s}</symbol>`).join("")}</svg>`;

  // Envolturas: [lo que va detrás, lo que va enfrente, color del listón]
  const cono = (a, b, c, borde = "") => [`<path d="M40 176C92 146 228 146 280 176L186 300H134Z" fill="${b}"/>${borde ? `<path d="M40 176C92 146 228 146 280 176" fill="none" stroke="${borde}" stroke-width="13"/>` : ""}`,
    `<path d="M32 184C66 214 118 234 164 238L174 304H132Z" fill="${a}"/><path d="M288 184C254 214 202 234 150 240L148 304H188Z" fill="${c}"/>${borde ? `<path d="M288 184C254 214 202 234 150 240L149 253C206 247 258 226 281 194Z" fill="${borde}"/><path d="M32 184C64 212 112 231 152 237L153 250C110 243 66 224 39 194Z" fill="${borde}"/>` : `<path d="M288 184C254 214 202 234 150 240L149 249C204 243 256 221 282 192Z" fill="${b}" opacity=".6"/>`}<path d="M134 304H186L202 354C180 363 140 363 118 354Z" fill="${a}"/><path d="M160 304L166 358M146 304L139 357M174 304L187 356" stroke="${b}" stroke-width="2.5"/>`];
  const florecita = (x, y, r, c, g = 0) => `<g transform="translate(${x} ${y}) rotate(${g})">${rep(5, (i) => giro(i * 72, `<circle cy="${-r * .62}" r="${r * .46}" fill="${c}"/>`))}<circle r="${r * .3}" fill="#f4a63a"/></g>`;
  const papeles = {
    celofan: () => { const h = (d, o) => `<path d="${d}" fill="#ffffff" fill-opacity="${o}" stroke="#fff" stroke-opacity=".78" stroke-width="4.5" stroke-linejoin="round"/>`; return [h("M20 118L118 92L212 296H128Z", .13) + h("M300 112L196 86L112 296H192Z", .13) + h("M86 62L236 58L188 298H134Z", .1), h("M14 190L166 240L176 306H128Z", .34) + h("M306 186L152 242L146 306H192Z", .34) + `<path d="M134 304H186L206 356L160 346L114 356Z" fill="#fff" fill-opacity=".45" stroke="#fff" stroke-opacity=".8" stroke-width="3.5" stroke-linejoin="round"/>`, "#e58aab"]; },
    rosa: () => [...cono("#f6cdd8", "#e3a5b6", "#fbe1e8"), "#c9507e"],
    verde: () => [...cono("#e9d3a1", "#d8bb80", "#f1dfb6", "#9dbb5c"), "#7f9f45"],
    amarillo: () => { const [a, b] = cono("#fbe27a", "#eccb52", "#fdec9e"); const g = `<path d="M54 208C82 232 112 246 144 254" stroke="#4f7d3c" stroke-width="2" fill="none"/><path d="M266 208C238 234 206 250 172 258" stroke="#4f7d3c" stroke-width="2" fill="none"/>` + florecita(66, 218, 9, "#c2552d") + florecita(96, 238, 7, "#4f6fae") + florecita(126, 250, 8, "#dd7a33", 20) + florecita(254, 218, 9, "#dd7a33", 10) + florecita(226, 239, 7, "#4b8a4a") + florecita(195, 253, 8, "#c2552d", 30); return [a, b + g, "#e0a01c"]; },
    vino: () => [...cono("#8c1f33", "#6a1325", "#a32c42", "#e2c98d"), "#d9b565"],
    lila: () => [...cono("#d9cbef", "#b9a5da", "#e9e0f7"), "#8f78c4"],
    kraft: () => [...cono("#cfa877", "#ab8252", "#dcb98c"), "#6f8f5c"],
    noche: () => { const [a, b] = cono("#2a4fa8", "#1c367d", "#3560bd", "#f0cf6c"); return [a, b + `<g fill="none" stroke-linecap="round" stroke-width="3"><path d="M84 238q14 -12 26 0t26 2" stroke="#7fa6e6"/><path d="M104 262q10 -9 20 0t20 1" stroke="#a9c6f2"/><path d="M176 268a11 11 0 1 1 11 11a6.500 6.500 0 1 1 1 -11" stroke="#c9dcf8"/><path d="M206 246q12 -12 26 -12" stroke="#7fa6e6"/></g><circle cx="222" cy="252" r="4" fill="#f0cf6c"/><circle cx="128" cy="286" r="3.500" fill="#f0cf6c"/><circle cx="162" cy="262" r="3" fill="#f6e3a4"/>`, "#f0cf6c"]; },
    jarron: () => ["", `<path d="M112 246H208C206 262 220 272 229 294C240 326 212 366 160 366C108 366 80 326 91 294C100 272 114 262 112 246Z" fill="#7c4230"/><path d="M190 246H208C206 262 220 272 229 294C240 326 212 366 160 366C204 352 214 322 206 294C200 274 188 264 190 246Z" fill="#5f3023"/><g fill="none" stroke="#f1e3cf" stroke-width="4.5" stroke-linecap="round"><path d="M100 288q9 -13 18 0t18 0t18 0t18 0t18 0t18 0t12 -5" stroke-width="3.5"/><path d="M96 336C104 306 134 304 134 322C134 336 116 334 118 324M134 336C142 306 172 304 172 322C172 336 154 334 156 324M172 336C180 306 210 304 210 322C210 336 192 334 194 324M112 340q10 10 22 -4M150 340q10 10 22 -4M188 340q10 8 20 -6"/><path d="M116 262H204" stroke-width="3.500"/></g><rect x="106" y="238" width="108" height="13" rx="6.5" fill="#8d4e39"/>`, ""]
  };

  // Lugares del ramo: [x, y, radio]
  const LG = [[162, 160, 49], [100, 124, 43], [221, 122, 43]], LM = [[160, 84, 34], [68, 180, 31], [254, 178, 31], [122, 208, 31], [204, 207, 31]], LC = [[122, 62, 21], [203, 60, 21], [52, 138, 21], [270, 136, 21], [88, 222, 18], [240, 220, 18], [164, 222, 19]];
  const LV = [[134, 78, -14, 66], [190, 76, 14, 66], [82, 100, -38, 72], [240, 98, 38, 72], [50, 158, -66, 60], [272, 156, 66, 60], [160, 62, 1, 60]], LB = [[108, 58, -20, 62], [218, 54, 17, 60]];
  function ramo(n, clave) {
    const r = recetas[clave], [atras, frente, liston] = papeles[r.papel](), espejo = n % 2 === 0, mx = (x) => espejo ? 320 - x : x, vaso = r.papel === "jarron", cy = vaso ? 262 : 300;
    const t = (s) => `--t:${s.toFixed(2)}s`, capa = (L, ids) => ids.map((id, i) => ({ id, x: mx(L[i][0]), y: L[i][1], r: L[i][2] }));
    const c = capa(LC, r.chicas), m = capa(LM, r.medianas), g = capa(LG, r.grandes);
    const orden = [...c.slice(0, 4), m[0], g[1], g[2], m[1], m[2], ...c.slice(4, 6), g[0], m[3], m[4], c[6]];
    const varitas = [...r.botones.map((id, i) => [id, LB[i]]), ...r.varitas.map((id, i) => [id, LV[i]])].map(([id, [x, y, a, l]], i) => `<g transform="translate(${mx(x)} ${y}) rotate(${espejo ? -a : a})"><g class="brota" style="${t(1.1 + i * .1)}"><use href="#fl-${id}" x="${-l}" y="${-l}" width="${2 * l}" height="${2 * l}"/></g></g>`).join("");
    const tallos = [...g, ...m, ...c.slice(0, 4)].map((o, i) => `<path class="tallo" pathLength="1" style="${t(.35 + i * .04)}" d="M${f1(160 + (160 - o.x) * .16)} ${cy + 46}Q160 ${cy - 6} ${o.x} ${o.y}"/>`).join("");
    const hojas = [[58, 190, -74, 62], [262, 188, 74, 62], [70, 122, -50, 66], [250, 120, 50, 66], [118, 66, -24, 60], [204, 64, 24, 60], [92, 214, -100, 52], [228, 212, 100, 52]].map(([x, y, a, l], i) => `<g transform="translate(${x} ${y}) rotate(${a})"><g class="brota" style="${t(.8 + i * .07)}"><path d="M0 0C${-l * .32} ${-l * .35} ${-l * .24} ${-l * .85} 0 ${-l}C${l * .24} ${-l * .85} ${l * .32} ${-l * .35} 0 0Z" fill="${i % 2 ? "#4a7a50" : "#5c8c57"}"/><path d="M0 0V${-l * .85}" stroke="#8fb583" stroke-width="1.5"/></g></g>`).join("");
    const cabezas = orden.map((o, i) => `<g transform="translate(${o.x} ${o.y}) rotate(${(i * 47 + n * 13) % 50 - 25})"><g class="abre" style="${t(1.7 + i * .17)}"><circle r="${o.r * .9}" cy="4" fill="#16301f" opacity=".2"/><use href="#fl-${o.id}" x="${-o.r}" y="${-o.r}" width="${2 * o.r}" height="${2 * o.r}"/></g></g>`).join("");
    return `<svg class="ramo" viewBox="-16 -44 352 418" role="img" aria-label="Un ramo de ${r.flores}"><g class="mece">
      <g class="papel" style="--t:.1s">${atras}</g><g fill="none" stroke="#5f8f5a" stroke-width="4" stroke-linecap="round">${tallos}</g>${hojas}${varitas}${cabezas}
      <g class="papel" style="--t:.6s">${frente}</g>${liston ? `<g transform="translate(160 303)"><g class="abre" style="${t(4.5)}" fill="${liston}"><path d="M-4 3C-16 24 -24 38 -30 54L-20 50L-14 58C-8 40 -2 22 2 4Z"/><path d="M4 3C16 24 24 38 30 54L20 50L14 58C8 40 2 22 -2 4Z" opacity=".85"/><path d="M0 0C-18 -20 -44 -18 -40 0C-44 16 -18 16 0 0Z"/><path d="M0 0C18 -20 44 -18 40 0C44 16 18 16 0 0Z"/><ellipse rx="8" ry="9" fill="#fff6e4"/></g></g>` : ""}</g></svg>`;
  }

  // Hitos especiales (sus capítulos ya existen en la página)
  const especiales = [
    { f: [2026, 12, 24], titulo: "Navidad", ancla: "#cap2" },
    { f: [2027, 1, 1], titulo: "Año Nuevo", ancla: "#cap3" },
    { f: [2027, 10, 9], titulo: "Aniversario", ancla: "#cap4" }
  ];

  const nombreMes = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const etiqueta = (f) => `${f[2]} de ${nombreMes[f[1] - 1]}`;
  const abierto = (f) => vistaPrevia || ahora >= abreCDMX(f);
  const faltan = (f) => {
    const n = Math.max(1, Math.ceil((abreCDMX(f) - ahora) / dia));
    return n === 1 ? "Falta 1 día" : `Faltan ${n} días`;
  };

  // Todos los pasos, en orden de fecha
  const pasos = [
    ...meses.map((m, i) => ({ ...m, n: i + 1, mes: true, ancla: "#mes-" + (i + 1) })),
    ...especiales.map((e) => ({ ...e, mes: false }))
  ].sort((a, b) => abreCDMX(a.f) - abreCDMX(b.f));

  const desbloqueados = pasos.filter((p) => abierto(p.f)).length;
  const fraccion = pasos.length > 1 ? Math.max(0, (desbloqueados - 1) / (pasos.length - 1)) : 0;

  // Agrupar por año
  const años = [...new Set(pasos.map((p) => p.f[0]))];

  const rutaHtml = años.map((año) => {
    const del = pasos.filter((p) => p.f[0] === año);
    const items = del.map((p, i) => {
      const esAbierto = abierto(p.f);
      const proximo = !esAbierto && pasos.filter((x) => abierto(x.f)).length === pasos.indexOf(p);
      const lado = i % 2 === 0 ? "izq" : "der";
      const clase = esAbierto ? "abierto" : proximo ? "proximo" : "sellado";
      const enlace = p.mes ? `#mes-${p.n}` : p.ancla;
      const titulo = esAbierto || proximo ? `<strong>${p.titulo}</strong>` : "";
      return `
        <a class="paso ${lado} ${clase}" href="${enlace}" data-fecha="${p.f.join("-")}" aria-label="${p.titulo}, ${etiqueta(p.f)}">
          <span class="pt" aria-hidden="true"></span>
          <span class="paso-txt">${titulo}<small>${etiqueta(p.f)}</small></span>
        </a>`;
    }).join("");
    return `<h3 class="ruta-año">${año}</h3>${items}`;
  }).join("");

  // Tarjetas desplegables, agrupadas por año
  const tarjetasHtml = años.map((año) => {
    const del = meses.map((m, i) => ({ ...m, n: i + 1 })).filter((m) => m.f[0] === año);
    if (!del.length) return "";
    const cards = del.map((m) => {
      const esAbierto = abierto(m.f);
      const cuerpo = esAbierto ? `<p>${m.texto}</p>${ramo(m.n, m.ramo)}` : `<p class="mes-faltan">${faltan(m.f)}. Se abre el ${etiqueta(m.f)}.</p>`;
      return `
        <article class="mes-card ${esAbierto ? "abierto" : "sellado"}" id="mes-${m.n}" data-reveal>
          <button class="mes-cab" type="button" aria-expanded="false" aria-controls="mes-${m.n}-cuerpo">
            <span class="mes-txt">
              <span class="mes-num">Mes ${m.n} · ${etiqueta(m.f)}</span>
              <span class="mes-tit">${esAbierto ? m.titulo : "Por abrir"}</span>
            </span>
            <span class="chev" aria-hidden="true"></span>
          </button>
          <div class="mes-cuerpo" id="mes-${m.n}-cuerpo" role="region">
            <div class="mes-inner">${cuerpo}</div>
          </div>
        </article>`;
    }).join("");
    return `<h3 class="lista-año">${año}</h3>${cards}`;
  }).join("");

  contenedor.innerHTML = `${simbolos}
    <div class="mapa-cab" data-reveal>
      <p class="cap-num">Nuestro mapa</p>
      <h2 class="cap-titulo">Cada mes, <em>un paso</em></h2>
      <p class="cap-subtitulo">${desbloqueados} de ${pasos.length} lugares desbloqueados</p>
    </div>
    <div class="ruta">
      <div class="ruta-linea" aria-hidden="true"><i></i></div>
      ${rutaHtml}
    </div>
    <div class="mes-lista">${tarjetasHtml}</div>
  `;

  // La línea crece hasta el último lugar desbloqueado
  const barra = contenedor.querySelector(".ruta-linea i");
  requestAnimationFrame(() => requestAnimationFrame(() => { barra.style.height = (fraccion * 100) + "%"; }));

  // Desplegables
  function abrir(card, estado) {
    card.classList.toggle("open", estado);
    card.querySelector(".mes-cab").setAttribute("aria-expanded", String(estado));
  }
  contenedor.querySelectorAll(".mes-cab").forEach((b) => {
    b.addEventListener("click", () => {
      const card = b.closest(".mes-card");
      abrir(card, !card.classList.contains("open"));
    });
  });

  // Tocar un mes del mapa abre su tarjeta y baja hasta ella
  contenedor.querySelectorAll('.paso[href^="#mes-"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      const card = document.querySelector(a.getAttribute("href"));
      if (!card) return;
      abrir(card, true);
      card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });

  // Reveal
  const ojo = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ojo.unobserve(e.target); } });
  }, { threshold: 0.2 });
  contenedor.querySelectorAll("[data-reveal]").forEach((el) => ojo.observe(el));
})();
