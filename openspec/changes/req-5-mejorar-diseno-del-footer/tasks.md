## 1. Línea base

- [ ] 1.1 Relevar el marcado y los estilos actuales del pie en `src/layouts/MainLayout.vue` y registrar como línea base los destinos vigentes de cada enlace y acceso; verificar que la lista cubre los cinco accesos de contacto, el acceso de cómo llegar y las coordenadas del marcador del mapa (1h)

## 2. Estructura del pie

- [ ] 2.1 Reemplazar el `q-card#footer` por un elemento semántico de pie a ancho completo con sus clases `app-footer*`, sin cambiar su posición dentro de `q-layout`; verificar en el entorno de desarrollo que el pie sigue apareciendo al final de todas las rutas (1h)
- [ ] 2.2 Maquetar la grilla de bloques de identidad, navegación, deportes y contacto con CSS Grid y agregar la barra inferior con el aviso de derechos reservados y `anioActual`; verificar en 1280 px que se distinguen los cuatro bloques y que el aviso aparece una sola vez en todo el pie (2h)

## 3. Contenido derivado de las fuentes existentes

- [ ] 3.1 Generar la columna de navegación desde `navItems`, filtrando la entrada de tipo desplegable y reutilizando `handleNavClick`; verificar que cada enlace lleva al mismo destino que su equivalente del encabezado y que la tienda abre en una pestaña nueva (1h)
- [ ] 3.2 Generar el bloque de deportes desde `deportes` y `coloniaLabel` reutilizando `goToDeportes` y `goTo`; verificar que lista Hockey, Patin, Arquería3D y Ciclismo más la colonia y el campus deportivo, sin Running, y que cada entrada navega a su ruta `/deporte/:deporte` (1h)
- [ ] 3.3 Rehacer el bloque de contacto con el correo y el teléfono como texto seleccionable, más los accesos a Facebook, Instagram, WhatsApp, correo y chat del agente conservando sus destinos y sus `aria-label`; verificar cada acceso uno por uno contra la línea base de la tarea 1.1 (1h)

## 4. Estilos, ubicación y comportamiento responsivo

- [ ] 4.1 Escribir los estilos `app-footer*` en el bloque `<style>` del layout con el fondo `#0f172a`, tipografía Inter, los radios del sistema, separadores en blanco translúcido y color de acento en los estados de interacción; verificar que no quedan valores de color o radio sueltos fuera del lenguaje de `src/css/app.scss` (2h)
- [ ] 4.2 Reestilar el contenedor del mapa quitando el borde blanco de 1px y fijando su altura por CSS, sin tocar `onMounted` ni el identificador `#map`; verificar que el mapa renderiza con su marcador en la carga inicial, tanto en escritorio como en móvil, sin necesidad de redimensionar la ventana (1h)
- [ ] 4.3 Ajustar el comportamiento responsivo en los puntos de corte de 980 px, 620 px y 460 px; verificar en 1280, 980, 620 y 390 px que no hay desborde horizontal ni texto recortado, que los bloques se apilan en orden de lectura y que el mapa conserva una altura legible (1.5h)

## 5. Verificación y documentación

- [ ] 5.1 Comprobar contraste y accesibilidad: medir el texto principal y el secundario sobre `#0f172a` confirmando al menos 4.5:1, y recorrer el pie con la tecla de tabulación confirmando foco visible en cada enlace y acceso (1h)
- [ ] 5.2 Recorrer la revisión visual en páginas de distinto tipo (inicio, una página de deporte e institucional) para confirmar que el pie se comporta igual en todas las rutas; verificar que ninguna de ellas muestra desbordes, mapa vacío ni enlaces rotos (1h)
- [ ] 5.3 Documentar en `openspec/changes/req-5-mejorar-diseno-del-footer/` la cobertura de cada `#### Scenario:` de `specs/pie-de-pagina/spec.md` con la comprobación que lo valida, dejando constancia de que el repositorio no tiene arnés de pruebas automáticas (el script `test` de `package.json` es un marcador de posición) y de que por eso la cobertura automatizada queda fuera de esta entrega; verificar que no queda ningún Scenario sin comprobación asignada (1h)
- [ ] 5.4 Ejecutar `npm run build` y verificar que compila sin errores ni advertencias nuevas de TypeScript o del linter (0.5h)
