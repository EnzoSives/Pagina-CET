# Cobertura de escenarios — pie-de-pagina

Cada `#### Scenario:` de `specs/pie-de-pagina/spec.md` y la comprobación que lo valida.

**Desvío respecto de lo previsto en el análisis:** la tarea 5.3 asumía que el repositorio no tenía arnés de pruebas
automáticas. Desde REQ-4 el repositorio tiene Playwright (`playwright.config.ts`, `tests/e2e/`, `orqen env test e2e`), así
que la cobertura quedó automatizada en `tests/e2e/footer.spec.ts` sin agregar dependencias. Los tests llevan el prefijo
`PF<n>`, donde `n` es el número del criterio de aceptación del análisis. Se suma la revisión visual de la tarea 5.2.

Para que los e2e no reutilicen otro servidor que ocupe el puerto 9000, `orqen/environment.yaml` levanta el servidor de
desarrollo en el puerto propio del worktree y le pasa `E2E_BASE_URL` a Playwright (`playwright.config.ts`).

| Requisito | Scenario | Comprobación |
|---|---|---|
| Presentación visual alineada al sistema de diseño | El pie usa el fondo y la tipografía del sistema | `PF1` (fondo `rgb(15, 23, 42)`, `font-family` con Inter) |
| | El pie no se presenta como tarjeta elevada | `PF1` (`<footer>`, ancho completo, sin sombra ni radio exterior, sin `q-card`/`bg-dark`/`text-h6`/`text-subtitle2`) |
| | Los estados de interacción usan el color de acento | `PF1` (hover → `rgb(249, 115, 22)`, misma posición del enlace) |
| Estructura e información del pie de página | Bloques visibles en pantalla de escritorio | `PF2` (cinco bloques en la misma fila a 1280 px) |
| | Barra inferior con el año en curso | `PF2` (`© <año>` en `.app-footer__bottom`, aviso único en todo el pie) |
| Navegación del pie derivada del encabezado | El pie lista los mismos destinos que el encabezado | `PF3` (etiquetas del pie = botones del encabezado sin el desplegable) |
| | Un enlace interno navega sin recargar la página | `PF3` (marca en `window` que sobrevive a la navegación, `scrollY` 0) |
| | El acceso a la tienda abre una pestaña nueva | `PF3` (`window.open(<tienda>, '_blank')`, la URL original no cambia) |
| | Un destino agregado al encabezado aparece en el pie | `PF3` más el código: `footerNavItems` es `navItems` filtrado, sin lista propia (`src/layouts/MainLayout.vue`) |
| Deportes y actividades en el pie de página | Cada deporte navega a su página | `PF4` (Hockey → `#/deporte/Hockey`) |
| | Las actividades pausadas no se listan | `PF4` (lista = `deportes` + colonia, sin Running) |
| | La colonia y el campus deportivo están accesibles | `PF4` (misma etiqueta que el encabezado → `#/colonia`) |
| Accesos de contacto preservados y legibles | Los destinos de contacto no cambian | `PF5` (Facebook, Instagram, WhatsApp y correo con las mismas URL que antes) |
| | El chat del agente sigue disponible desde el pie | `PF5` (se inyecta el script de `go.botmaker.com`) |
| | Correo y teléfono se pueden copiar como texto | `PF6` (selección del texto, `mailto:` y enlace de WhatsApp) |
| | Cada acceso por icono tiene nombre accesible | `PF5` (botones por rol y nombre; ninguno sin `aria-label`) |
| Bloque de ubicación operativo | El mapa se renderiza al cargar cualquier página | `PF7` (`.ol-viewport` dentro de `#map` en la carga inicial, a 1280 y 390 px, altura ≥ 180 px) + revisión visual 5.2 (lienzo y marcador en inicio y deporte) |
| | El acceso a indicaciones se conserva | `PF7` (misma URL de Google Maps, `_blank`) |
| | El mapa se integra sin recuadro blanco | `PF7` (`border-top-width: 0px`) |
| Comportamiento responsivo del pie de página | Sin desborde horizontal en ningún ancho de referencia | `PF8` (1280, 980, 620 y 390 px) |
| | Los bloques se apilan en pantallas angostas | `PF8` (≤ 620 px: una columna en orden de lectura) |
| | El mapa conserva su proporción al reducir el ancho | `PF8` (altura del mapa ≥ 180 px en todos los anchos) |
| Contraste y accesibilidad del pie oscuro | Contraste suficiente en texto principal y secundario | `PF9` (ratio calculado ≥ 4.5:1 para el nombre, los títulos, los enlaces y el aviso) |
| | Los enlaces del pie son alcanzables por teclado | `PF9` (recorrido con Tab en orden de lectura, con contorno o anillo visible en cada paso) |

Verificación de build: `orqen env test build` (`npm run build`) compila sin errores; `vue-tsc --noEmit` y `eslint` sin
hallazgos en los archivos tocados.
