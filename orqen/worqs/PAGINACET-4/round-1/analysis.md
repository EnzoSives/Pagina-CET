# REQ-6 — análisis (ronda 1)

- **Analista:** Enzo Sives
- **Ruta:** development
- **Carril:** direct
- **Motivo del carril:** Un solo componente, unas 2 horas de trabajo, riesgo bajo y sin cambios de contrato.
- **Issue:** SIS-7
- **Plan y tareas:** [fast-lane-plan.md](./fast-lane-plan.md) · [fast-lane-tasks.md](./fast-lane-tasks.md)
- **Estimación:** 2 h

## Resumen

Centrar el contenido de la portada de la página de inicio (IndexPage.vue): etiqueta de la colonia, título, subtítulo y botones pasan de estar alineados a la izquierda a estar centrados sobre la imagen de fondo.

## Criterios de aceptación

- Dado que abro la página de inicio en escritorio, cuando carga la portada, entonces la etiqueta, el título, el subtítulo y los botones aparecen centrados horizontalmente.
- Dado que abro la página de inicio en móvil (600px o menos), cuando carga la portada, entonces el contenido sigue centrado y los botones siguen en columna a todo el ancho.
- Dado que la portada está centrada, cuando la miro, entonces el texto se lee bien sobre la imagen porque el degradado oscuro es simétrico.
- Dado que hago clic en cada botón o en la etiqueta de la colonia, cuando se ejecuta la acción, entonces navega o abre el mismo destino que antes.
- Dado que ejecuto npm run build, cuando termina, entonces compila sin errores.

## Plan (carril directo)

1. Centrar .hero-content, .hero-eyebrows y .hero-actions, y el texto del título y subtítulo.
2. Ajustar .hero-overlay para que el degradado sea simétrico y el texto se lea bien.
3. Revisar los media queries de móvil para que siga centrado y con botones en columna.
4. Ejecutar npm run build.

## Decisiones del analista

- **¿A qué portada se refiere el pedido?** → A la de la página de inicio (src/pages/IndexPage.vue).
- **¿Qué hay que cambiar de la portada?** → El diseño o la estructura.
- **¿Cómo debe quedar el diseño?** → Layout centrado: etiqueta, título, subtítulo y botones centrados sobre la imagen.
- **¿Qué vía se usa?** → direct: un solo componente, unas 2 horas, riesgo bajo.

## Riesgos

- El degradado y las manchas de fondo estaban pensados para texto a la izquierda; puede haber que ajustarlos.
- No hay pruebas automáticas: la verificación es el build y la revisión visual de QA.

