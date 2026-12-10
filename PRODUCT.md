# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Estudiantes de medicina y ciencias de la salud de la Sociedad Científica de San Fernando (SCSF) que empiezan a investigar. Llegan con una tarea concreta (escribir un reporte de caso, armar un protocolo, hacer una revisión sistemática) y necesitan saber por dónde empezar y qué recurso abrir. Muchos entran desde el celular.

## Product Purpose

La Ruta del Societario es un directorio de recursos revisados por el Comité Permanente Académico (CPA) de la SCSF. Ordena 32 recursos gratuitos o de libre consulta (cursos, videos, guías y herramientas) en una ruta de cinco estaciones y un desvío. El éxito es que un estudiante encuentre el recurso adecuado para su etapa en menos de un minuto.

## Positioning

No es un buscador general: es una selección hecha por la propia sociedad, en un orden pensado para aprender. Incluye material propio de la SCSF y del CPA (cursos grabados, plantilla de protocolo) junto a recursos externos.

## Operating Context

- Estaciones: 01 Principios básicos, 02 Reportes y series de caso, 03 Estudios bibliométricos, 04 Estudios observacionales, 05 Revisiones sistemáticas. Desvío: Instrumentos y validación.
- Los recursos viven fuera del sitio (YouTube, páginas de CARE, STROBE, PRISMA, JBI, Cochrane, NIH) salvo los PDF en `public/documentos/`.
- Los datos están en `src/data/resources.js` y `src/data/documents.js`.

## Capabilities and Constraints

- Sitio estático (Vite + React + Tailwind). Sin servidor, sin cuentas y sin base de datos.
- Búsqueda en toda la ruta, filtros por tipo (Curso, Video, Guía, Herramienta) y marca de "visto" guardada en el navegador. El avance se puede llevar a otro dispositivo con un enlace que lo contiene.
- Desde 2027 la página queda como archivo: cualquier función debe funcionar sin mantenimiento.
- Pendiente: texto de la sección "Sobre el CPA".

## Brand Commitments

- Identidad de los escudos de la SCSF (amarillo, rojo, negro y blanco) y del CPA (gris carbón). Los logos están en `public/assets/`.
- Voz: español neutro, directo y sobrio. Sin frases de relleno ni promesas ("gratis", "sin cuenta", "tu progreso se guarda") que suenen a texto generado.
- El pie de página indica la fecha de última actualización y no lleva datos de contacto, porque cambian cada año.

## Evidence on Hand

- 32 recursos con nombre, tipo, descripción, idioma y orden revisados en diciembre de 2026.
- No hay testimonios, métricas de uso ni cifras de alcance: no inventarlas.

## Product Principles

1. Primero, por dónde empezar: cada estación marca su primer recurso.
2. Nombres que se entienden solos, sin depender de la estación.
3. Avisar cuando un recurso está en inglés o es de pago.
4. Nada que requiera mantenimiento después de 2026.

## Accessibility & Inclusion

Contraste AA, objetivos táctiles de al menos 44 px, navegación completa con teclado y foco visible.
