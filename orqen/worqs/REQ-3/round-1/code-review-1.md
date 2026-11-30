# Revisión de código — SIS-2 (REQ-3), PR #2

**Veredicto: Aprobable con cambios menores.** No hay hallazgos bloqueantes. Falta ver las páginas en pantalla.

## Resumen

- El PR toca solo `public/deportes.json` y los registros de orqen; no hay cambios fuera del pedido.
- Las 5 fichas (Fútbol, Patín, Hockey, Arquería 3D y Ciclismo) usan una estructura común: título con emoji, bloques `grupo` (Horarios, Lugar, Profesor/es, Cuota), `aclaraciones` y Contacto.
- Se comparó el texto de cada ficha antes y después, palabra por palabra: no se perdió ningún dato. Solo cambiaron rótulos (`Prof`/`Profesor`/`Profesores` → `Profesor/es`, `Mensual` → `mensual`), la frase de Patín que pasó a `📍 Lugar` y los emojis `🕒`/`📋` de Ciclismo.
- Los 4 criterios de aceptación se cumplen. El JSON es válido (`JSON.parse`) y el build lo verificó `TESTING`.
- No hay suites de pruebas: la verificación fue manual y con el build. No se vio en un navegador.

## Hallazgos

### #1 · to verify · `src/pages/DeportesPage.vue:154-156`
Cada grupo usa un `h4` con `margin: 30px 0 12px` y párrafos con `margin: 14px 0`. Hockey tiene 9 grupos y la ficha puede quedar muy larga. "NO FEDERADOS" y "FEDERADOS" son `h4`, igual que los grupos, sin jerarquía visual. Las clases `grupo` y `aclaraciones` no tienen estilos propios.
- Qué revisar: abrir `/#/deporte/Hockey` y las otras 4 fichas en desktop y mobile.
- Soluciones: (a) dejarlo si se ve bien; (b) agregar estilos de `.grupo` y `.aclaraciones` con menos margen; (c) subir "NO FEDERADOS"/"FEDERADOS" a un nivel superior.

### #2 · minor · `public/deportes.json` (Fútbol, Patín, Ciclismo)
`📍 Lugar` aparece por grupo en Fútbol y Ciclismo y a nivel de ficha en Patín. No rompe ningún criterio. Solución: dejarlo, o uniformarlo en una tarea aparte.

### #3 · minor · `public/deportes.json` (Hockey)
El rótulo es `💵 Cuota mensual: $25.000.` y el criterio habla de `💵 Cuota`. Es una diferencia de redacción sin consecuencia.
