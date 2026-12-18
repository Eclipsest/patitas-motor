# Patitas Motor v1.0

Patitas es un motor clínico educativo en JavaScript. Integra historiales de
mascotas, recepción FIFO con prioridad para urgencias, correcciones con deshacer
y rehacer, y un catálogo veterinario recursivo con rutas y paquetes.

## Requisitos y ejecución

Requiere Node.js 18 o posterior y Git. Para clonar y ejecutar desde cero:

```bash
git clone https://github.com/Eclipsest/patitas-motor.git
cd patitas-motor
node demo.js
node pruebas/todo.js
```

`demo.js` muestra el catálogo, simula la mañana clínica, corrige una atención
mal registrada, presenta los historiales finales y consulta una ruta y un
paquete. Las pruebas imprimen `OK` o `FALLA`; si una falla, el proceso termina
con código distinto de cero.

## Estructura del proyecto

- `src/estructuras/`: `Nodo`, `ListaEnlazada`, `Cola` y `Pila`.
- `src/dominio/`: `RegistroClinico`, `Recepcion`, `Editor` y el catálogo.
- `src/reporte.js`: reporte de historiales clínicos.
- `src/simulacion.js`: simulación de llegadas, prioridad y esperas.
- `pruebas/`: pruebas específicas de los miniretos y prueba final `todo.js`.
- `bitacora.md`: diagramas, cálculos, trazas, complejidades y decisiones de diseño.

## Estructuras y complejidad

Sea `n` el número de nodos, `m` el número de turnos, `C` el número de
categorías, `S` el número de servicios, `h` la profundidad del catálogo y `k`
el número de servicios que coincide con un rango. Espacio indica memoria
adicional; el espacio devuelto por resultados se señala cuando corresponde.

| Estructura o módulo | Operaciones principales | Tiempo | Espacio |
| --- | --- | --- | --- |
| `Nodo` | Crear nodo y enlazar `siguiente` | O(1) | O(1) |
| `ListaEnlazada` | Agregar al inicio/final, consultar tamaño almacenado | O(1) | O(1) por operación |
| `ListaEnlazada` | Buscar, insertar después, eliminar por condición, recorrer, sumar costos | O(n) | O(1) iterativo |
| `ListaEnlazada` recursiva | Contar, buscar, sumar costos, imprimir al revés | O(n) | O(n) pila de llamadas |
| `ListaEnlazada.aArreglo()` | Convertir los datos a arreglo | O(n) | O(n) |
| `Cola` | Encolar, desencolar, ver frente, vacío y tamaño | O(1) | O(1) por operación |
| `Pila` | Apilar, desapilar, ver tope, vacío y tamaño | O(1) | O(1) por operación |
| `RegistroClinico` (`Map`) | Buscar/crear historial y registrar al final | O(1) promedio | O(1) promedio por registro |
| `Recepcion` | Registrar llegada y llamar al siguiente según prioridad | O(1) | O(1) por turno, más la cola almacenada |
| `Editor` | Agregar acción | O(1) promedio | O(1) más el registro de la acción |
| `Editor` | Eliminar, deshacer y rehacer | O(n) peor caso | O(1) adicional más las pilas de acciones |
| Catálogo recursivo | Contar, listar, profundidad, buscar servicio, precio de paquete | O(C + S) | O(h) pila |
| Catálogo recursivo | Construir ruta de servicio | O(C + S) | O(h), incluida la ruta devuelta |
| Catálogo recursivo | Filtrar servicios en rango | O(C + S) | O(h + k), incluida la lista devuelta |
| Simulación | Ordenar llegadas y procesar eventos | O(m log m) | O(m) |

Las operaciones recursivas de lista usan O(n) de pila y pueden exceder el límite
de llamadas de Node.js con listas grandes. El motor conserva las variantes
iterativas para operaciones habituales que no necesitan recurrencia.
