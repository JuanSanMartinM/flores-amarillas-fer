/* Candado de toda la página: capítulos, meses y el rinconcito.
   MODO_PRUEBA = false: cada cosa se abre sola en su fecha, a las 00:00 de CDMX.
   MODO_PRUEBA = true abre todo para cualquiera que entre (se apaga solo el 24 de diciembre de 2026).
   Con ?preview en el enlace siempre se ve todo abierto, aunque los candados estén puestos. */
const MODO_PRUEBA = false;
window.TODO_ABIERTO = (MODO_PRUEBA && Date.now() < Date.UTC(2026, 11, 24, 6)) || new URLSearchParams(location.search).has("preview");

// Si la página se quedó abierta y ya llegó la fecha de algo sellado, se recarga para mostrarlo
(function () {
  if (window.TODO_ABIERTO) return;
  const llego = (f) => { const [y, m, d] = f.split("-").map(Number); return Date.now() >= Date.UTC(y, m - 1, d, 6); };
  const revisar = () => {
    if (document.hidden) return;
    const sellados = [...document.querySelectorAll(".capitulo.sellado[data-unlock]")].map((c) => c.dataset.unlock)
      .concat([...document.querySelectorAll(".paso[data-fecha]:not(.abierto)")].map((p) => p.dataset.fecha));
    if (sellados.some(llego)) location.reload();
  };
  addEventListener("load", () => { setInterval(revisar, 15000); });
  addEventListener("pageshow", (e) => { if (e.persisted) revisar(); });
  document.addEventListener("visibilitychange", revisar);
})();
