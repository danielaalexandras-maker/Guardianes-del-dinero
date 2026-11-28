# Guardianes del Dinero – Aula virtual

Proyecto web estático de educación financiera para niños, diseñado para publicarse en **GitHub Pages**.

## Contenido incluido

- Página de inicio con panel de progreso.
- Ruta de aprendizaje y navegación tipo LMS.
- Tema 1: Descubriendo el mundo del dinero.
  - Qué es el dinero, su valor y evolución.
  - Ahorro y planificación financiera.
  - Tienda virtual con presupuesto de $10.000 COP.
  - Planificador interactivo de $20.000 COP.
- Tema 2: Lo necesito o lo quiero.
  - Necesidades y deseos.
  - Historias de Tomás.
  - Actividad interactiva de clasificación.
  - Espacio de reflexión tipo foro.
- Evaluaciones interactivas:
  - Tema 1: cinco preguntas.
  - Tema 2: seis preguntas, 20 minutos, máximo dos intentos y aprobación desde 80 %.
- Distribución de evaluación según el documento instruccional: 30 %, 25 %, 20 %, 15 % y 10 %.
- Progreso, reflexiones y resultados guardados localmente en el navegador.

## Publicar en GitHub Pages

1. Descomprime `guardianes-del-dinero-github-pages.zip`.
2. Crea un repositorio en GitHub, por ejemplo `guardianes-del-dinero`.
3. Sube **el contenido** de esta carpeta al directorio raíz del repositorio. El archivo `index.html` debe quedar en la raíz.
4. En GitHub abre **Settings → Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`. Guarda.
7. Espera a que GitHub Pages publique el sitio. La dirección tendrá el formato `https://TU-USUARIO.github.io/guardianes-del-dinero/`.

## Personalizar recursos audiovisuales

El documento Word de base menciona videos, infografías y algunos enlaces como “link”, pero no incluye las direcciones de todos esos recursos. Para evitar enlaces inventados, el sitio los señala como pendientes de incorporación. Cuando tengas las URLs definitivas, puedes agregarlas editando `index.html` o `js/app.js`.

## Alcance técnico importante

- El curso es de **acceso libre**: no exige registro ni contraseña.
- Es una aplicación estática, sin servidor ni base de datos.
- El progreso y los textos de reflexión se guardan en `localStorage` del navegador/dispositivo. No se sincronizan entre equipos ni se comparten con el docente.
- El espacio de foro es una reflexión individual local, no un foro público entre estudiantes. Para publicar aportes y comentarios compartidos se necesita conectar un LMS o backend.
- Las evaluaciones funcionan en el navegador; no generan actas oficiales ni reportes centralizados.
- Los enlaces a materiales externos dependen de la disponibilidad de sus sitios de origen.

## Estructura

```text
guardianes-del-dinero/
├── index.html
├── styles.css
├── js/
│   └── app.js
├── assets/
└── README.md
```

## Ejecutar localmente

Abre `index.html` en un navegador moderno. Para una experiencia idéntica a GitHub Pages, puedes servir la carpeta con cualquier servidor estático local.
