# Your Name × Fer — 9 de octubre

Experiencia romántica para el día de la película.

1. Reemplaza `fotos/foto-1.jpg`, `foto-2.jpg` y `foto-3.jpg` con tus fotos.
2. Sube TODO el contenido a la raíz del mismo repositorio de GitHub (incluida la carpeta `fuentes`, que es nueva).
3. Mantén `index.html` en la raíz.
4. GitHub Pages: Settings → Pages → Deploy from a branch → main → /(root).
5. El QR puede seguir apuntando a la misma URL cuando actualices los archivos.

## Constelación

Las cuatro estrellas y sus textos están en el `<svg class="mapa">` de `index.html`. Para cambiar un texto edita el `<text>`; si mueves una estrella, ajusta también las líneas (`class="hilo"`) que llegan a ella.

## Tipografía

La letra (Lora, licencia libre OFL) va dentro de la carpeta `fuentes`, así que la página no depende de servicios externos.

## Sección del poema

El cielo de pinceladas se dibuja con código en `script.js` (no es una imagen): empieza a pintarse cuando Fer llega a esa parte y las estrellas se encienden al final. Los versos aparecen uno por uno al bajar. Para cambiar el texto, edita los `<p class="verse">` en `index.html`.

No usa imágenes ni material de la película; solo toma inspiración visual de un cielo nocturno, estrellas y conexiones.

## El rinconcito de Fer

Está en la carpeta `rinconcito` y se entra por la puerta que va después del capítulo 2. Se abre el 24 de diciembre a las 00:00 (CDMX). La fecha está en dos lugares: `data-unlock` en `index.html` y `COQ_DESBLOQUEO` en `rinconcito/js/coquito.js`. Para revisarlo antes, agrega `?preview` al enlace. Los mensajitos del sobre se editan en `rinconcito/js/mensajes.js`.

## Ramos de cada mes

Cada tarjeta del día 9 arma un ramo al abrirse, con las flores de los ramos que le gustan a Fer. En `meses.js`, `ramo:` dice cuál le toca a cada mes: `gerberas`, `lirios`, `jarron`, `rosas`, `navidad`, `primavera`, `nocheEstrellada`, `silvestre`, `girasoles`, `amarillo` o `amarilloLirios` (los amarillos van en marzo y septiembre). Las recetas están en ese mismo archivo.

## Candados y modo prueba

`candado.js` controla todos los candados. Con `MODO_PRUEBA = true` todo se ve abierto para cualquiera; con `false`, cada cosa se abre en su fecha. El modo prueba se apaga solo el 24 de diciembre de 2026 a las 00:00.
