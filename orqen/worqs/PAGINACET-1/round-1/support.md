# REQ-5 — soporte (ronda 1)

- **Soporte:** Enzo Sives
- **Resultado:** escalate

## Resumen

El cliente pide modernizar el diseño del footer del sitio del CET: dice que el footer actual se ve anticuado y adjunta una captura de cómo se ve hoy. No reporta ningún problema funcional, solo estético.

## Revisado

* El pedido REQ-5 y su único comentario (registro de orqen de la toma de soporte); no hay respuestas del cliente pendientes de leer.
* El adjunto declarado en el pedido: image-20261213-163951.png (captura del footer actual).
* El código del footer: src/layouts/MainLayout.vue:123-182 (q-card con clases q-pa-md text-white bg-dark, fuera de q-footer) y sus estilos .footer-map-container en src/layouts/MainLayout.vue:650.
* Búsqueda de pedidos similares en Jira con text ~ "footer": solo aparece REQ-5, no hay antecedentes.
* Base de conocimiento: orqen knowledge search footer no devuelve ninguna entrada.
* Comportamiento documentado: el repositorio no tiene carpeta openspec/specs/, así que no hay especificación previa del footer.

## Respuesta al cliente

Hola Enzo, gracias por el pedido. Revisamos el footer actual: hoy es una tarjeta oscura con los datos del club, los accesos a redes y el mapa de ubicación, armada dentro del diseño general del sitio. No se puede cambiar su aspecto desde una configuración, así que modernizarlo implica trabajo sobre la página. Lo pasamos al analista para definir con vos el alcance y las pautas visuales; te vamos a consultar por este mismo pedido para acordar qué estilo buscás.

## Escalamiento

QUÉ SE SABE
El cliente (Enzo Sives, quien reporta) pide modernizar el footer porque "se ve un poco anticuado". Adjunta una captura del estado actual (image-20261213-163951.png). Es un pedido de tipo Feature, prioridad Medium, sin urgencia declarada y sin ningún síntoma funcional.

QUÉ SE REVISÓ
El footer está maquetado a mano en src/layouts/MainLayout.vue:123-182: es un q-card con id="footer" y clases "q-pa-md text-white bg-dark" colocado dentro de q-layout (no usa el componente q-footer de Quasar). Su contenido, en una fila de dos columnas (col-12 col-md-6):
- Columna izquierda: título "CET - Club Empleados Telpin", copyright con el año calculado ({{ anioActual }}), bloque "Contáctanos" con cinco botones redondos que abren Facebook, Instagram, WhatsApp, mailto:info@cetpinamar.com.ar y el chat del agente (abrirChat).
- Columna derecha: botón "Cómo llegar" (abre Google Maps) y un mapa de OpenLayers montado en #map, con estilos en .footer-map-container (src/layouts/MainLayout.vue:650).
No hay pedidos similares previos en Jira (búsqueda text ~ "footer"), no hay entradas de la base de conocimiento sobre el footer y el repositorio no tiene openspec/specs/, así que no existe comportamiento documentado del footer contra el cual contrastar.
Al cliente ya se le respondió que el aspecto del footer no es configurable y que el pedido pasa al analista; no se le prometió alcance ni fecha.

QUÉ FALTA
El criterio visual, que es lo único que define si el resultado sirve:
- Qué entiende el cliente por "moderno": paleta, tipografía, separadores, espaciado, disposición de columnas. Conviene pedirle referencias de sitios que le gusten.
- Si el mapa de ubicación debe seguir dentro del footer o pasar a otra sección (hoy ocupa media fila y condiciona toda la maquetación).
- Si hay que sumar contenido: enlaces de navegación, dirección, horarios de atención, teléfono visible como texto.
- Si existe una guía de marca o colores institucionales del CET a respetar.
- Alcance de responsive y en qué pantallas se valida (hoy solo hay el corte col-12 / col-md-6).
- Si los cinco accesos de contacto actuales se mantienen tal cual (incluido el botón que abre el chat del agente).

POR QUÉ NECESITA ANALISTA
Es un cambio de interfaz sin criterio de aceptación objetivo: hay que acordar con el cliente las pautas visuales y traducirlas a criterios verificables antes de tocar código. Riesgo bajo en cuanto a datos y contratos (es solo presentación, no hay backend involucrado), pero el footer vive en el layout principal y se muestra en todas las páginas del sitio, y toca la inicialización del mapa de OpenLayers, así que un rediseño mal acotado puede romper la navegación o el mapa en todas las vistas. El repositorio no tiene pruebas automáticas (el script test es un placeholder; la verificación es el build), por lo que la validación será visual.
