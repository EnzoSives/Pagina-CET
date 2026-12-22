# SIS-6: Mejorar page Login

Pedido: SIS-6 (worq PAGINACET-3). Lane: direct. Base: `dev`.

## Resumen

Rediseño visual de la pantalla de inicio de sesión (`src/pages/LoginPage.vue`) para que tenga un aspecto más moderno. El cambio es solo de presentación: la autenticación con Firebase, las validaciones, los mensajes de error, el estado de carga y la redirección no cambian.

## Cambios por capacidad

- **login-page** (`src/pages/LoginPage.vue`):
  - Tarjeta con bordes redondeados, sombra suave y fondo degradado; ancho fijo de 400px que pasa a ocupar todo el ancho en móvil (menos de 600px).
  - Título más destacado (`text-h5`, peso bold).
  - Campos con esquinas redondeadas y anillo de foco azul.
  - Botón "Ingresar" como acción principal (`unelevated`, tamaño `lg`, sin mayúsculas forzadas).
  - Banner de error con esquinas redondeadas y la misma animación de entrada.
  - Estilos nuevos solo con clases `scoped`; no se agregaron dependencias ni colores nuevos (se usan los de `src/css/quasar.variables.scss`).

## Decisiones y desvíos

- Alcance acordado con el analista: solo `LoginPage.vue`. No se tocó `ResetPassword.vue`, ni logo o imágenes de marca.
- Sin desvíos del plan aprobado (`fast-lane-plan.md`).
- La rama remota `PAGINACET-3` tenía 6 commits que esta copia no tenía (actualizaciones del kit de orqen, un merge de `origin/dev` y la eliminación de `orqen/environment.yaml`). Se unieron con un merge antes de subir la etapa. No hay cambios en `src/` en ese merge.

## Pruebas (criterios de aceptación)

Pruebas de QA registradas con `orqen testing SIS-6` (7 de 7 con resultado ok):

1. Diseño de escritorio de `/login` (criterio de escritorio).
2. Formulario en móvil, menos de 600px (criterio de móvil).
3. Banner de error con credenciales incorrectas (mismo mensaje de antes).
4. Mensajes de validación de email y contraseña (los mismos de antes).
5. Enlace "¿Olvidaste tu contraseña?" lleva a `/reset-password`.
6. Estados deshabilitados durante el login.
7. El build (`npm run build`) pasa.

Verificación local del desarrollador: `npm run build` terminó con éxito y `npm run lint` no reportó errores. No hay pruebas unitarias ni e2e en el repositorio.

## Conocimiento

El vault `conocimiento/` todavía no fue generado en este repositorio (`orqen knowledge status`). No se registró el delta de conocimiento: el cambio no altera reglas de negocio, decisiones, convenciones ni la forma de construir o probar el proyecto.

## Riesgos y pendientes

- Los estilos son nuevos para la pantalla de login; los cambios de Quasar se limitan a clases `scoped` de `LoginPage.vue`.
- Sin pruebas automáticas en el repositorio: la verificación depende del build y de la revisión visual de QA.
- Pendiente de revisión del senior en GitHub.
