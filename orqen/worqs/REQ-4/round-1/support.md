# REQ-4 — soporte (ronda 1)

- **Soporte:** Enzo Sives
- **Resultado:** escalate

## Resumen

El cliente pide mejorar el diseño de la App CET (pantalla /#/homePerfil), porque dice que no se parece al resto de la página. No indica qué elementos desentonan ni adjunta capturas.

## Revisado

* Ticket REQ-4 y sus comentarios: sin capturas ni detalle de qué se quiere cambiar
* src/layouts/MainLayout.vue:251: el ítem de menú "App CET" lleva a /homePerfil (src/pages/HomePerfil.vue), la pantalla del perfil del socio
* src/pages/AppCet.vue (/appcet): otra página, un buscador de socios por DNI con estilo distinto; no está claro si el cliente se refiere a esa
* Historial de HomePerfil.vue: ya tuvo un rediseño (73e5382) y cambios de cámaras (SIS-1); la versión publicada puede ser anterior
* Rama remota visual-improvements-round1: mejoras visuales generales (app.scss, MainLayout.vue, IndexPage.vue); no se evaluó su relación con el pedido
* openspec/specs/: no hay especificaciones documentadas
* No se encontraron pedidos similares (REQ-2 y REQ-3 son de otros temas); orqen search falló con un error de JQL

## Respuesta al cliente

Hola, gracias por el pedido. Lo derivamos al equipo de análisis para evaluarlo. Para poder ayudarte mejor, ¿nos podés indicar qué partes de la pantalla de la App CET (/#/homePerfil) sentís que no se parecen al resto de la página (colores, tipografías, tarjetas, menú, etc.) o, si tenés una captura o un ejemplo de cómo te gustaría que se vea, adjuntarla en este ticket? Te vamos a mantener al tanto por este mismo ticket.

## Escalamiento

Pedido de mejora de diseño de la App CET (/#/homePerfil, HomePerfil.vue), sin detalle de qué elementos desentonan ni capturas. Antecedentes: HomePerfil.vue tuvo un rediseño en 73e5382 y cambios en SIS-1; hay una rama remota visual-improvements-round1 con mejoras visuales generales que no se evaluó. Existe además /appcet (AppCet.vue), un buscador de socios por DNI con otro estilo, y no está claro si el cliente se refiere a esa. Falta definir: qué pantallas entran (solo homePerfil o también appcet, MovimientosPage, etc.), cuál es la referencia visual (el resto de la página: paleta, tipografía y componentes de la home) y si la versión publicada ya tiene el rediseño. Necesita analista porque es un cambio de diseño con alcance sin definir. Riesgo estimado bajo a medio según el alcance; no se indicó urgencia.
