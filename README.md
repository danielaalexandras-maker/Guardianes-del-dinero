# Guardianes del Dinero – Curso virtual

Aula virtual infantil elaborada con HTML5, CSS3 y JavaScript puro. Está preparada para publicarse en GitHub Pages y no necesita instalación, servidor ni base de datos.

## Contenido
- `index.html`: estructura y contenidos del curso.
- `styles.css`: diseño responsive, colores y componentes visuales.
- `script.js`: navegación, progreso, puntos, insignias, actividades, foros locales, tienda, alcancía y evaluación.
- `assets/`: ilustraciones e infografías incorporadas desde el documento de diseño instruccional.

## Publicar en GitHub Pages
1. Descomprime `guardianes-del-dinero.zip` en tu computador.
2. Ingresa a https://github.com e inicia sesión.
3. Crea un repositorio nuevo. Por ejemplo: `guardianes-del-dinero`.
4. Selecciona la opción **Public** y crea el repositorio.
5. Dentro del repositorio, selecciona **Add file → Upload files**.
6. Arrastra el contenido de la carpeta `guardianes-del-dinero` (no subas el ZIP como único archivo). Deben quedar `index.html`, `styles.css`, `script.js`, `README.md` y la carpeta `assets` en la raíz del repositorio.
7. Pulsa **Commit changes**.
8. Abre **Settings → Pages**.
9. En **Build and deployment**, selecciona **Deploy from a branch**.
10. En Branch selecciona `main` y carpeta `/ (root)`. Pulsa **Save**.
11. Espera unos minutos y vuelve a Settings → Pages. GitHub mostrará la dirección pública del curso.

## Notas de funcionamiento
- El progreso, puntos, insignias, reflexiones, foro, meta de ahorro y número de intentos se guardan mediante `localStorage` en el navegador del estudiante.
- Los foros son espacios de escritura individual: no transmiten ni publican respuestas, porque el proyecto no utiliza un servidor ni una base de datos.
- Los enlaces de videos, lecturas, juegos y evaluaciones externas se abren en una pestaña nueva. Su disponibilidad depende de los sitios externos.
- La evaluación interactiva local tiene 6 preguntas, límite de 20 minutos, máximo 2 intentos y aprobación desde el 80 %. El navegador debe permanecer abierto durante el intento.
- El documento fuente propone 10 horas para el primer tema y 5 horas adicionales de trabajo bibliográfico; la programación definitiva queda sujeta a la programación académica.

## Requisitos
Un navegador actualizado (Chrome, Edge, Firefox o Safari). Conexión a internet para abrir recursos externos y cargar la fuente tipográfica opcional; el curso y sus actividades locales funcionan sin servicios de terceros.
