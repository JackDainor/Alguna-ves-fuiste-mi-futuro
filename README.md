# Libro digital personal

Plantilla responsive de libro digital hecha con HTML, CSS y JavaScript. Cada página ocupa la pantalla, con espacio para una imagen o un video y texto editable.

## Cómo personalizarlo

Abre `script.js` y modifica el array `pagesData`. Cada objeto representa una página:

- `chapter`: pequeño título o capítulo.
- `title`: título de la página.
- `text`: texto principal.
- `mediaType`: `"image"`, `"video"` o `"none"`.
- `src`: ruta del archivo multimedia.
- `mediaAlt`: descripción accesible de una imagen.
- `poster`: imagen previa opcional para un video.

Ejemplo de una página con imagen:

```js
{
  chapter: "CAPÍTULO 01",
  title: "Un día especial",
  text: "Aquí escribes tu propio texto.",
  mediaType: "image",
  src: "assets/images/mi-foto.jpg",
  mediaAlt: "Descripción de la fotografía"
}
```

Ejemplo de una página con video:

```js
{
  chapter: "UN RECUERDO",
  title: "Ese momento",
  text: "Unas palabras para acompañar el video.",
  mediaType: "video",
  src: "assets/videos/mi-video.mp4",
  poster: "assets/images/portada-video.jpg"
}
```

## Añadir tus archivos

Crea estas carpetas en el repositorio y sube tus propios archivos:

- `assets/images/` para fotos JPG, PNG o WebP.
- `assets/videos/` para videos MP4 (H.264 recomendado).

Los nombres y rutas deben coincidir exactamente con los escritos en `script.js`. No necesitas poner imágenes ni textos personales ahora: la plantilla incluye contenido de ejemplo que puedes reemplazar.

## Navegación

- Flechas anterior y siguiente en pantalla.
- Teclas izquierda y derecha en computadora.
- Deslizar a izquierda o derecha en teléfono.
- Indicadores inferiores para saltar a una página.
- Los videos tienen controles propios y se pausan al cambiar de página.

## Publicar

Puedes activar GitHub Pages desde **Settings → Pages → Deploy from a branch → main → /(root) → Save**.

También puedes importar el repositorio en Vercel y desplegarlo como proyecto estático, sin comando de build.

La plantilla no contiene formularios ni recopila información. Recuerda que si publicas el sitio como público, cualquier persona que tenga el enlace podrá ver las fotos y videos que agregues.
