## Why

El cliente pidió en REQ-5 modernizar el footer del sitio del CET porque "se ve un poco anticuado". El problema de negocio es de imagen institucional: el footer es lo último que ve cada visitante en todas las páginas y hoy es la única parte del sitio que quedó fuera del sistema de diseño ya adoptado (variables, tipografía Inter y clases `app-*` de `src/css/app.scss`), lo que hace que el cierre de cada página contradiga la percepción del resto del sitio. Además concentra información útil (contacto, ubicación) que hoy está poco jerarquizada y sin acceso a la navegación del sitio.

## What Changes

- El footer deja de ser un `q-card` con `bg-dark` y clases tipográficas por defecto de Quasar y pasa a ser un elemento semántico de pie de página estilado con el sistema de diseño del sitio: fondo slate profundo `#0f172a`, tipografía Inter, radios y espaciados de `src/css/app.scss` y acentos de interacción en `--color-accent`.
- El contenido se reorganiza en columnas: identidad del club, navegación del sitio, deportes y actividades, y contacto; más el bloque de ubicación con el mapa y el acceso "Cómo llegar", y una barra inferior con el aviso de derechos reservados.
- La columna de navegación se genera a partir de la misma fuente de datos que el encabezado (`navItems`), de modo que footer y encabezado no puedan divergir.
- La columna de deportes se genera a partir de la misma lista de deportes y de la etiqueta de colonia que usa el encabezado, respetando las actividades pausadas que ya están excluidas de esa lista.
- El contacto incorpora el correo y el teléfono como texto seleccionable, además de los accesos existentes a Facebook, Instagram, WhatsApp, correo y chat del agente, que conservan sus destinos y sus etiquetas de accesibilidad.
- El mapa de ubicación se mantiene dentro del footer, en un bloque más compacto y sin el borde blanco de 1px que hoy lo recuadra, conservando el mismo marcador y las mismas coordenadas del club.
- Se refuerza el contraste y la accesibilidad del bloque: jerarquía tipográfica explícita, separadores sutiles y texto legible sobre el fondo oscuro.

### Out of scope

- El encabezado, el cajón de navegación lateral y cualquier página del sitio.
- La dirección de calle y los horarios de atención: no existen en el repositorio y el cliente no los aportó en esta ronda.
- Cambiar destinos de enlaces existentes, agregar redes sociales nuevas o quitar accesos de contacto.
- Convertir el footer en un pie fijo o adherido a la ventana: sigue al final del contenido.
- Modificar la paleta global ni las variables compartidas de `src/css/app.scss`.
- Mover el mapa de ubicación a otra página.

## Capabilities

### New Capabilities

- `pie-de-pagina`: comportamiento observable del pie de página del sitio público: qué información presenta, cómo se relaciona con la navegación del encabezado, cómo se comporta en distintos anchos de pantalla y qué garantías de accesibilidad y de preservación de destinos ofrece.

### Modified Capabilities

<!-- Ninguna: el repositorio no tiene specs previas (openspec list --specs no devuelve ninguna). -->

## Impact

- **Código afectado**: `src/layouts/MainLayout.vue`, exclusivamente el bloque del pie de página de su plantilla y los estilos asociados de su bloque `<style>`. El pie se renderiza en todas las rutas, por lo que cualquier defecto es visible en todo el sitio.
- **Datos reutilizados**: `navItems`, `deportes`, `coloniaLabel` y `anioActual`, ya definidos en ese mismo componente. No se crean fuentes de datos nuevas.
- **Integraciones**: el mapa de OpenLayers que se inicializa en `onMounted` contra el elemento `#map` y el acceso al chat del agente; ambos deben seguir funcionando igual.
- **Dependencias**: ninguna nueva.
- **Verificación**: el proyecto no tiene pruebas automáticas (el script `test` de `package.json` es un marcador de posición), así que la verificación es `npm run build` más revisión visual en los anchos acordados.
