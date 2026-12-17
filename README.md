# patitas-motor

Ejemplo de una lista enlazada simple en JavaScript para representar el historial
de atenciones veterinarias de Lola.

## Requisitos

- Node.js
- Git

## Ejecutar

Desde la raíz del repositorio:

```bash
node pruebas/nodos.js
node pruebas/lista.js
```

El programa recorre las tres atenciones en orden cronológico, calcula un costo
total de **$275.000** y muestra qué ocurre cuando se pierde el enlace desde el
primer nodo. La lista enlazada y sus seis casos de inserción se prueban con el
segundo comando. Las implementaciones están en `src/`; los diagramas y el
análisis de complejidad están en `bitacora.md`.
