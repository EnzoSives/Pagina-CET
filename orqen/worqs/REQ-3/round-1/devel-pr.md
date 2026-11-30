# REQ-3 / SIS-2 — Unificar textos en las páginas de deportes

## Resumen

Las fichas de `/#/deporte/*` tenían estructuras y rótulos distintos. Este PR las pasa a una estructura común, solo cambiando el contenido de `public/deportes.json`. No se tocó código de la aplicación.

## Cambios por capacidad

Estructura común de cada ficha: título con emoji, descripción breve, un bloque `grupo` por categoría con `🗓️ Horarios`, `📍 Lugar`, `👨‍🏫 Profesor/es` y `💵 Cuota`, un bloque `aclaraciones` (`📝 Aclaraciones`) y `📞 Contacto`. Las secciones sin dato se omiten, sin textos de relleno.

- **Fútbol:** los dos grupos pasan de una línea con guiones a un bloque con un rótulo por línea.
- **Patín:** cada categoría es un bloque con su horario; el lugar queda como `📍 Lugar` y la participación en competencias pasa a `📝 Aclaraciones`.
- **Hockey:** un bloque por categoría (no federados y federados) y las aclaraciones en su bloque. Se corrigió el rótulo `Cuota Mensual: $25.000` a `Cuota mensual: $25.000`.
- **Arquería 3D:** las clases pasan a un bloque con `Horarios` y `Profesor/es`. No tiene lugar ni cuota, y esas secciones no aparecen.
- **Ciclismo:** `Horarios` y `Lugar` van en un bloque `Bike Park`, los requisitos para alquilar pasan a `Aclaraciones` y el teléfono queda como `📞 Contacto`.

## Decisiones y desvíos

- Se unificaron los rótulos (`Prof:` y `Profesor:` pasan a `Profesor/es:`). No se reescribió la redacción ni se cambió ningún dato (precios, horarios, profesores, teléfonos, direcciones).
- Patín: la frase «La actividad se desarrolla en el Polideportivo Municipal de Pinamar» pasa a `📍 Lugar: Polideportivo Municipal de Pinamar`. Es un cambio de redacción mínimo para respetar el rótulo común.
- Ciclismo: el encabezado `🕒 Horarios` y la lista de requisitos se reubicaron para seguir la estructura.
- La corrección del rótulo `Cuota mensual` en Hockey estaba sin commitear y entra con este PR.
- No hay estilos nuevos para las clases `grupo` y `aclaraciones`: solo existe una regla que oculta el primer `h3` (`src/pages/DeportesPage.vue:153`). Los bloques se muestran con el estilo por defecto.

## Pruebas

El proyecto no tiene suites de pruebas, así que `TESTING` verificó con el build (`orqen env test build`):

| Criterio de aceptación | Cómo se verificó |
|---|---|
| Mismo orden y rótulos en todas las fichas | Revisión manual de `public/deportes.json` (sin prueba automática) |
| Sin datos faltantes ni textos de relleno | Revisión manual del JSON |
| No cambió ningún dato | Comparación hecha por desarrollo; no se verificó de forma independiente |
| `npm run build` sin errores y JSON válido | `npm run build` terminó con `Build succeeded` y `JSON.parse` del archivo sin errores |

## Cómo verificar

1. Abrir `/#/deporte/Futbol`, `Patin`, `Hockey`, `Arquería3D` y `Ciclismo`.
2. Comprobar que las secciones aparecen en el mismo orden y con los mismos rótulos.
3. Comparar los textos con la versión anterior (`git diff origin/dev -- public/deportes.json`) y confirmar que no cambió ningún dato.

## Knowledge

Sin cambios en `orqen/knowledge`: el cambio es solo de contenido y no agrega reglas, decisiones ni convenciones.

## Riesgos y pendientes

- **Sin revisión visual:** las páginas no se vieron en un navegador. Los bloques nuevos usan estilos por defecto y `h4` dentro del contenido, así que conviene mirarlas en pantalla antes de mergear.
- **Sin pruebas automáticas:** se sugiere una prueba que valide que el JSON es válido y que cada ficha respeta la estructura, configurada en `tests` de `orqen/environment.yaml`.
