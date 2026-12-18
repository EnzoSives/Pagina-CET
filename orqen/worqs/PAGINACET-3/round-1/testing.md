# SIS-6 — pruebas (ronda 1)

- **Probó:** Enzo Sives

7 de 7 pruebas hechas.

## Preparar

- Levantar la aplicación con npm run dev (puerto 9000) en la máquina de pruebas.
- Tener a mano una cuenta válida y una inválida para probar el login.

## Lista

1. ✔ **Diseño de escritorio de /login** (Dado que se abre /login en escritorio, cuando se muestra la pantalla, entonces la tarjeta tiene el nuevo diseño y el título, los campos y el botón 'Ingresar' tienen jerarquía visual clara.)
   1) Abrir /login en un navegador de escritorio.
   Esperado: La tarjeta tiene bordes redondeados y sombra, el título se destaca y el botón 'Ingresar' es la acción principal.
   Resultado: funciona · Enzo Sives · 2026-12-17 11:34
2. ✔ **Formulario en móvil (menos de 600px)** (Dado un ancho de móvil (menos de 600px), cuando se muestra el formulario, entonces ocupa el ancho disponible sin desbordes.)
   1) Abrir /login con el ancho de un móvil (menos de 600px).
   Esperado: El formulario ocupa el ancho disponible sin desbordes ni sombra de tarjeta.
   Resultado: funciona · Enzo Sives · 2026-12-17 11:34
3. ✔ **Banner de error con credenciales incorrectas** (Dado un login con credenciales incorrectas, cuando aparece el banner de error, entonces se ve con el nuevo estilo y muestra el mismo mensaje de antes.)
   1) Escribir un email válido y una contraseña incorrecta de al menos 6 caracteres.
   2) Pulsar 'Ingresar'.
   Esperado: Aparece el banner rojo con el nuevo estilo y el mismo mensaje de error de antes.
   Resultado: funciona · Enzo Sives · 2026-12-17 11:38
4. ✔ **Mensajes de validación de email y contraseña** (Dado un email o una contraseña inválidos, cuando se valida el formulario, entonces aparecen los mismos mensajes de validación que hoy.)
   1) Escribir un email con formato inválido y una contraseña de menos de 6 caracteres.
   2) Salir de cada campo.
   Esperado: Aparecen los mismos mensajes de validación que antes: 'Formato de email inválido' y 'La contraseña debe tener al menos 6 caracteres'.
   Resultado: funciona · Enzo Sives · 2026-12-18 14:48
5. ✔ **Enlace a recuperar contraseña** (Dado el enlace '¿Olvidaste tu contraseña?', cuando se pulsa, entonces sigue llevando a /reset-password.)
   1) Pulsar '¿Olvidaste tu contraseña?'.
   Esperado: La aplicación navega a /reset-password.
   Resultado: funciona · Enzo Sives · 2026-12-18 14:48
6. ✔ **Estados deshabilitados durante el login** (Dado un login en curso, cuando loading es verdadero, entonces los campos y el botón quedan deshabilitados como antes.)
   1) Con una cuenta válida, pulsar 'Ingresar' y observar mientras se procesa.
   Esperado: Mientras se procesa, los campos y el botón quedan deshabilitados y el botón muestra el indicador de carga.
   Resultado: funciona · Enzo Sives · 2026-12-18 14:48
7. ✔ **El build pasa** (El build (npm run build) pasa.)
   1) Ejecutar npm run build en la rama del pedido.
   Esperado: El build termina sin errores.
   Resultado: funciona · Enzo Sives · 2026-12-18 14:48
