# SIS-6 — análisis (ronda 1)

- **Analista:** Enzo Sives
- **Ruta:** development
- **Carril:** direct
- **Motivo del carril:** Un solo componente (src/pages/LoginPage.vue), unas pocas horas, riesgo bajo y sin cambios de contrato.
- **Issue:** SIS-6
- **Plan y tareas:** [fast-lane-plan.md](./fast-lane-plan.md) · [fast-lane-tasks.md](./fast-lane-tasks.md)
- **Estimación:** 3 h

## Resumen

Mejorar visualmente la pantalla de inicio de sesión (LoginPage.vue) para que tenga un aspecto más moderno, cambiando solo la presentación: tipografía, espaciados, tarjeta, colores y estados de foco y error. La autenticación, las validaciones, los mensajes de error y la redirección no cambian.

## Criterios de aceptación

- Dado que se abre /login en escritorio, cuando se muestra la pantalla, entonces la tarjeta tiene el nuevo diseño y el título, los campos y el botón 'Ingresar' tienen jerarquía visual clara.
- Dado un ancho de móvil (menos de 600px), cuando se muestra el formulario, entonces ocupa el ancho disponible sin desbordes.
- Dado un login con credenciales incorrectas, cuando aparece el banner de error, entonces se ve con el nuevo estilo y muestra el mismo mensaje de antes.
- Dado un email o una contraseña inválidos, cuando se valida el formulario, entonces aparecen los mismos mensajes de validación que hoy.
- Dado el enlace '¿Olvidaste tu contraseña?', cuando se pulsa, entonces sigue llevando a /reset-password.
- Dado un login en curso, cuando loading es verdadero, entonces los campos y el botón quedan deshabilitados como antes.
- El build (npm run build) pasa.

## Plan (carril directo)

1. Revisar la estructura actual de LoginPage.vue y definir la nueva presentación (tipografía, espaciados, tarjeta, colores).
2. Aplicar los cambios de template y estilos scoped en LoginPage.vue sin modificar la lógica del script.
3. Verificar en escritorio y móvil los criterios visuales, el banner de error, los estados deshabilitados y el enlace de recuperación.
4. Ejecutar npm run build y registrar el resultado.

## Decisiones del analista

- **¿Qué alcance tiene el rediseño?** → Solo LoginPage: estilos y layout. Sin tocar ResetPassword, ni logo o imágenes de marca, ni la lógica de autenticación.
- **¿Se aprueba el análisis y la lane?** → Sí. Análisis aprobado por el analista y lane direct.

## Capacidades afectadas

- login-page

## Riesgos

- Cambios de estilos globales de Quasar podrían afectar otras pantallas; se limitan a estilos scoped de LoginPage.vue.
- Sin pruebas automáticas en el repositorio: la verificación depende del build y de la revisión visual.

