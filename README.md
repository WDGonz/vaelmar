# Vael'mar

Mapa 3D interactivo de Vael'mar, un archipiélago mitológico formado por el cuerpo del titán caído Kor.

Se puede girar y acercar la cámara, cambiar entre las cuatro eras del mundo, abrir las leyendas de cada lugar y seguir la ruta de la heroína Nimae. Incluye una galería de personajes con retratos ilustrados y fichas. El navegador genera el sonido del mar, el viento, los truenos y el latido del volcán.

## La memoria del mar

Activa **Sonido** para escuchar el ambiente y [La memoria del mar](audio/la-memoria-del-mar.mp3), una pieza instrumental original en 6/8 para flauta, arpa, laúd, cuerdas y percusión. La música se repite cada 96 segundos y sigue al cambiar de era. Baja de volumen durante la explosión, los primeros latidos y el hundimiento de Orvane.

Ajusta **Música** para equilibrarla con el ambiente o bájala a cero para oír solo los efectos. **Sonido** silencia ambos. El mapa descarga la pista únicamente al activar el sonido y los efectos funcionan aunque la descarga falle.

## El Primer Latido

Selecciona **El Llanto** y después **Las Chispas** con los botones del mapa o las teclas `2` y `3`. Durante diez segundos, la cámara sigue la primera chispa de Kor hasta el Templo de la Brasa y las demás encienden los pueblos. Activa **Sonido** para escuchar los latidos y el fuego.

Arrastra el mapa para retomar el control de la cámara o elige otra era para interrumpir la escena. Si has activado la reducción de movimiento en tu dispositivo, el mapa omite la animación y muestra el relato en la ficha de **Las Chispas**.

## La Marea del Olvido

Selecciona **Las Chispas** y después **La Sal** con los botones del mapa o las teclas `3` y `4`. Durante quince segundos, un eclipse oscurece la bahía, una ola hunde Orvane y la sal se extiende por el archipiélago. La última chispa llega a Puerto Garfio, donde empieza la ruta de Nimae. Activa **Sonido** para escuchar cómo las campanas se apagan bajo el agua y vuelve el latido de Kor.

Arrastra el mapa para controlar la cámara durante la escena. Vuelve a elegir **La Sal** para saltar al final o pulsa **Seguir a Nimae** para empezar el recorrido. Con la reducción de movimiento activada, la ficha de **La Sal** muestra el relato y el mapa pasa directamente al presente.

## Enciclopedia

En [`wiki/`](https://wdgonz.github.io/vaelmar/wiki/) está la enciclopedia del universo: 74 artículos sobre dioses, regiones, lugares, pueblos, personajes, historia, reliquias, criaturas y conceptos. Tiene buscador, fichas con minimapa o retrato, cronología, enlaces entre artículos y secretos que se revelan con un clic. Cada lugar, región y personaje enlaza con el mapa 3D, y el mapa enlaza de vuelta con su artículo.

Para agregar o editar artículos se modifica `wiki/data.js`. El formato está explicado al comienzo del archivo.

## Estructura

- `index.html`: mapa, interfaz y mezcla de audio (Three.js 0.160 desde CDN, sin compilación).
- `audio/la-memoria-del-mar.mp3`: banda sonora en estéreo (1,5 MB).
- `wiki/index.html`, `wiki/data.js`, `wiki/avatars.js`: la enciclopedia y su contenido.
- `docs/biblia-del-mundo.md`: la biblia del mundo (cosmogonía, panteón, regiones, eras, pueblos, leyendas y personajes).

## Cómo verlo en local

Los módulos de JavaScript no cargan abriendo el archivo directamente; hace falta un servidor local:

```bash
python -m http.server 8000
```

y abrir `http://localhost:8000`.

## Publicación

El sitio se publica con GitHub Pages desde la rama `main`, carpeta raíz.
