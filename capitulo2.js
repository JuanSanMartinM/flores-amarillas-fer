/* Capítulo 2 · Navidad. Solo se carga cuando el capítulo ya está abierto (24 de diciembre, 00:00 CDMX).
   Para revisarlo antes, agrega ?preview al enlace de la página. */
(function () {
  const destino = document.querySelector("#cap2 .cap-contenido");
  if (!destino) return;

  const foto = (n, alt, texto, r) => `
    <figure data-reveal style="--r:${r}deg">
      <div class="marco"><img src="fotos/navidad/navidad-${n}.jpg" alt="${alt}" loading="lazy"></div>
      <figcaption>${texto}</figcaption>
    </figure>`;

  destino.innerHTML = `
    <div class="cap-texto" data-reveal>
      <p class="cap-lead">Aunque no estemos juntos esta vez, quiero que sientas que estoy aquí.</p>
      <p>Sé que estas fechas se sienten raras cuando no podemos estar en el mismo lugar. Yo me voy a ver a mi familia, pero te llevo conmigo en todo lo que hago.</p>
      <p>Hace dos meses no sabía cuánto iba a cambiar mi año. Hoy sé que quiero que el siguiente lo empecemos juntos.</p>
    </div>

    <div class="cap-fotos">
      ${foto(1, "Nosotros con suéteres de frío", "Frío afuera, calorcito contigo.", -2)}
      ${foto(2, "Nosotros frente a un vitral", "Una noche que no quería que terminara.", 1.6)}
      ${foto(3, "Nosotros junto a una fuente", "Pedacito de diciembre.", -1)}
      ${foto(4, "Nosotros con máscaras de lucha libre", "Hasta con máscara sigues siendo mi favorita.", 2.2)}
      ${foto(5, "Nosotros con el logo de un parque de diversiones", "Los días de risa se guardan para siempre.", -1.4)}
      ${foto(6, "Tú sonriendo en una mesa de madera", "Y todavía me gusta cuando sonríes así.", 1.2)}
    </div>

    <p class="fin-cap" data-reveal>— fin del capítulo 2 —</p>
  `;

  // Este contenido llega después que script.js, así que aquí se activan sus animaciones
  const ojo = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ojo.unobserve(e.target); } });
  }, { threshold: 0.2 });
  destino.querySelectorAll("[data-reveal]").forEach((el) => ojo.observe(el));

  if (window.motionInit) window.motionInit(destino);
})();
