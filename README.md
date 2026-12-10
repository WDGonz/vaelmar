# Vael'mar

Mapa 3D interactivo de Vael'mar, un archipiélago mitológico formado por el cuerpo del titán caído Kor.

Se puede girar y acercar la cámara, cambiar entre las cuatro eras del mundo, abrir las leyendas de cada lugar y seguir la ruta de la heroína Nimae. Incluye una galería de personajes con retratos ilustrados y fichas, y sonido ambiente generado en el navegador: mar, viento, truenos y el latido del volcán.

## Estructura

- `index.html`: el sitio completo (Three.js 0.160 desde CDN, sin compilación).
- `docs/biblia-del-mundo.md`: la biblia del mundo (cosmogonía, panteón, regiones, eras, pueblos, leyendas y personajes).

## Cómo verlo en local

Los módulos de JavaScript no cargan abriendo el archivo directamente; hace falta un servidor local:

```bash
python -m http.server 8000
```

y abrir `http://localhost:8000`.

## Publicación

El sitio se publica con GitHub Pages desde la rama `main`, carpeta raíz.
