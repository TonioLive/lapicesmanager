# Lápices Manager · Prototipo web

Primera versión visual y funcional de una plataforma propia para Lápices Escuelas Infantiles.

Este prototipo está pensado para subirlo a GitHub y ver la idea completa de la plataforma antes de empezar el desarrollo real con base de datos, login seguro y permisos.

## Qué incluye

- Web para familias.
- Web para personal.
- Panel de dirección / administración.
- Panel de profesorado.
- Agenda diaria del alumno.
- Fichaje diario de entrada.
- Control de comedor.
- Control de matinera y tarde.
- Objetivos educativos del alumno.
- Comunicados por aula o escuela.
- Documentos para familias.
- Mensajes privados familia-profesor.
- Panel de cocina.
- Calendario de menús.
- Extras y cobros.
- Matrículas y reservas.
- CRM de captación.
- Informes.
- Configuración.

## Cómo abrirlo

Solo tienes que abrir el archivo:

```txt
index.html
```

También puedes subir la carpeta completa a GitHub Pages.

## Importante

Esta versión es un prototipo estático. No guarda datos reales en una base de datos. Usa datos ficticios escritos dentro de `app.js`.

No subas nunca datos reales de alumnos o familias a GitHub.

## Estructura

```txt
lapices-manager-prototype/
├── index.html
├── styles.css
├── app.js
├── database-schema.sql
└── README.md
```

## Siguiente fase recomendada

Cuando el diseño general esté aprobado, la siguiente fase sería convertirlo en una aplicación real con:

- Next.js
- Supabase
- Login seguro
- Roles y permisos
- Base de datos real
- Almacenamiento de documentos
- Generación de PDFs
- Copias de seguridad

## Roles previstos

- Dirección / administración general
- Coordinadora de escuela
- Profesor/a
- Cocina
- Familias

## Prioridad de desarrollo real

1. Login y permisos.
2. Escuelas, aulas, alumnos y familias.
3. Pasar lista diaria.
4. Agenda del alumno para familias.
5. Comedor y panel de cocina.
6. Matinera, tarde y extras.
7. Comunicados, documentos y mensajes.
8. Objetivos educativos.
9. Matrículas y CRM.
10. PDFs e informes.
