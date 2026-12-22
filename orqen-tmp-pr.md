# Cambiar portada (REQ-6 / SIS-7, worq PAGINACET-4)

## Resumen
Se centra el contenido de la portada de la página de inicio: etiqueta de la colonia, título, subtítulo y botones pasan de estar alineados a la izquierda a estar centrados sobre la imagen de fondo.

## Cambios por capacidad
Solo `src/pages/IndexPage.vue` (estilos de la sección hero):
- `.hero-section`: `justify-content: center` y `text-align: center`.
- `.hero-content`: `width: 100%`, `margin: 0 auto` y padding lateral simétrico (40px).
- `.hero-eyebrows` y `.hero-actions`: `justify-content: center`.
- `.hero-subtitle`: `margin: 0 auto 36px`.
- `.hero-overlay`: el degradado lineal (oscuro a la izquierda) pasa a radial simétrico para mantener la legibilidad del texto.
- En móvil (600px o menos) no se tocaron los media queries: los botones siguen en columna a todo el ancho.

## Decisiones y desviaciones
- Vía `direct`, según el plan aprobado. Sin desviaciones.
- No se modificaron textos, imagen, botones ni acciones.

## Pruebas frente a los criterios de aceptación
- El proyecto no tiene pruebas automáticas. Solo se ejecutó `npm run build`: compila sin errores (observado).
- Los criterios de centrado en escritorio y móvil, legibilidad y destino de los botones no se verificaron visualmente: quedan para QA en `TESTING` (lista de comprobaciones manuales en el registro del worq).

## Cómo verificar
1. `npm run dev` y abrir la página de inicio (puerto 9000).
2. Revisar en escritorio y con ancho de 600px o menos: contenido centrado, texto legible, botones en columna en móvil.
3. Probar la etiqueta de la colonia y los cuatro botones: mismo destino que antes.

## Conocimiento
Sin cambios en `conocimiento/`: cambio puramente visual, sin reglas, decisiones ni convenciones nuevas.

## Riesgos
- El degradado radial oscurece toda la imagen de forma pareja; puede requerir ajuste fino de intensidad tras la revisión visual.
- Las manchas animadas de fondo (`.blob`) no se modificaron; siguen ubicadas a la derecha.
