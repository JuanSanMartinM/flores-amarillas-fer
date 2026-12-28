# El rinconcito de Fer — versión completa con temporadas

Este ZIP reúne la página original (historia, capítulos, fotos, fuentes y recursos) y el rinconcito v10 con el parche de temporadas, cuartito ampliado y mejoras sensoriales.

## Publicar en GitHub Pages
- Extrae el contenido de la carpeta principal en la raíz del repositorio.
- Revisa el diff antes de hacer commit: no sobrescribas cambios que hayas hecho después del 23 de diciembre en los capítulos de la página original.
- No requiere npm ni backend. Conserva la configuración de GitHub Pages existente.
- No cambies la URL de tu repositorio; el enlace de regreso a la historia usa el index.html original.

## Prueba
- `rinconcito/index.html` abre el rinconcito.
- `rinconcito/index.html?preview` permite probar los regalos adelantados.
- `rinconcito/index.html?preview&temporada=muertos` permite inspeccionar una temporada simulada.
- Sin `?preview`, las fechas reales se aplican automáticamente según la hora de Ciudad de México.
- Los regalos de Navidad se desbloquean del 24 al 30 de diciembre de 2026.
- Las decoraciones especiales se habilitan un mes antes de su temporada, como establece el parche.
- El cuartito conserva las piezas antiguas mediante la misma clave de almacenamiento local.

## Acompañamiento pendiente
El apartado «Me siento mal» (incluida la respiración) está desactivado en `rinconcito/js/app.js`: `AQUI_ESTOY_ACTIVO = false`. La tarjeta no aparece y la ruta directa `#aqui` tampoco abre el módulo. Se conserva `js/aqui-estoy.js` para terminarlo.
Cuando esté terminado, prueba los recursos y el flujo antes de cambiar la bandera a `true`. El teléfono personal se dejó vacío deliberadamente: un teléfono insertado en un JS de una web pública se puede leer aunque la sección esté desactivada.

## Archivos y privacidad
La referencia al archivo ausente `canciones.js` fue retirada; se conserva la canción suministrada y el juego de ritmo de v10 con la sorpresa intacta. No se descarga ni añade música nueva. Las canciones adicionales se guardan en el navegador de cada dispositivo.
Los candados son visuales y no un sistema de autenticación; revisa los permisos de música, fotos, ilustraciones y datos personales si el sitio es público.

## Día 25: Constelación magnética
La Órbita de perlas conserva Molino de perlas, Multiplicación e Hilos de luz. La nueva pestaña recupera el motor magnético de la primera versión sensorial (v3). Mantén pulsado y arrastra en Atraer o Repeler; al soltar se dispersan las esferas. Tiene sonido y respuesta táctil según la configuración y compatibilidad del dispositivo.

## Actualización del 28 de diciembre
- **Día 28:** corregida la generación de miniaturas SVG del álbum de ramos. Guardar abre el propio álbum, no navega a otra página. Valida las creaciones antiguas, conserva la clave de almacenamiento y permite recuperar el arreglo. No se borra el álbum.
- **Día 29:** Vestir monitos es la primera pestaña. Cuatro tonos de piel, cuatro tipos de cabello (incluidos rizos y chongo chino), 16 prendas, 15 accesorios visuales, maquillaje, siete matices, seis fondos, combinaciones aleatorias y colección de looks. El Estudio de estilo anterior sigue como segunda pestaña.
- **Cuartito:** al tocar un objeto, Editar permite elegir color/acabado, además de la escala y el volteo anteriores. Colores incluye papeles tapiz, pisos y vistas. Coquito pasea por los espacios y responde al tocarlo; se puede ocultar. Recuerdos tiene cinco objetos con mensajes de Dani. Jardín permite sembrar seis flores y regar hasta que crezcan. Cafecito permite preparar y decorar bebidas y pasteles y colocarlos en la habitación. Mis cuartos guarda hasta doce diseños restaurables. Las preferencias y creaciones quedan en el navegador; no se sincronizan entre dispositivos.
- Se conservaron el calendario de siete regalos, las fechas, la carta, las canciones suministradas, los modos del libro y el modo magnético del 25. El acompañamiento y la respiración siguen deshabilitados.
- Pruebas: ejecuta `node tests/integracion.cjs`. Pruebas de scripts/HTM, estado y física con navegador simulado. La prueba manual en Safari de iPhone continúa pendiente; los dispositivos Apple pueden no exponer la API de vibración web.
