/* Capítulo 3 · Año Nuevo. Solo se carga cuando el capítulo ya está abierto (1 de enero, 00:00 CDMX).
   Para revisarlo antes, agrega ?preview al enlace de la página. */
(function () {
  const destino = document.querySelector("#cap3 .cap-contenido");
  if (!destino) return;

  // Número de WhatsApp de Dani, con código de país y sin "+" (ej. 52155XXXXXXXX). Déjalo vacío para no avisar.
  const WHATSAPP = "525624380927";

  // Vales. "usos" es cuántas veces se pueden canjear.
  const vales = [
    { t: "una salida juntos: tú eliges el plan.", usos: 1 },
    { t: "una actividad que tú quieras hacer, la que sea.", usos: 1 },
    { t: "una foto de mi cara, sin filtros y sin posar.", usos: 1 },
    { t: "un spoiler de algo que estoy preparando para ti.", usos: 1 },
    { t: "un abrazo largo, de los que no se sueltan.", usos: 1 },
    { t: "que te diga cuánto te extraño, en voz alta.", usos: 1 },
    { t: "pausar una discusión y abrazarnos un rato para bajar intensidad.", usos: 3 }
  ];

  // Cuántas veces se ha canjeado cada vale, guardado en este navegador
  const clave = "vales-ano-nuevo-v3";
  let usados = {};
  try { usados = JSON.parse(localStorage.getItem(clave)) || {}; } catch (e) { usados = {}; }
  const guardar = () => { try { localStorage.setItem(clave, JSON.stringify(usados)); } catch (e) { /* sin almacenamiento */ } };
  const quedan = (i) => vales[i].usos - (usados[i] || 0);

  const tarjeta = (v, i) => {
    const q = quedan(i);
    const agotado = q <= 0;
    const etiqueta = v.usos > 1 ? `Quedan ${Math.max(q, 0)} de ${v.usos}` : "Válido para";
    return `
      <button type="button" class="vale${agotado ? " canjeado" : ""}" data-vale="${i}" data-reveal ${agotado ? "disabled" : ""}>
        <small data-etiqueta>${etiqueta}</small>
        <span class="texto">${v.t}</span>
        <span class="sello-canje" aria-hidden="true">Canjeado</span>
      </button>`;
  };

  destino.innerHTML = `
    <div class="carta-ano" data-reveal>
      <p class="cap-lead">Quiero que lo leas despacio.</p>
      <p>Este año te vi progresar mucho. Te vi enfrentar cosas que te pesaban y seguir adelante, aunque a veces no te lo creyeras.</p>
      <p>Estoy muy orgulloso de ti. De la mujer que eres y de la que te estás volviendo.</p>
      <p>Prometo apoyarte todos los años que me permita la vida estar a tu lado: en lo que sale bien, en lo que no tanto, y en los días en que la cabeza hace mucho ruido.</p>
      <p>Mis mejores deseos para este año nuevo: paz, tiempo para ti, y que todo lo que te propongas encuentre su momento.</p>
      <p class="firma">— Dani</p>
    </div>

    <p class="cap-subtitulo" data-reveal style="margin-top:80px">Vales para cuando los necesites</p>
    <p class="juego" data-reveal>Tócalo para canjearlo. Al canjearlo le avisas a Dani.</p>
    <div class="vales">
      ${vales.map(tarjeta).join("")}
    </div>

    <p class="fin-cap" data-reveal>— fin del capítulo 3 —</p>
  `;

  destino.querySelectorAll("[data-vale]").forEach((b) => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.vale);
      if (quedan(i) <= 0) return;
      if (!confirm(`¿Canjear este vale?\n\nVálido para ${vales[i].t}\n\n${vales[i].usos > 1 ? `Te quedan ${quedan(i)} usos.` : "Solo se puede usar una vez."}`)) return;

      usados[i] = (usados[i] || 0) + 1;
      guardar();
      const q = quedan(i);
      if (q <= 0) {
        b.classList.add("canjeado");
        b.disabled = true;
      }
      const etiqueta = b.querySelector("[data-etiqueta]");
      if (vales[i].usos > 1) etiqueta.textContent = `Quedan ${Math.max(q, 0)} de ${vales[i].usos}`;

      if (WHATSAPP) {
        const texto = encodeURIComponent(`Canjeé un vale: válido para ${vales[i].t}${vales[i].usos > 1 ? ` (me quedan ${Math.max(q, 0)})` : ""}`);
        window.open(`https://wa.me/${WHATSAPP}?text=${texto}`, "_blank", "noopener");
      }
    });
  });

  const ojo = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ojo.unobserve(e.target); } });
  }, { threshold: 0.2 });
  destino.querySelectorAll("[data-reveal]").forEach((el) => ojo.observe(el));

  if (window.motionInit) window.motionInit(destino);
})();
