# Publicar en Instagram (@attempo.app)

Publicación directa con la API oficial de Meta, sin Metricool. La hace la GitHub Action
`.github/workflows/instagram.yml` con el script `scripts/instagram/ig.mjs`.

## Configuración (una vez)

En GitHub: **Settings → Secrets and variables → Actions → New repository secret**,
nombre `IG_TOKEN`, valor = token del usuario del sistema de la app «Attempo» en Meta.
El token nunca va en el repo.

## Cada pieza

Una carpeta en `instagram/piezas/<nombre>/` con:

- `pieza.json`: `tipo` (`reel`, `imagen`, `carrusel` o `historia`), `archivos` (en orden),
  y opcionales `portada` (jpg del reel), `compartir_en_feed`, `colaboradores` (usuarios de IG).
- `caption.txt`: el texto tal cual se publica (máx. 2.200 caracteres y 30 hashtags).
- Los archivos: imágenes jpg/png (4:5 = 1080×1350; historias y reels 1080×1920) y videos mp4.

Los videos se suben directo a Meta. Las imágenes se leen desde su URL pública en este repo
(es público), así que todo lo que esté aquí se puede ver antes de publicarse.

## Correrla

GitHub → **Actions → Instagram (@attempo.app) → Run workflow**:

1. `accion = probar`, `pieza = <nombre>`: revisa la cuenta, el límite diario (100 por API)
   y valida la pieza. **No publica.**
2. `accion = publicar`, `pieza = <nombre>`, `confirmar = <nombre>`: publica.

La API no permite programar a una hora: se corre a la hora en que se quiere publicar.
La etiqueta «Contenido de IA» y fijar en el perfil se hacen desde la app.
