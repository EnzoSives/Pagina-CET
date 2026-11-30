# REQ-4 / SIS-3 — Mejorar diseño de App CET

## Resumen

El cliente pidió mejorar el diseño de la App CET porque «no se parece al resto de la página». No dio capturas ni detalle, así que el alcance se acotó a un pulido visual de las pantallas del socio (`/homePerfil`, `/movimientos` y `/beneficios`) para alinearlas con el tema global (`src/css/app.scss`). Solo cambian estilos, un slot de texto y un atributo de la tabla; no cambia lógica, datos ni comportamiento.

## Cambios por capacidad

- **Perfil del socio, credencial (`src/pages/HomePerfil.vue`):** `.contenedor-credencial` y `.contenedor-credencial-mobile` pasan del degradado fijo `#1976d2 → #0d47a1` y sus sombras al azul de marca del tema (`var(--color-primary)` y una variante oscura con `color-mix`). Mismo tamaño y contenido.
- **Perfil del socio, mobile (`src/pages/HomePerfil.vue`):** el `q-tab-panels` tiene fondo transparente (clase `tab-panels-transparentes`), así que ya no queda un recorte blanco de esquinas rectas detrás de la tarjeta redondeada. En desktop también desaparece el borde blanco lateral que había.
- **Movimientos de cuenta (`src/pages/MovimientosPage.vue`):** se quitaron los grises fijos de `.movements-table` (mandan los tokens del tema) y el estado vacío tiene un slot `no-data` con el estilo del tema, sin el triángulo de advertencia por defecto y con el mismo texto: «No hay movimientos registrados».
- **Movimientos de cuenta, borde de la tabla (`src/pages/MovimientosPage.vue:78`):** se quitó el atributo `bordered` de `q-table`. Con movimientos cargados, la tabla dibujaba el borde por defecto de Quasar (`1px solid rgba(0, 0, 0, 0.12)`) dentro del borde de la tarjeta contenedora, un doble borde que no coincidía con `--color-border`. Ahora queda solo el de la tarjeta.
- **Beneficios:** se revisó y no se modificó.

## Cambios de esta ronda (feedback del senior)

1. **Tests PS1 y PS2:** ya no fijan `rgb(37, 99, 235)` ni `rgb(71, 85, 105)`. Un ayudante `resolverToken` convierte `--color-primary`, `--color-text-soft` y `--color-border` a su color real en el navegador, y los tests comparan contra ese valor. Se mantienen los chequeos negativos contra los valores fijos viejos (`#1976d2`, `#0d47a1`, `#f0f0f0`).
2. **Borde de la tabla de movimientos:** se revisó con movimientos cargados (desktop 1280px) y se quitó `bordered` (ver arriba). PS2 comprueba que la tabla ya no usa el borde por defecto: ancho `0px` o color del token `--color-border`.

## Decisiones y desvíos

- **`/appcet` queda fuera.** Ninguna página la enlaza y usa datos de ejemplo. Queda como pendiente (posible página a retirar en otro pedido).
- **Avatar de la cabecera mobile sin tocar.** Es el menú de usuario de `MainLayout`, igual que en desktop.
- **El cambio de la credencial se nota poco.** El degradado queda cubierto por `credencial.png`, por lo que lo visible es solo el tinte de la sombra.
- **Tests nuevos fuera del plan inicial.** Se había acordado no agregar tests, pero `TESTING` exige un test por criterio cuando el proyecto tiene suites de e2e, y devolvió la tarea a desarrollo.
- **Mobile, sin cambios:** las tarjetas del modo grilla de movimientos tienen anchos distintos entre sí. Ya era así antes de este PR y queda fuera de alcance.

## Pruebas

| Criterio de aceptación | Verificación |
|---|---|
| La credencial usa los colores de marca y mantiene tamaño y contenido | `tests/e2e/pulido-socio.spec.ts` › PS1 |
| La tabla de movimientos y su estado vacío usan el estilo del tema | `tests/e2e/pulido-socio.spec.ts` › PS2 (estado vacío y sin borde por defecto); con datos, solo capturas |
| En mobile no hay recorte blanco detrás del panel de pestañas | `tests/e2e/pulido-socio.spec.ts` › PS3 |
| No cambió ningún dato, texto ni comportamiento | e2e de cámaras CA1 a CA5 y PS1; `/beneficios` solo con capturas |
| `npm run build` y `npm run lint` sin errores | Build en `TESTING`; lint en la implementación y al cerrar el desarrollo |

Resultado de `TESTING`: build correcto y 8 de 8 e2e en verde.

## Cómo verificar

1. Abrir `/#/homePerfil` en desktop y mobile (menos de 768px) y comprobar que no queda un recorte blanco detrás del panel de pestañas.
2. Abrir la credencial desde el botón «Credencial» y comprobar tamaño y contenido.
3. Abrir `/#/movimientos`: el estado vacío y la tabla con movimientos cargados deben verse con un solo borde, el de la tarjeta.
4. Ejecutar `npx playwright test` (hace falta el Chromium de Playwright y el puerto 9000 libre).

## Knowledge

Sin cambios en `orqen/knowledge`: es un cambio de estilos y tests, sin reglas, decisiones ni convenciones nuevas.

## Riesgos y pendientes

- **Tests sin contraste:** PS1 a PS3 no se ejecutaron contra el código anterior para confirmar que fallan sin el cambio.
- **Sin test con movimientos cargados:** la tabla con datos solo se verificó con capturas.
- **Sin ver todo en navegador real:** no se vio el diálogo de la credencial abierto en un navegador real.
- **Versión publicada:** no se sabe qué versión está en `cetpinamar.com.ar`. Si es anterior al rediseño `73e5382`, parte del problema ya está resuelto en `dev` y solo faltaría desplegar.
- **Cliente sin respuesta:** no respondió la pregunta del ticket, así que lo que le desentona puede ser otra cosa.
- **Entorno:** `playwright.config.ts` fija el puerto 9000 con `reuseExistingServer`, y si otra app lo usa los tests corren contra la app equivocada.
