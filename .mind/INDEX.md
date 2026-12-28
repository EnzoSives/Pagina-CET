# Guía de la bóveda

Lo que los agentes necesitan saber del repositorio y no se ve a simple vista en el código. La carpeta `.mind/` es una bóveda de
mind: las personas la leen y la editan con esa app, y Orqen escribe en el mismo formato. En cada etapa se leen esta guía y
`Áreas/Proyecto/Reglas del repositorio.md`.

- Cada nota es un tema. El título es el nombre del archivo y la carpeta es el tema: `Áreas/<Tema>/<Título>.md`.
- Un hecho es una sección `## Título` con 2 a 6 líneas y su pie: `> K-<área>-<código> · vigente · fuentes: \`ruta\` · verificado: AAAA-MM-DD`.
- Un hecho por sección. Buscá con `orqen knowledge search <palabras>` antes de agregar, y actualizá lo que ya está.
- Las notas se enlazan por su nombre: `[[Título]]` o `[[Título#Sección]]`.
- Si el código o las especificaciones contradicen algo, corregilo o marcalo con `orqen knowledge flag <id> "<motivo>"`.

| Carpeta | Contenido | Cuándo leerlo |
|---|---|---|
| Áreas/Proyecto/ | Las reglas del repositorio y su descripción | Siempre |
| Áreas/<Tema>/ | Reglas de negocio, arquitectura, decisiones y lo que se aprendió | Al tocar ese tema |
| Áreas/Agentes/ | Lecciones por etapa | Las lee cada etapa sola |
| Proyectos/Worqs/ | Una nota por worq activo | Cuando un worq toca lo mismo |
| Proyectos/Por aprobar/ | Aportes que esperan a una persona | Nunca (todavía no son confiables) |
| Recursos/ | Material de consulta y archivos importados | Al buscar un tema |
| Archivo/ | Worqs cerrados, el diario y lo que ya no rige | Rara vez |
