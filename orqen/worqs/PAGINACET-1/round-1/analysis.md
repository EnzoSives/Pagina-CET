# REQ-5 — análisis (ronda 1)

- **Analista:** Enzo Sives
- **Ruta:** development
- **Carril:** light
- **Motivo del carril:** Una sola capacidad del sitio público y un solo componente afectado (src/layouts/MainLayout.vue), cambio presentacional sin contratos, datos ni dependencias nuevas, estimado en 14 horas según tasks.md. El carril direct habría alcanzado por tamaño y riesgo, pero el analista eligió light para dejar documentado en OpenSpec el comportamiento del pie de página, que es una parte visible del sitio sin ninguna spec previa.
- **Issue:** SIS-5
- **Cambio de OpenSpec:** openspec/changes/req-5-mejorar-diseno-del-footer/ (ver [spec-link.md](./spec-link.md))
- **Estimación:** 15 h

## Resumen

El cliente pide modernizar el footer del sitio del CET porque se ve anticuado. El diagnóstico es que el footer es la única parte del sitio que quedó fuera del sistema de diseño ya adoptado (variables, tipografía Inter y clases app-* de src/css/app.scss): sigue siendo una tarjeta con fondo casi negro y clases tipográficas por defecto de Quasar. Se rediseña con el lenguaje visual del sistema y se reorganiza ligeramente su contenido en bloques de identidad, navegación, deportes, contacto y ubicación, más una barra inferior con el aviso de derechos reservados, conservando todos los destinos y el mapa.

## Criterios de aceptación

- Dado un visitante en cualquier página, Cuando llega al final, Entonces ve el footer con fondo #0f172a, tipografía Inter y los radios del sistema de diseño, sin q-card, sin bg-dark y sin las clases text-h6 / text-subtitle2 por defecto de Quasar.
- Dado el footer en 1280 px, Cuando se observa su estructura, Entonces muestra los bloques de identidad del club, navegación del sitio, deportes y actividades y contacto, además del bloque de ubicación con el mapa, y una barra inferior separada con el aviso de derechos reservados y el año en curso, que no aparece duplicado en ningún otro bloque.
- Dada la columna de navegación, Cuando se la compara con el encabezado, Entonces presenta un enlace por cada entrada de navItems con la misma etiqueta y el mismo destino, abriendo la tienda en una pestaña nueva, y una entrada nueva agregada a navItems aparece en el footer sin editarlo.
- Dado el bloque de deportes, Cuando se lo recorre, Entonces muestra Hockey, Patin, Arquería3D y Ciclismo más la entrada de colonia y campus deportivo, sin Running por estar excluido de la lista del encabezado, y cada entrada navega a su ruta /deporte/:deporte o a /colonia.
- Dados los cinco accesos de contacto, Cuando se activa cada uno, Entonces abre exactamente el mismo destino que antes del rediseño (Facebook, Instagram, WhatsApp, mailto:info@cetpinamar.com.ar y el chat del agente), y cada control por icono conserva su nombre accesible.
- Dado el bloque de contacto, Cuando el visitante selecciona el correo o el teléfono mostrados como texto, Entonces puede copiarlos, y al activarlos se inicia respectivamente un correo nuevo y una conversación de WhatsApp.
- Dado el mapa, Cuando carga cualquier página, Entonces sigue montándose en el elemento #map con el marcador del club en las mismas coordenadas, con altura efectiva y sin el borde blanco de 1px que hoy lo recuadra, y el acceso de cómo llegar sigue abriendo el mismo servicio de mapas externo.
- Dado el footer en 1280, 980, 620 y 390 px de ancho, Cuando se lo recorre, Entonces no aparece desborde horizontal ni texto recortado, los bloques se apilan en orden de lectura en 620 px o menos y el mapa conserva una altura legible.
- Dado el texto sobre el fondo #0f172a, Cuando se mide el contraste, Entonces el texto principal y el secundario alcanzan al menos 4.5:1, y al recorrer el footer con la tecla de tabulación cada enlace y acceso recibe el foco en orden de lectura con un indicador visible.
- Dado el proyecto, Cuando se ejecuta npm run build, Entonces compila sin errores ni advertencias nuevas de TypeScript o del linter.

## Decisiones del analista

- **¿Cuánto se toca la estructura del footer: solo el estilo, una reorganización ligera, o se saca el mapa del footer?** → Rediseño visual con reorganización ligera: misma información, columnas de identidad, navegación, deportes y contacto, barra inferior con el aviso de derechos y el mapa más compacto dentro del footer. Es lo que más cambia la percepción de modernidad sin perder funciones ni crecer a dos componentes.
- **¿Qué contenido llevan las columnas: se reutilizan los enlaces del encabezado, se agregan dirección y horarios, o no va columna de navegación?** → Se reutiliza lo que ya existe en el repositorio: la navegación se deriva de navItems para que encabezado y footer no puedan divergir, los deportes de la lista de deportes más coloniaLabel, y el contacto suma correo y teléfono como texto seleccionable. No se agregan dirección ni horarios porque no existen en el repositorio y el cliente no los aportó en esta ronda.
- **¿Qué tratamiento visual: oscuro con el slate de la paleta, footer claro integrado, o conservar el negro actual?** → Oscuro con el slate profundo de la paleta (#0f172a, el mismo valor que --color-text): ancla visualmente el cierre de la página, contrasta con el contenido claro y convierte el color en una decisión de diseño en vez de un valor suelto. Se suman jerarquía tipográfica con Inter, separadores en blanco translúcido, los radios del sistema y el naranja de acento en los estados de interacción.
- **¿Qué carril se usa, dado que el cambio es presentacional y afecta un solo componente?** → El analista eligió el carril light en lugar del direct que se había recomendado: se documenta el comportamiento del pie de página como capacidad en OpenSpec, lo que deja criterios verificables para una parte del sitio que no tenía ninguna spec previa.
- **¿La columna de navegación puede enlazar a una página general de deportes?** → No: no existe una ruta general de deportes, solo /deporte/:deporte (src/router/routes.ts:22), y la entrada de navItems correspondiente es un desplegable sin path propio. Por eso esa entrada se filtra de la columna de navegación y los deportes se listan uno por uno en su propio bloque.
- **¿Se usa el componente q-footer de Quasar para el nuevo pie?** → No: está pensado para pies adheridos a la ventana dentro de q-layout y cambiaría el comportamiento de desplazamiento de todas las páginas, que no es lo pedido. Se usa un elemento semántico de pie de página propio, a ancho completo.
- **¿Se modifica la inicialización del mapa de OpenLayers?** → No: se conservan el identificador #map y el bloque onMounted tal cual. El rediseño solo cambia el contenedor que envuelve al mapa, le quita el borde blanco de 1px y le fija la altura por CSS, para no arriesgar la inicialización.
- **¿Se automatiza la cobertura de los escenarios de la spec?** → No en esta entrega: el repositorio no tiene arnés de pruebas (el script test de package.json es un marcador de posición) y montarlo implicaría agregar dependencias, lo que excede el pedido. La cobertura queda como comprobación manual documentada por escenario (tarea 5.3) más npm run build, y así quedó registrado de forma explícita para que no parezca un olvido.

## Capacidades afectadas

- pie-de-pagina

## Riesgos

- El pie se renderiza en todas las rutas: un defecto visual o un error de plantilla queda visible en todo el sitio. Mitigación: la revisión visual recorre páginas de distinto tipo (inicio, una página de deporte e institucional) y el build debe pasar antes de cerrar la implementación.
- Si el contenedor del mapa queda con altura nula en el momento del montaje, OpenLayers dibuja un lienzo vacío sin lanzar error. Mitigación: la altura se fija por CSS y la revisión visual comprueba explícitamente la carga inicial del mapa en escritorio y en móvil, no solo tras redimensionar.
- Reorganizar el pie en más columnas aumenta la densidad de enlaces y puede volverlo pesado en tabletas. Mitigación: los puntos de corte reducen a dos columnas en 980 px antes de apilar en 620 px.
- No hay pruebas automáticas que detecten una regresión en los destinos de los enlaces. Mitigación: los destinos se reutilizan de los manejadores existentes (handleNavClick, goToDeportes, goToExternal, abrirChat) en lugar de reescribirse, y cada destino figura en los criterios de aceptación para su comprobación manual.
- El fondo elegido #0f172a coincide con el valor de --color-text del sistema, por lo que esa variable no puede usarse como color de texto dentro del pie. Mitigación: los estilos del pie definen sus propios colores de texto claros.

## Supuestos de la especificación

- El fondo slate #0f172a y los acentos del sistema se consideran la definición operativa de moderno acordada con el analista; no hay guía de marca del CET documentada en el repositorio contra la cual contrastarla.
- Los puntos de corte responsivos del pie se alinean con los que ya usa src/css/app.scss (980 px, 620 px y 460 px) en lugar de los del framework.
- El contraste se resuelve con blanco para el texto principal y blanco al 70 % para el secundario sobre #0f172a; los separadores en blanco al 10-12 % no transportan información y por eso no quedan sujetos al umbral de contraste de texto.
- Los recursos de marca de las redes sociales (imágenes PNG en src/assets) se reutilizan tal cual; no se reemplazan por una librería de iconos.
- El pie permanece dentro de src/layouts/MainLayout.vue y no se extrae a un componente propio en esta entrega, para no mover la inicialización del mapa ni el manejo del chat.
- La dirección de calle y los horarios de atención se incorporarán al bloque de contacto cuando el cliente los aporte, sin cambiar la estructura ni los criterios acordados.

