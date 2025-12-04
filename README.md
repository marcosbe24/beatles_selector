
## Configuración inicial

1.  Clona o descarga los archivos HTML y CSS necesarios para este proyecto desde el repositorio en GitHub.

## Funcionamiento del código JavaScript

El código JavaScript proporcionado se encarga de actualizar la información mostrada en la página web cuando se hace clic en un enlace de los integrantes de los beatles(un mini resumen de cada integrante).

### Importación de datos de las integrantes

Las variables `jonh lennon`, `paul mccartney`, `george harrison` y `ringo starr` se importan desde el archivo `thebeatles.js`, que contiene la información de cada integrante de los beatles. Asegúrate de que este archivo esté disponible en el repositorio junto con el código JavaScript.

### Obtención de elementos del DOM

El código utiliza el método `document.getElementById` para obtener los elementos del DOM necesarios para actualizar la información de la página. Estos elementos se asignan a las siguientes variables:

-   `enlaces`: una colección de todos los elementos de ancla (`<a>`) en la página.
-   `tituloElemento`: el elemento de título (`<h1>`) donde se mostrará el título de la ciudad seleccionada.
-   `subTituloElemento`: el elemento de subtítulo (`<h2>`) donde se mostrará el subtítulo de la ciudad seleccionada.
-   `parrafoElemento`: el elemento de párrafo (`<p>`) donde se mostrará la descripción de la ciudad seleccionada.
-   `precioElemento`: el elemento donde se mostrará el precio de la ciudad seleccionada.

### Agregar evento CLICK a los enlaces

Se agrega un evento `click` a cada enlace mediante un bucle `forEach`. Cuando se hace clic en un enlace, se ejecuta la función de devolución de llamada proporcionada. El código dentro de esta función realiza las siguientes acciones:

-   Remueve la clase `active` de todos los enlaces utilizando otro bucle `forEach`.
-   Agrega la clase `active` al enlace actual (`this`).
-   Obtiene el contenido correspondiente a la ciudad seleccionada utilizando la función `obtenerContenido` y el texto del enlace actual.
-   Actualiza los elementos del DOM con la información de la ciudad seleccionada.

### Función para obtener contenido de la thebeatles

La función `obtenerContenido` toma el texto del enlace como parámetro y devuelve el contenido correspondiente de thebeatles desde el archivo `thebeatles.js`. Utiliza un objeto `contenido` para mapear el texto del enlace con el contenido de la ciudad.

## Personalización del contenido

Puedes personalizar el contenido de las ciudades modificando el archivo `thebeatles.js`. Cada integrante es representada por un objeto con propiedades como `titulo`, `subtitulo`, `parrafo` y `precio`.

## Conclusiones

Con este tutorial, has aprendido a crear una aplicación de venta de informacion utilizando JavaScript. Ahora puedes personalizar el contenido y expandir la funcionalidad de la aplicación según tus necesidades. ¡Diviértete programando!
