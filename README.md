# URBAN Showroom

Showroom estatico para el proyecto URBAN.

## Estructura

- `index.html`: entrada principal.
- `styles.css`: estilos generales.
- `src/app.js`: logica de interfaz, seleccion de pisos/unidades y panel admin.
- `data/building-data.js`: datos del edificio, unidades, agente y resumen.
- `assets/`: imagenes y archivos visuales reemplazables.

## Reemplazar assets

Logo:

`assets/logos/logo-header.png`

Imagenes del edificio:

`assets/building/`

Planos y unidades:

`assets/plans/`

`assets/units/`

Archivos principales de unidades:

- `assets/units/unit-a.png`
- `assets/units/unit-b.png`
- `assets/units/unit-c.png`

Imagenes del edificio usadas por la app:

- `assets/building/building-main-00.png`
- `assets/building/building-floor-01.png` a `assets/building/building-floor-08.png`
- `assets/building/wallpaper-showroom.png`

## Probar local

Ejecutar:

`iniciar-sumar.bat`

O abrir un servidor estatico en la carpeta del proyecto. El servidor incluido usa:

`http://localhost:4178`

## Netlify

La app no requiere build.

Configuracion recomendada:

- Build command: dejar vacio.
- Publish directory: `.`

Tambien se incluye `netlify.toml` con esa configuracion.
