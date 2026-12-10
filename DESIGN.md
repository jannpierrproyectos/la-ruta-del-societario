---
name: La Ruta del Societario
description: Directorio de recursos revisados de investigación en salud del CPA de la SCSF
colors:
  amarillo-escudo: "#FFCD00"
  amarillo-claro: "#FFF6CC"
  rojo-escudo: "#C8102E"
  negro-contorno: "#111111"
  gris-cpa: "#2B2B2B"
  gris-texto: "#3A3A3A"
  gris-secundario: "#4A4A4A"
  papel: "#FAFAF7"
  fondo-app: "#F4F3EF"
  blanco: "#FFFFFF"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "0em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 800
    lineHeight: 0.95
  body:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Public Sans, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  sm: "3px"
  md: "4px"
  lg: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.negro-contorno}"
    textColor: "{colors.blanco}"
    rounded: "{rounded.md}"
    height: "52px"
    padding: "0 24px"
  button-secondary:
    backgroundColor: "{colors.blanco}"
    textColor: "{colors.negro-contorno}"
    rounded: "{rounded.md}"
    height: "52px"
  filter-active:
    backgroundColor: "{colors.amarillo-escudo}"
    textColor: "{colors.negro-contorno}"
    rounded: "{rounded.sm}"
    height: "40px"
  sidebar:
    backgroundColor: "{colors.gris-cpa}"
    textColor: "{colors.blanco}"
    width: "288px"
---

# Design System: La Ruta del Societario

Aprobado en diciembre de 2026 a partir de los bocetos de la ronda 3 (portada E1 y vista de estudio E2, escritorio y celular). Si el código todavía muestra el diseño crema y dorado anterior, este documento manda.

## Overview

**Creative North Star: "El escudo como señalética"**

El sistema toma el lenguaje gráfico del escudo de la SCSF: colores planos, contornos negros gruesos y una sola idea fuerte por pantalla. La ruta se dibuja como una línea amarilla con paradas, horizontal o vertical según el espacio, y es el mismo objeto en la portada y en el menú lateral.

Dos momentos: una portada clara, baja y con impacto (título condensado y mapa de la ruta a la derecha sobre un panel amarillo) y una vista de estudio tipo aplicación con barra lateral gris carbón.

Rechazado explícitamente: encabezados negros a pantalla completa, degradados, brillos, sombras suaves, tarjetas idénticas en cuadrícula, etiquetas en mayúsculas sobre cada título y la paleta crema y dorado anterior.

**Key Characteristics:**
- Colores planos del escudo, sin degradados.
- Contorno negro de 2 px en tarjetas, campos y botones.
- Tipografía condensada para títulos; sans sobria para leer.
- La ruta siempre visible: mapa en la portada, línea vertical en la app, franja deslizable en el celular.

## Colors

Paleta del escudo de la SCSF y del CPA: amarillo como color principal, negro como estructura, rojo solo como acento.

### Primary
- **Amarillo escudo** (#FFCD00): línea de la ruta, estación actual, filtro activo, "Visto", panel del mapa, subrayado de "Societario".

### Secondary
- **Rojo escudo** (#C8102E): solo el desvío de Instrumentos y validación, la etiqueta de videos y el anillo de foco.

### Neutral
- **Negro contorno** (#111111): texto principal, bordes, botón principal.
- **Gris CPA** (#2B2B2B): barra lateral y barra superior del celular.
- **Papel** (#FAFAF7): fondo de la portada. **Fondo app** (#F4F3EF): fondo de la vista de estudio.
- **Gris texto** (#3A3A3A) y **gris secundario** (#4A4A4A): descripciones y datos secundarios.

### Named Rules
**La regla del rojo escaso.** El rojo marca el desvío y los videos; nunca botones ni títulos.
**La regla del amarillo con contorno.** El amarillo sobre fondo claro siempre lleva texto negro y, si es un control, borde negro.

## Typography

**Display:** Barlow Condensed 800, mayúsculas, eco de la palabra "SCSF" del escudo. **Body:** Public Sans 400 a 700.

### Hierarchy
- **Display** (800, 96 px máx., 0.9): título de la portada.
- **Headline** (800, 44 px, 0.95, mayúsculas): nombre de la estación.
- **Número de estación** (800, 96 px, amarillo con contorno negro de 3 px).
- **Title** (Public Sans 700, 16 a 18 px): nombre del recurso.
- **Body** (Public Sans 400, 14 a 16 px, 1.5, máximo 68 caracteres por línea): descripciones.
- **Label** (Public Sans 700, 12 px): etiqueta de tipo.

## Layout

- Portada: contenedor de 1240 px, texto a la izquierda y mapa a la derecha; el panel amarillo llega al borde derecho de la pantalla. Debe caber en la primera pantalla de una laptop.
- Vista de estudio: barra lateral de 288 px y contenido fluido. Recursos en lista, una fila por recurso: tipo, nombre y descripción, enlace y "Marcar visto".
- Celular (390 px): una columna; la barra lateral pasa a barra superior fija con la ruta deslizable; botones a lo ancho.

## Elevation & Depth

Sin sombras. La profundidad sale del contorno negro y de colores planos superpuestos.

## Shapes

Radios pequeños (3, 4 y 6 px). Las paradas de la ruta son círculos con borde negro de 3 px. La línea de la ruta mide de 6 a 8 px, con bordes negros cuando va sobre fondo claro.

## Components

- **Botones:** principal negro con texto blanco; secundario blanco con borde negro de 2 px. Alto de 44 a 54 px.
- **Filtros:** grupo con borde negro; el activo en amarillo. Tipos: Curso, Video, Guía, Herramienta.
- **Fila de recurso:** etiqueta de tipo (Curso negro, Video rojo, Herramienta amarillo, Guía gris claro), nombre, descripción, enlace subrayado en amarillo y botón "Marcar visto" que pasa a amarillo con check.
- **Parada de la ruta:** círculo con número; la actual en amarillo; el desvío en rojo con un "+" dibujado.
- **Búsqueda:** resultados agrupados por estación, coincidencia resaltada en amarillo. Estado vacío con búsquedas frecuentes.
- **Foco:** contorno rojo de 3 px con separación de 2 a 3 px. Selección de texto en amarillo.

## Do's and Don'ts

### Do:
- **Do** usar iconos dibujados en SVG con trazo uniforme.
- **Do** marcar el primer recurso de cada estación como "Empieza aquí".
- **Do** indicar "En inglés" o "De pago" en la descripción cuando aplique.

### Don't:
- **Don't** usar degradados, sombras suaves, efecto vidrio ni bordes de color solo a un lado.
- **Don't** usar emojis o caracteres de texto (→, ✓, +) como iconos.
- **Don't** poner etiquetas en mayúsculas sobre los títulos ni numerar secciones que no sean estaciones.
- **Don't** escribir frases promocionales como "gratis", "sin cuenta" o "tu progreso se guarda".
