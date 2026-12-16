## Context

Ver `proposal.md` — sección Why para la motivación. Restricciones que condicionan el enfoque:

- Todo el pie vive dentro de `src/layouts/MainLayout.vue`: su marcado está en la plantilla (`q-card#footer`) y sus estilos en el bloque `<style>` del mismo componente, junto a los del encabezado y el cajón lateral. El sistema de diseño compartido está en `src/css/app.scss` como variables CSS y clases `app-*`.
- El componente ya expone las fuentes de datos que el pie necesita: `navItems`, `deportes`, `coloniaLabel`, `anioActual`, y los manejadores `handleNavClick`, `goTo`, `goToDeportes`, `goToExternal` y `abrirChat`.
- El mapa de OpenLayers se inicializa una sola vez en `onMounted` con `target: 'map'`, es decir contra un elemento con `id="map"` que debe existir en el DOM y tener altura efectiva en ese momento.
- La entrada de navegación de deportes del encabezado tiene `dropdown: true` y no tiene `path`, y no existe una ruta genérica de deportes: solo `/deporte/:deporte`.
- El proyecto no tiene pruebas automáticas; la verificación disponible es `npm run build` más revisión visual.

## Goals / Non-Goals

**Goals:**

- Dejar el pie expresado con las variables y convenciones del sistema de diseño, sin introducir valores de color o radio sueltos fuera de ese lenguaje.
- Mantener una única fuente de datos para la navegación, compartida entre encabezado y pie.
- Que el rediseño no toque la inicialización del mapa ni los destinos de contacto.

**Non-Goals:**

- Extraer el pie a un componente propio: se mantiene dentro del layout para no mover la inicialización del mapa ni el manejo del chat en esta entrega.
- Introducir variables nuevas en `src/css/app.scss`: los estilos del pie se escriben junto a los demás estilos del layout.
- Añadir una librería de iconos o reemplazar los recursos de marca de las redes sociales.

## Decisions

**1. Contenedor semántico en lugar de `q-card`.** El pie pasa a un elemento de pie de página propio a ancho completo, con sus clases `app-footer*`, en lugar de una tarjeta del framework. *Alternativa considerada:* usar `q-footer` de Quasar, descartada porque está pensada para pies adheridos a la ventana dentro de `q-layout` y cambiaría el comportamiento de desplazamiento de todas las páginas, que no es lo pedido.

**2. Maquetación con CSS Grid propio en vez de la grilla de filas y columnas del framework.** Permite definir el reparto de columnas y los puntos de corte con las mismas convenciones que ya usan `institutional-hero`, `institutional-summary` y `members-grid` en `app.scss`. *Alternativa considerada:* seguir con `row` / `col-12 col-md-6`, descartada porque el salto de dos a una columna es justamente lo que vuelve pesado el pie actual y no permite un reparto intermedio.

**3. Puntos de corte alineados con los del sistema: 980 px, 620 px y 460 px.** Son los que ya usa `app.scss`, de modo que el pie reorganiza sus columnas en los mismos anchos que el contenido de las páginas. *Alternativa considerada:* usar los puntos de corte de Quasar (`md`, `sm`), descartada porque no coinciden con los del resto de los estilos propios y producirían reorganizaciones desfasadas respecto del contenido.

**4. La navegación del pie se deriva de `navItems` filtrando la entrada de tipo desplegable.** Esa entrada no tiene destino propio y su contenido son los deportes, que ocupan su propio bloque en el pie. Así el pie sigue teniendo una sola fuente de datos y una entrada nueva en `navItems` aparece sola. *Alternativa considerada:* declarar una lista fija de enlaces en el pie, descartada porque duplica la navegación y permite que encabezado y pie diverjan.

**5. Los deportes se derivan de `deportes` y `coloniaLabel`, reutilizando `goToDeportes` y `goTo`.** Las actividades pausadas ya están excluidas de ese array, así que el pie hereda esa decisión sin repetirla. *Alternativa considerada:* enlazar a un listado general de deportes, descartada porque esa ruta no existe.

**6. El elemento `#map` se conserva con el mismo identificador y se garantiza su altura por CSS.** El rediseño cambia el contenedor que lo envuelve y elimina su borde blanco, pero no toca `onMounted` ni el identificador, para no alterar la inicialización del mapa. La altura del contenedor se define en píxeles o con una proporción explícita, nunca dependiendo de la altura del contenido. *Alternativa considerada:* montar el mapa por referencia de plantilla en lugar de por identificador, descartada por ser un cambio de implementación ajeno al pedido y con riesgo propio.

**7. Contraste resuelto con blanco y blanco translúcido sobre `#0f172a`.** El texto principal usa blanco y el secundario blanco al 70 %, que sobre ese fondo superan holgadamente 4.5:1; los separadores usan blanco al 10-12 %, que no transporta información y por lo tanto no está sujeto al umbral de contraste de texto. *Alternativa considerada:* usar los grises slate claros de la paleta (`#e2e8f0`), válido en contraste pero menos consistente con los pies oscuros del resto del sistema; queda como opción equivalente si en revisión visual el blanco resulta duro.

## Risks / Trade-offs

- **El pie se renderiza en todas las rutas: un defecto visual o un error de plantilla afecta a todo el sitio.** → La verificación visual recorre páginas de distinto tipo (inicio, una página de deporte, institucional) y no solo una, y el build debe pasar antes de cerrar la implementación.
- **Si el contenedor del mapa queda con altura nula en el momento del montaje, OpenLayers renderiza un lienzo vacío sin fallar.** → La altura del contenedor se fija por CSS y la revisión visual incluye explícitamente la carga inicial del mapa en escritorio y en móvil, no solo tras redimensionar.
- **Reorganizar el pie en más columnas aumenta la densidad de enlaces y puede volverlo pesado en tabletas.** → Los puntos de corte reducen a dos columnas en 980 px antes de apilar en 620 px, en lugar de pasar de cuatro a una.
- **No hay pruebas automáticas que detecten una regresión en los destinos de los enlaces.** → Los destinos se reutilizan de los manejadores existentes en lugar de reescribirse, y la lista de criterios de aceptación enumera cada destino para su comprobación manual.
- **El fondo `#0f172a` coincide con `--color-text` del sistema.** → Es intencional y refuerza la coherencia de la paleta, pero obliga a no usar esa variable como color de texto dentro del pie; los estilos del pie definen sus propios colores de texto claros.

## Open Questions

- La dirección de calle y los horarios de atención quedaron fuera de esta entrega por no existir en el repositorio. Cuando el cliente los aporte, se suman al bloque de contacto sin cambiar la estructura ni los criterios ya acordados.
