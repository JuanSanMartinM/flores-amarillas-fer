/* Candado de toda la página: capítulos, meses y el rinconcito.
   MODO_PRUEBA = true abre todo para cualquiera que entre, para revisarlo en el celular.
   Por seguridad se apaga solo el 24 de diciembre de 2026 a las 00:00 (CDMX): desde ahí cada cosa se abre en su fecha.
   Para volver a poner los candados antes, cambia true por false.
   Con ?preview en el enlace siempre se ve todo abierto, aunque los candados estén puestos. */
const MODO_PRUEBA = true;
window.TODO_ABIERTO = (MODO_PRUEBA && Date.now() < Date.UTC(2026, 11, 24, 6)) || new URLSearchParams(location.search).has("preview");
