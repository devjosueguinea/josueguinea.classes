# Portal Académico

Biblioteca educativa estática construida con HTML, CSS y JavaScript. No utiliza API, base de datos, cuentas ni proceso
de compilación. Cada clase es una página HTML fija y `js/classes-data.js` es la fuente única del catálogo y de la
navegación anterior/siguiente.

## Estructura

- `index.html`: página de inicio.
- `materias.html`: biblioteca generada en el navegador desde el manifiesto.
- `clases/`: páginas de materias y clases existentes.
- `clases/plantilla-clase.html`: ejemplo no publicado para crear clases nuevas.
- `js/classes-data.js`: metadatos, orden y estado de publicación.
- `js/class-library.js`: búsqueda, filtro, navegación y mejoras de lectura.
- `css/styles.css`: identidad visual original.
- `css/library.css`: componentes y accesibilidad de la biblioteca.

## Ejecutar localmente

No hay dependencias que instalar. Se recomienda servir los archivos por HTTP para reproducir el comportamiento de un
servidor estático:

```powershell
python -m http.server 8000
```

Después abre `http://localhost:8000/`. También puede usarse cualquier servidor estático equivalente.

## Crear y publicar una clase

1. Copia `clases/plantilla-clase.html` dentro de la carpeta de la materia. Ejemplo:
   `clases/redcom/clase18redes.html`.
2. Ajusta las rutas relativas de CSS y JavaScript si cambias la profundidad de la carpeta. Dentro de
   `clases/redcom/`, las rutas deben comenzar con `../../`.
3. Sustituye el contenido de objetivos, explicación, ejemplos, ejercicios y recursos. Conserva la estructura semántica
   con `main`, `article`, `section` y encabezados en orden.
4. Agrega una sola entrada a `window.CLASS_LIBRARY` en `js/classes-data.js`:

```js
{
    title: 'Título de la clase',
    description: 'Resumen breve y útil para el catálogo.',
    topic: 'Redes de Comunicaciones',
    order: 18,
    duration: 'auto',
    published: false,
    slug: 'titulo-de-la-clase',
    url: 'clases/redcom/clase18redes.html'
}
```

5. Revisa la clase con `published: false`. En ese estado no aparece en el catálogo ni en la navegación pública.
6. Cuando esté lista, cambia únicamente `published` a `true`.

`duration: 'auto'` calcula una estimación de lectura usando el texto real. También puede indicarse un valor explícito,
por ejemplo `duration: '45 min'`, cuando la clase incluya una actividad con tiempo definido.

## Verificación manual recomendada

- Buscar la clase por título y filtrar por tema en `materias.html`.
- Abrirla desde el catálogo y probar “Anterior”, “Siguiente” y “Biblioteca”.
- Comprobar tema claro/oscuro y navegación con teclado.
- Revisar a 375 px de ancho y en escritorio.
- Confirmar que todos los enlaces y recursos locales existan antes de publicar.
