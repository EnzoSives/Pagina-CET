# REQ-4 — análisis (ronda 1)

- **Analista:** Enzo Sives
- **Ruta:** development
- **Carril:** direct
- **Motivo del carril:** Cambio de estilos acotado a dos archivos (HomePerfil.vue y MovimientosPage.vue), sin cambio de contrato ni de datos, riesgo bajo, unas 3 horas.
- **Issue:** SIS-3
- **Plan y tareas:** [fast-lane-plan.md](./fast-lane-plan.md) · [fast-lane-tasks.md](./fast-lane-tasks.md)
- **Estimación:** 3 h

## Resumen

El cliente pide mejorar el diseño de la App CET porque dice que no se parece al resto de la página. Sin capturas ni detalle de su parte, el alcance se acotó a un pulido visual de las pantallas del socio (/homePerfil, /movimientos y /beneficios): la credencial, la tabla de movimientos y detalles mobile del perfil, para alinearlas con el tema global del sitio.

## Criterios de aceptación

- Dada la credencial del socio, cuando se abre, entonces usa los colores de marca del tema y no los azules fijos #1976d2 y #0d47a1, y conserva el mismo contenido y tamaño.
- Dada la pestaña de movimientos, cuando no hay movimientos o los hay, entonces la tabla y su estado vacío usan el estilo de tarjetas del tema (bordes suaves, tipografía y colores del tema) y no el estilo por defecto de Quasar.
- Dado un socio en mobile (ancho menor a 768px), cuando abre /homePerfil, entonces el panel de pestañas no deja un recorte blanco de esquinas rectas detrás de la tarjeta redondeada.
- Dadas las pantallas del socio (/homePerfil, /movimientos y /beneficios), cuando se comparan con la versión anterior, entonces no cambió ningún dato, texto ni comportamiento.
- Dado npm run build y npm run lint, cuando se ejecutan, entonces terminan sin errores.

## Plan (carril directo)

1. En HomePerfil.vue, reemplazar los degradados y sombras de .contenedor-credencial y .contenedor-credencial-mobile (#1976d2/#0d47a1) por los colores de marca del tema (variables de app.scss), manteniendo contenido y tamaño.
2. En MovimientosPage.vue, ajustar los estilos de .movements-table y del estado vacío (sin movimientos) para que usen el estilo de tarjetas del tema en lugar del estilo por defecto de Quasar.
3. En HomePerfil.vue, corregir en mobile el fondo del panel de pestañas (recorte blanco de esquinas rectas) y revisar el avatar repetido entre la cabecera y la tarjeta de perfil.
4. Revisar en el navegador /homePerfil, /movimientos y /beneficios en desktop y mobile, y comparar con la versión anterior para confirmar que no cambió ningún dato, texto ni comportamiento.
5. Ejecutar npm run build y npm run lint.

## Decisiones del analista

- **¿Qué pantallas entran en el alcance de "Mejorar diseño de App CET"?** → Todas las del socio: /homePerfil, /movimientos y /beneficios. En las capturas de dev ya están alineadas con el tema global, así que el trabajo es de pulido.
- **¿Qué se hace con /appcet, que no tiene ningún enlace y usa datos de ejemplo?** → Queda afuera: no se rehace ni se elimina. Se anota como pendiente (posible página a retirar en otro pedido).
- **¿Qué entra en el pulido?** → Los degradados de la credencial (pasar al azul de marca), la tabla de movimientos con su estado vacío, y los detalles mobile del perfil (recorte blanco del panel de pestañas y revisión del avatar repetido). /beneficios solo se revisa.
- **¿Se pregunta al cliente qué versión está publicada en cetpinamar.com.ar antes de avanzar?** → No: no se bloquea el pedido. El pulido es válido igual y la duda queda como riesgo.
- **¿Qué carril corresponde?** → Directo: dos archivos de estilos, riesgo bajo, sin cambio de contrato, unas 3 horas.

## Capacidades afectadas

- perfil-socio
- movimientos-cuenta

## Riesgos

- No se sabe qué versión está publicada en cetpinamar.com.ar: si es anterior al rediseño 73e5382, parte del problema ya está resuelto en dev y solo faltaría desplegar.
- El cliente no dio capturas ni detalle: lo que le desentona puede ser algo distinto de lo que se pule acá.
- No hay pruebas automáticas para cambios visuales: la verificación es manual en navegador (desktop y mobile) y con el build y el lint.
- /appcet queda sin tocar y con otro estilo; sigue siendo una página sin enlaces y con datos de ejemplo.

