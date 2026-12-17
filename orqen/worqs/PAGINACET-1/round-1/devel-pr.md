## REQ-5 · SIS-5 — Mejorar el diseño del footer de la página

**Pedido:** REQ-5 · **Issue:** SIS-5 · **Vía:** ligera (OpenSpec `req-5-mejorar-diseno-del-footer`, capacidad nueva `pie-de-pagina`)

### Resumen

El footer era la única parte del sitio que había quedado fuera del sistema de diseño: un `q-card` casi negro con las clases
tipográficas por defecto de Quasar. Se rediseñó con el lenguaje de `src/css/app.scss` y se reorganizó en bloques. Se
mantienen todos los destinos de contacto y el mapa.

### Cambios

**Pie de página (`src/layouts/MainLayout.vue`)**
- El `q-card#footer` pasa a ser un `<footer id="footer">` semántico a ancho completo, en la misma posición dentro de
  `q-layout`. Se conserva el `id`, que usa `SocioPage.vue` (`scrollToFooter`).
- Grilla CSS con cinco bloques:
  - identidad del club
  - navegación (`footerNavItems`, derivado de `navItems` sin la entrada desplegable)
  - deportes y actividades (`deportes` + `coloniaLabel`)
  - contacto (correo y teléfono como texto seleccionable, más los cinco accesos)
  - ubicación (mapa y botón «Cómo llegar»)
- Barra inferior con `© {{ anioActual }}`, que aparece una sola vez.
- Los enlaces son `<a>` con `href` real y reutilizan `handleNavClick`, `goToDeportes`, `goTo`, `goToExternal`,
  `abrirChat` y `goToGoogleMaps`. Los destinos de contacto pasan a constantes compartidas entre los íconos y el texto.
- Estilos `app-footer*`:
  - fondo `#0f172a`
  - texto blanco y blanco al 70 %
  - separadores al 10 %
  - `--radius-sm` y `--radius-md`
  - `--color-accent` en hover y foco
  - cortes en 980, 620 y 460 px
- Mapa sin el borde blanco de 1px y con altura fija de 220px (200px en 460px o menos). `onMounted` y `#map` no se tocaron.

**Entorno de pruebas**
- `orqen/environment.yaml`, `orqen/scripts/start-dev.sh` y `stop-dev.sh`: el entorno `dev` levanta `quasar dev` en el puerto
  propio del worktree (9000 o el siguiente libre) y expone `E2E_BASE_URL`.
- `playwright.config.ts`: usa `E2E_BASE_URL` cuando existe. Sin esa variable, el comportamiento es el de antes (`npm run dev` en 9000).

**OpenSpec**
- `tasks.md` con las 12 tareas completas y `coverage.md` con cada escenario asignado a su test.

### Decisiones y desvíos

- **Tests automatizados.** El análisis asumía que no había arnés de pruebas. El repo tiene Playwright desde REQ-4, así que
  la cobertura quedó en `tests/e2e/footer.spec.ts`, sin dependencias nuevas.
- **Configuración del entorno.** Se cambió a pedido de la persona en desarrollo. El puerto 9000 lo ocupaba otra app local
  y `reuseExistingServer` hacía que los e2e corrieran contra ella (página 404).
- **Foco en los botones de Quasar.** `q-btn` lleva `no-outline` (`outline: 0 !important`), así que el foco de los íconos
  sociales se marca con un anillo `box-shadow`. Lo detectó el test PF9.
- **Teléfono.** Se muestra como `+54 2254 62-5253`, derivado del número de WhatsApp que ya estaba en el código. No se
  agregaron dirección ni horarios porque no existen en el repo.
- **Archivos ajenos al pedido.** El diff incluye `orqen/config.yaml` (solo cambia el orden de `project` en
  `connectors.requests`) y `orqen/archive/REQ-1/archived.json` (el registro de REQ-1, que fue cancelado). Ninguno cambia
  el comportamiento.

### Tests y criterios de aceptación

| Criterio | Test |
|---|---|
| 1. Fondo `#0f172a`, Inter, radios, sin `q-card` / `bg-dark` / `text-h6` / `text-subtitle2` | `PF1` |
| 2. Bloques en 1280 px y barra inferior con el año, sin duplicar | `PF2` |
| 3. Navegación igual a la del encabezado; la tienda abre en pestaña nueva | `PF3` |
| 4. Deportes sin Running, más la colonia, con sus rutas | `PF4` |
| 5. Cinco accesos de contacto con el mismo destino y nombre accesible | `PF5` |
| 6. Correo y teléfono seleccionables (`mailto:` y WhatsApp) | `PF6` |
| 7. Mapa en `#map`, sin borde blanco, y «Cómo llegar» | `PF7` |
| 8. Sin desborde en 1280, 980, 620 y 390 px; apilado en 620 px o menos | `PF8` |
| 9. Contraste de al menos 4.5:1 y foco visible con Tab en orden de lectura | `PF9` |
| 10. `npm run build` sin errores | build de TESTING |

Resultados observados:
- **TESTING:** `npm run build` OK y regresión e2e completa (`npx playwright test`: `camaras`, `pulido-socio`, `footer`) OK.
  Los 24 escenarios del spec están cubiertos.
- **Desarrollo:** `vue-tsc --noEmit` y `eslint` sin hallazgos. Revisión visual en inicio (1280 px) y `/deporte/Hockey`
  (390 px): sin desborde, mapa con marcador en la primera carga.

### Cómo verificar

1. Abrir cualquier página y bajar hasta el final: footer slate con cinco bloques y barra de derechos.
2. Hacer clic en Socio, Hockey y «Colonia / Campus Deportivo»: navegan sin recargar. Tienda y «Cómo llegar» abren en una
   pestaña nueva.
3. Recorrer el footer con Tab: cada enlace y botón muestra el foco en naranja.
4. Achicar la ventana a 390 px: los bloques quedan en una columna y el mapa se ve completo.

### Conocimiento

`orqen/knowledge/` todavía no fue generada (`orqen knowledge status`: sin generar), así que no hay entradas para actualizar.
Hallazgos para incorporar cuando exista:
- Los e2e usan el servidor que levanta orqen en el puerto propio del worktree (`E2E_BASE_URL`). Sin eso,
  `reuseExistingServer` puede apuntar a otra app que esté en el 9000.
- En `q-btn` el foco visible se resuelve con `box-shadow`, por el `no-outline` de Quasar.

### Riesgos y pendientes

- El footer se ve en todas las rutas: cualquier defecto visual se nota en todo el sitio. Está mitigado con e2e en varios
  anchos y con la revisión visual.
- `stop-dev.sh` detiene el proceso que escucha en el puerto asignado al worktree. Ese puerto lo asigna orqen y está libre
  al arrancar.
- Pendiente con el cliente: dirección y horarios, si los aporta.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
