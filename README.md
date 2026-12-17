# PeliculaApp

Aplicación web desarrollada con Angular para consultar películas en cartelera, explorar sus detalles y realizar búsquedas. Los datos provienen de **The Movie Database (TMDB)** y la interfaz incluye carruseles, puntuaciones, pósteres y reparto de cada título.

## Tabla de contenido

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Arquitectura del proyecto](#arquitectura-del-proyecto)
- [Rutas de navegación](#rutas-de-navegación)
- [Configuración y ejecución](#configuración-y-ejecución)
- [Scripts disponibles](#scripts-disponibles)
- [Integración con TMDB](#integración-con-tmdb)
- [Estructura de directorios](#estructura-de-directorios)
- [Compilación](#compilación)
- [Pruebas](#pruebas)
- [Consideraciones técnicas](#consideraciones-técnicas)

## Características

- Consulta de películas actualmente en cartelera mediante `now_playing`.
- Paginación automática de la cartelera mediante carga incremental al llegar al final de la página.
- Carrusel destacado basado en Swiper.
- Cuadrícula responsive de pósteres con título y calificación.
- Búsqueda de películas desde la barra de navegación.
- Página de detalle con póster, descripción, valoración y reparto.
- Carrusel del reparto con imágenes de los actores.
- Navegación de regreso a la página anterior.
- Sustitución automática por una imagen predeterminada cuando no existe póster o fotografía.
- Protección contra solicitudes duplicadas mientras se carga la siguiente página de la cartelera.

## Tecnologías

- **Angular 14.2**
- **TypeScript 4.7**
- **RxJS 7.5**
- **Angular Router**
- **Angular HttpClient**
- **Bootstrap 5.2**
- **Swiper 8.4**
- **ng-starrating**
- **Karma y Jasmine** para pruebas unitarias

## Arquitectura del proyecto

La aplicación utiliza módulos independientes para separar páginas y componentes reutilizables:

- `AppModule` configura el arranque de Angular, las rutas, las peticiones HTTP y los módulos principales.
- `PagesModule` contiene las vistas de inicio, búsqueda y detalle.
- `ComponentsModule` contiene la navegación y los componentes visuales compartidos.
- `PipesModule` registra los pipes utilizados para transformar rutas de imágenes.
- `PeliculasService` centraliza todas las consultas a TMDB.
- Los archivos de `interfaces` describen las respuestas de la API y permiten tipar las películas y el reparto.

### Flujo principal

1. `AppComponent` renderiza la barra de navegación y el `router-outlet`.
2. `PeliculasService` obtiene los datos desde TMDB.
3. Las páginas reciben los datos y los distribuyen a componentes reutilizables mediante `@Input`.
4. El usuario puede navegar a detalle o ejecutar una búsqueda desde `NavbarComponent`.
5. `PosterPipe` convierte rutas relativas de TMDB en URL completas o devuelve `no-image.jpg` cuando no existe una imagen.

## Rutas de navegación

| Ruta | Componente | Función |
|---|---|---|
| `/home` | `HomeComponent` | Muestra el carrusel y la cuadrícula de películas en cartelera |
| `/pelicula/:id` | `PeliculaComponent` | Presenta el detalle y el reparto de una película |
| `/buscar/:texto` | `BuscarComponent` | Muestra los resultados obtenidos mediante el término de búsqueda |
| Cualquier ruta no definida | Redirección | Redirige automáticamente a `/home` |

## Configuración y ejecución

### Requisitos previos

- Node.js compatible con Angular 14.
- npm.
- Angular CLI 14.2.3 o una versión compatible:

```bash
npm install -g @angular/cli@14.2.3
```

### Instalación

Desde la raíz del proyecto:

```bash
npm install
```

### Servidor de desarrollo

```bash
npm start
```

También puede ejecutarse directamente con:

```bash
ng serve
```

Abra `http://localhost:4200/` en el navegador. La aplicación se recarga automáticamente al detectar cambios en los archivos fuente.

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el build de producción |
| `npm run watch` | Compila continuamente con la configuración de desarrollo |
| `npm test` | Ejecuta las pruebas unitarias con Karma |

## Integración con TMDB

El servicio `src/app/services/peliculas.service.ts` se comunica con `https://api.themoviedb.org/3` y expone las siguientes operaciones:

| Método | Endpoint utilizado |
|---|---|
| `getCartelera()` | `/movie/now_playing` |
| `buscarPeliculas(texto)` | `/search/movie` |
| `getPeliculaDetalle(id)` | `/movie/:id` |
| `getCast(id)` | `/movie/:id/credits` |

Las imágenes se cargan desde:

```text
https://image.tmdb.org/t/p/w500
```

> **Seguridad:** Actualmente la API key de TMDB está definida directamente en `PeliculasService`. Para un entorno profesional se recomienda eliminarla del repositorio y cargarla mediante variables de entorno o un backend que gestione la credencial de forma privada.

## Estructura de directorios

```text
peliculasApp/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/
│   │   │   ├── slideshow/
│   │   │   ├── peliculas-poster-grid/
│   │   │   ├── cast-slideshow/
│   │   │   └── components.module.ts
│   │   ├── pages/
│   │   │   ├── home/
│   │   │   ├── buscar/
│   │   │   ├── pelicula/
│   │   │   └── pages.module.ts
│   │   ├── services/
│   │   │   └── peliculas.service.ts
│   │   ├── interfaces/
│   │   │   ├── cartelera-response.ts
│   │   │   ├── movie-response.ts
│   │   │   └── credits-responde.ts
│   │   ├── pipes/
│   │   │   ├── poster.pipe.ts
│   │   │   └── pipes.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.*
│   │   └── app.module.ts
│   ├── assets/
│   │   └── no-image.jpg
│   ├── environments/
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── karma.conf.js
├── package.json
└── README.md
```

## Compilación

Para crear una versión optimizada:

```bash
npm run build
```

Los artefactos se generan en `dist/pelicula-app/`.

## Pruebas

Ejecute el conjunto de pruebas unitarias configurado con Jasmine y Karma:

```bash
npm test
```

El navegador y Karma se abrirán según la configuración disponible en `karma.conf.js`.

## Consideraciones técnicas

- La carga infinita se controla mediante el evento `scroll` de la ventana y el indicador `cargando` del servicio.
- `combineLatest` permite solicitar simultáneamente el detalle de la película y su reparto.
- Si no se obtiene el detalle de una película, el usuario es redirigido a `/home`.
- Los resultados de búsqueda dependen del término enviado en la URL.
- Los datos de Bootstrap, Swiper y ng-starrating están integrados a nivel de componentes y estilos globales.
