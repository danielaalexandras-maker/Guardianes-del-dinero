# Guardianes del Dinero

Plataforma educativa estática para el curso virtual **Guardianes del Dinero – Educación financiera para niños**.

## Contenido
- Página de bienvenida y presentación del curso.
- Registro local de estudiante con avatar.
- Ruta de aprendizaje organizada en los dos temas del diseño instruccional: (1) Descubriendo el mundo del dinero, con ahorro y planificación; (2) Lo necesito o lo quiero.
- Tienda virtual con presupuesto de $10.000.
- Simulador de meta de ahorro.
- Clasificación de necesidades y deseos.
- Foros con respuestas guardadas localmente.
- Evaluación del Tema 2 con 6 preguntas de selección múltiple, temporizador de 20 minutos, máximo 2 intentos y aprobación desde 80%.
- Progreso y puntos guardados con `localStorage`.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub.
2. Sube todos los archivos y carpetas de este proyecto. `index.html` debe quedar en la raíz.
3. En el repositorio, entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`.
6. Guarda. GitHub Pages publicará el sitio y mostrará la URL.

## Uso local
Abre `index.html` en un navegador moderno. Para probarlo, también puedes usar la extensión Live Server de Visual Studio Code.

## Almacenamiento y privacidad
Este proyecto no utiliza backend ni base de datos. El nombre del estudiante, las respuestas de foros, el avance, los puntos y los intentos de evaluación se almacenan en el navegador mediante `localStorage`. Por ello:
- Los datos no se sincronizan entre dispositivos ni navegadores.
- Borrar los datos del sitio o el almacenamiento del navegador puede eliminar el progreso.
- El registro es local y no constituye una autenticación segura.
- Los foros son simulados: no permiten comunicación entre estudiantes.

## Recursos externos
Los videos, lecturas y juegos enlazados pertenecen a plataformas externas. Su disponibilidad depende de esos servicios y de los permisos de acceso.

## Estructura
```text
guardianes-del-dinero/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── actividades.js
│   └── evaluaciones.js
└── assets/
    ├── images/
    └── icons/
```
