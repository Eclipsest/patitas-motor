# Historial de atenciones de Lola

Lola es una gata de 4 años. Cada nodo guarda una atención en `dato` y una
referencia al siguiente nodo en `siguiente`.

```text
cabeza
	|
	v
[02/02 | Vacunación | Dra. Ríos | $85.000] ->
[15/03 | Control de peso | Dr. Gómez | $40.000] ->
[20/05 | Limpieza dental | Dra. Ríos | $150.000] -> null
```

El recorrido desde `cabeza` visita las tres atenciones en orden cronológico.
El costo total del historial es **$275.000**.

## Enlace perdido

Al asignar `nodo1.siguiente = null`, el diagrama queda así:

```text
cabeza
	|
	v
[02/02 | Vacunación] -> null

[15/03 | Control de peso] -> [20/05 | Limpieza dental] -> null
```

El recorrido que empieza en `cabeza` ahora imprime solo la vacunación: el ciclo
avanza siguiendo `siguiente`, y ya no hay un enlace desde el primer nodo hacia
los otros dos. Los nodos posteriores dejan de ser alcanzables desde `cabeza`
(aunque una variable que aún los referencie podría conservarlos).

## Cambios de referencias al insertar

En los dibujos, cada letra representa un nodo y `siguiente` apunta al nodo de
la derecha. `null` indica que no hay otro nodo.

### Agregar al final

Lista vacía, `tamanio: 0 -> 1`:

```text
Antes: cabeza -> null     cola -> null
Después: cabeza, cola -> [A] -> null
```

Un nodo, `tamanio: 1 -> 2`:

```text
Antes: cabeza -> [A] -> null <- cola
Después: cabeza -> [A] -> [B] -> null <- cola
						 A.siguiente = B
```

Varios nodos, `tamanio: n -> n + 1`:

```text
Antes: cabeza -> [A] -> [B] -> [C] -> null <- cola
Después: cabeza -> [A] -> [B] -> [C] -> [D] -> null <- cola
									  C.siguiente = D
									  cola = D
```

### Agregar al inicio

Lista vacía, `tamanio: 0 -> 1`:

```text
Antes: cabeza -> null     cola -> null
Después: cabeza, cola -> [A] -> null
```

Un nodo, `tamanio: 1 -> 2`:

```text
Antes: cabeza -> [A] -> null <- cola
Después: cabeza -> [B] -> [A] -> null <- cola
				  B.siguiente = A
```

Varios nodos, `tamanio: n -> n + 1`:

```text
Antes: cabeza -> [A] -> [B] -> [C] -> null <- cola
Después: cabeza -> [X] -> [A] -> [B] -> [C] -> null <- cola
				  X.siguiente = A
				  cabeza = X
```

## Complejidad de las operaciones

Sea `n` la cantidad de nodos de la lista.

| Operación | Tiempo | Espacio adicional | Motivo |
| --- | --- | --- | --- |
| `constructor()` | O(1) | O(1) | Inicializa cabeza, cola y tamaño. |
| `agregarAlFinal(dato)` | O(1) | O(1) | Enlaza desde la cola actual y actualiza la cola; no recorre nodos. |
| `agregarAlInicio(dato)` | O(1) | O(1) | Enlaza el nodo nuevo con la cabeza actual y actualiza la cabeza. |
| `recorrer(callback)` | O(n) | O(1) | Visita cada nodo una vez y ejecuta el callback. |
| `aArreglo()` | O(n) | O(n) | Recorre la lista y almacena sus datos en el arreglo de salida. |
| `estaVacia()` | O(1) | O(1) | Consulta el tamaño, sin recorrer la lista. |
| `obtenerTamanio()` | O(1) | O(1) | Devuelve el contador mantenido por la lista. |
| `buscar(condicion)` | O(n) | O(1) | Recorre hasta la primera coincidencia o el final. |
| `insertarDespuesDe(condicion, dato)` | O(n) | O(1) | Busca el nodo; una vez encontrado, enlaza el nuevo nodo en O(1). |
| `eliminar(condicion)` | O(n) | O(1) | Busca el nodo y su anterior; eliminar la cola requiere hallar el penúltimo nodo porque no hay enlaces hacia atrás. |

## Cambios de referencias al eliminar

En cada caso se localiza el nodo que cumple la condición usando `actual`; para
quitar un nodo que no es la cabeza también se conserva su nodo previo en
`anterior`.

### Eliminar la cabeza

```text
Antes:   cabeza -> [A] -> [B] -> [C] -> null <- cola
Después: cabeza --------> [B] -> [C] -> null <- cola
		 cabeza = A.siguiente
```

La cola no cambia. Si `[A]` era el único nodo, después de quitarlo tanto
`cabeza` como `cola` quedan en `null`.

### Eliminar un nodo intermedio

```text
Antes:   cabeza -> [A] -> [B] -> [C] -> null <- cola
						  ^      ^
					  anterior actual
Después: cabeza -> [A] --------> [C] -> null <- cola
		 anterior.siguiente = actual.siguiente
```

Se enlaza el nodo anterior directamente con el siguiente del eliminado; cabeza
y cola no cambian.

### Eliminar la cola

```text
Antes:   cabeza -> [A] -> [B] -> [C] -> null <- cola
				   ...   ^      ^
					  anterior actual
Después: cabeza -> [A] -> [B] -> null <- cola
		 anterior.siguiente = null
		 cola = anterior
```

La lista solo enlaza hacia adelante. Aunque se conozca la cola, no se puede
retroceder desde ella a `[B]`; hay que recorrer desde `cabeza` para encontrar
el nodo anterior. Por eso eliminar la cola requiere O(n) tiempo.

## Comparación: lista enlazada y arreglo

Sea `n` la cantidad de atenciones. Para el arreglo se asume un arreglo dinámico
como el de JavaScript; buscar es lineal si no está ordenado.

| Operación | Lista enlazada | Arreglo | Explicación |
| --- | --- | --- | --- |
| Agregar al final | O(1) | O(1) amortizado | La lista enlaza desde `cola`; el arreglo puede necesitar redimensionarse (O(n) en ese caso). |
| Agregar al inicio | O(1) | O(n) | La lista actualiza `cabeza`; el arreglo desplaza los elementos existentes. |
| Acceder a la atención número k | O(n) | O(1) | La lista avanza nodo por nodo; el arreglo accede por índice. |
| Buscar una atención | O(n) | O(n) | Sin un índice adicional, ambas estructuras pueden revisar todos los datos. |
| Eliminar la primera (ya localizada) | O(1) | O(n) | La lista mueve `cabeza`; el arreglo debe desplazar los elementos restantes. |

Si eliminar significa encontrar primero un dato con una condición, tanto la
búsqueda como la eliminación mediante `eliminar(condicion)` toman O(n) en la
lista enlazada. El costo O(1) de la tabla aplica cuando ya se conoce que se
eliminará la cabeza.

## Cola de recepción FIFO

Cada nodo reutiliza `Nodo`; `frente` indica quién será atendido y `final` el
último turno registrado.

Después de encolar a Lola, Toby y Mía:

```text
frente                                      final
	|                                           |
	v                                           v
[Lola] -> [Toby] -> [Mía] -> null
```

Después de desencolar una vez, Lola ya fue atendida y el frente avanza a Toby:

```text
					frente                     final
						|                          |
						v                          v
[Toby] -> [Mía] -> null
```

El orden FIFO conserva a Toby delante de Mía. Si se desencola el último nodo,
ambas referencias (`frente` y `final`) vuelven a `null`.

## Complejidad: Cola y arreglo

| Operación | Cola enlazada | Arreglo (`push`/`shift`) | Motivo |
| --- | --- | --- | --- |
| Encolar | O(1) | O(1) amortizado con `push` | La cola enlaza desde `final`; el arreglo puede redimensionarse ocasionalmente. |
| Desencolar | O(1) | O(n) con `shift` | La cola avanza `frente`; `shift` mueve los elementos que quedan. |
| Ver el frente | O(1) | O(1) con índice `0` | Ambas estructuras consultan directamente la primera posición. |
| Comprobar si está vacía | O(1) | O(1) con `length` | Se consulta una referencia o propiedad de tamaño. |
| Consultar tamaño | O(1) | O(1) con `length` | La cola mantiene un contador y el arreglo expone `length`. |

### Medición local para 100.000 turnos

El script `node pruebas/cola.js` mide por separado encolar y desencolar los
mismos 100.000 objetos. En esta ejecución se obtuvo:

| Implementación | Encolar 100.000 | Desencolar 100.000 |
| --- | ---: | ---: |
| Cola enlazada con nodos | 14.428 ms | 2.664 ms |
| Arreglo con `push`/`shift` | 7.633 ms | 529.543 ms |

Los tiempos dependen del equipo y del motor de JavaScript. `push` fue más
rápido en esta prueba, en parte porque no crea un nodo envolvente para cada
objeto. En cambio, cada `shift` debe desplazar los elementos restantes; por eso
100.000 desencolados con arreglo tienen costo total O(n²), mientras que mover
la referencia `frente` hace que todos los desencolados enlazados sumen O(n).

## Simulación manual de recepción con prioridad

Se atiende durante 20 minutos por turno. En cada hora de liberación se
consideran únicamente las mascotas que ya llegaron; de las que esperan, se
elige primero la urgencia más antigua. Si no hay urgencias esperando, se llama
a la consulta general más antigua.

| Orden atendido | Mascota | Tipo | Llegada | Inicio de atención | Espera |
| ---: | --- | --- | --- | --- | ---: |
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Traza de los momentos en que el consultorio queda libre:

```text
08:00 Toby  -> 08:20 Luna  -> 08:40 Kira -> 09:00 Rocky
		   -> 09:20 Max   -> 09:40 Simón -> 10:00 Nala -> 10:20 libre
```

A las 08:20 Simón acaba de llegar, pero Luna ya esperaba como urgencia y tiene
prioridad. A las 09:00 Rocky llega justo cuando termina Kira; como no se ha
llamado aún a una consulta general, Rocky entra antes que Max. Nadie es llamado
antes de su hora de llegada.

Promedios manuales:

- Urgencias: `(10 + 15 + 0) / 3 = 8,33 minutos`.
- Generales: `(0 + 75 + 80 + 80) / 4 = 58,75 minutos`.

La ejecución de `node src/simulacion.js` coincidió con el orden, la hora de
inicio y la espera calculados manualmente; también produjo ambos promedios. No
se detectó discrepancia que requiriera corrección.

## Deshacer y rehacer con pilas

`Pila` reutilizará `Nodo` y mantendrá una referencia al tope. Apilar y
desapilar solo conectan o avanzan esa referencia, por lo que todas sus
operaciones son O(1); una pila con arreglo tendría operaciones amortizadas y
podría redimensionarse.

En la tabla, cada pila se escribe de fondo a tope. `+A` significa agregar A y
`-A` significa eliminar A. El historial se escribe de primero a último.

| Paso | Acción | Historial después del paso | Pila deshacer | Pila rehacer |
| ---: | --- | --- | --- | --- |
| 1 | Agregar A | A | [+A] | [] |
| 2 | Agregar B | A, B | [+A, +B] | [] |
| 3 | Eliminar A | B | [+A, +B, -A] | [] |
| 4 | Deshacer | A, B | [+A, +B] | [-A] |
| 5 | Deshacer | A | [+A] | [-A, +B] |
| 6 | Rehacer | A, B | [+A, +B] | [-A] |
| 7 | Agregar C | A, B, C | [+A, +B, +C] | [] |
| 8 | Rehacer | A, B, C | [+A, +B, +C] | [] |

En el paso 7, agregar una acción nueva vacía la pila de rehacer. Por eso el
rehacer del paso 8 no cambia el historial. Deshacer o rehacer con su pila vacía
se considera una operación sin efecto.

### Complejidad

| Operación | Tiempo | Motivo |
| --- | --- | --- |
| `Pila.apilar(dato)` | O(1) | Crea un nodo y lo conecta antes del tope. |
| `Pila.desapilar()` | O(1) | Avanza el tope al siguiente nodo. |
| `Pila.verTope()` | O(1) | Consulta el nodo señalado por el tope. |
| `Pila.estaVacia()` | O(1) | Comprueba si el tope es `null`. |
| `Pila.tamanio()` | O(1) | Devuelve el contador mantenido por la pila. |
| `Editor.agregar()` | O(1) promedio | Registra al final y apila la acción; reemplaza la pila de rehacer en O(1). |
| `Editor.eliminar()` | O(n) | Busca la atención por condición en el historial y conserva su posición. |
| `Editor.deshacer()` / `Editor.rehacer()` | O(n) | Mover una acción entre pilas es O(1); restaurar o retirar un dato requiere buscar/enlazar dentro de la lista enlazada. |

## Integración Patitas Motor v0.2

| Estructura | Principio | Uso en Patitas | Complejidad principal |
| --- | --- | --- | --- |
| `Nodo` | Secuencial | Enlaza un dato con el siguiente nodo; base de las estructuras enlazadas. | Crear y enlazar: O(1). |
| `ListaEnlazada` | Secuencial | Guarda las atenciones de cada mascota en orden. | Agregar al inicio/final: O(1); buscar/eliminar por condición: O(n); recorrer: O(n). |
| `RegistroClinico` (`Map`) | Índice por clave; historial secuencial | Encuentra la lista de una mascota y agrega atenciones. | Buscar/crear clave: O(1) promedio; agregar a lista: O(1). |
| `Cola` | FIFO | Mantiene los turnos de llegada para cada categoría. | Encolar/desencolar/ver frente: O(1). |
| `Recepcion` | Prioridad entre colas FIFO | Desencola urgencias primero; si no hay, atiende generales. | Registrar llegada/llamar siguiente: O(1). |
| `Pila` | LIFO | Almacena las acciones para deshacer y rehacer. | Apilar/desapilar/ver tope: O(1). |
| `Editor` | Acciones reversibles con dos pilas LIFO | Registra, elimina, revierte y reaplica atenciones en el registro clínico. | Agregar: O(1) promedio; eliminar/deshacer/rehacer: O(n) por búsqueda o reinserción en la lista. |

### Error de registro corregido en la simulación

- **Síntoma:** la atención de Kira se agrega por error al historial de Toby.
- **Detección:** el nombre guardado dentro de la atención no coincide con la clave del historial y se confirma que el objeto está en Toby.
- **Corrección:** `Editor.deshacer()` retira la alta equivocada; luego se registra la misma atención en Kira. La pila de rehacer se vacía al realizar esta acción nueva.
- **Verificación:** el objeto no permanece en Toby, aparece una sola vez en Kira y las siete atenciones terminan en sus historiales correctos.

## Recursión sobre el catálogo

Antes de implementar las funciones, se define su caso base, reducción y
combinación:

### `contarServicios(categoria)`

- **Caso base:** si no hay subcategorías, el total es la cantidad de servicios de esta categoría.
- **Reducción:** llamar recursivamente a la función para cada subcategoría.
- **Combinación:** sumar los servicios propios y los totales devueltos por cada subcategoría.

### `listarCatalogo(categoria, nivel)`

- **Caso base:** una categoría sin subcategorías todavía imprime su nombre y sus servicios; no realiza más llamadas recursivas.
- **Reducción:** listar cada subcategoría con `nivel + 1`.
- **Combinación:** imprimir la categoría y sus servicios con sangría según `nivel`, y después imprimir sus descendientes con mayor sangría.

### `profundidad(categoria)`

- **Caso base:** una categoría sin subcategorías tiene profundidad 1.
- **Reducción:** calcular recursivamente la profundidad de cada subcategoría.
- **Combinación:** sumar 1 al máximo de las profundidades hijas, porque se cuenta también la categoría actual.

El catálogo original debe contar 9 servicios y alcanzar profundidad 3. Al añadir
Oftalmología bajo Especializada, con un servicio, el total aumenta a 10 y la
profundidad máxima a 4 sin modificar las funciones.

### Traza de llamadas: `contarServicios(Cirugías)`

```text
contarServicios(Cirugías): servicios propios = 0
├── contarServicios(Esterilización): servicios propios = 2
│   └── sin subcategorías, retorna 2
└── contarServicios(Limpieza dental): servicios propios = 1
	└── sin subcategorías, retorna 1

Cirugías combina: 0 + 2 + 1 = 3 servicios
```

### Complejidad de las funciones recursivas

Sea `C` la cantidad de categorías, `S` la cantidad de servicios y `h` la
profundidad máxima del catálogo.

| Función | Tiempo | Espacio de pila | Motivo |
| --- | --- | --- | --- |
| `contarServicios(categoria)` | O(C + S) | O(h) | Visita cada categoría y cuenta cada servicio una vez. |
| `listarCatalogo(categoria, nivel)` | O(C + S) | O(h) | Imprime cada categoría/servicio y mantiene una llamada por nivel. |
| `profundidad(categoria)` | O(C) | O(h) | Recorre las categorías para hallar la rama más profunda. |

## Búsquedas, paquetes y rangos

- `buscarServicio`: revisa los servicios locales y retorna inmediatamente al hallar una coincidencia; si no está, busca recursivamente en cada subcategoría y retorna `null` al agotarlas.
- `rutaDeServicio`: usa el mismo recorrido temprano; cada llamada añade el nombre de su categoría a la ruta, y al encontrar el servicio añade su nombre. Si no existe, retorna `null`.
- `precioPaquete`: una función auxiliar suma los precios propios y los de todas las ramas. La función pública aplica el 10 % una sola vez al total.
- `serviciosEnRango`: añade los servicios cuyo precio está entre los límites inclusivos y continúa recursivamente por las subcategorías; una categoría vacía devuelve `[]`.

### Por qué el descuento se aplica una sola vez

En “Cirugías”, Esterilización suma $280.000 + $350.000 = $630.000 y Limpieza
dental suma $150.000. El subtotal es $780.000; un único descuento da
$780.000 × 0,90 = **$702.000**.

El error común es descontar en cada llamada recursiva. Con esa lógica,
Esterilización devolvería $630.000 × 0,90 = $567.000 y Limpieza dental
$150.000 × 0,90 = $135.000; Cirugías volvería a descontar la suma:
($567.000 + $135.000) × 0,90 = **$631.800**. Se aplicó el descuento tres
veces y el resultado queda $70.200 por debajo del precio correcto.

El rango inclusivo de $80.000 a $150.000 contiene cinco servicios en el
catálogo original. En el catálogo extendido del reto anterior son seis, porque
“Evaluación ocular” cuesta $120.000 y también cumple el rango; se incluyen
ambos resultados en las pruebas para conservar todos los servicios.

## Cierre: Patitas Motor v1.0

| MiniReto | Qué se construyó | Estructura elegida y motivo |
| ---: | --- | --- |
| 1. La consulta cero | Nodo con dato y enlace | `Nodo`; una referencia simple representa cada atención y conecta al siguiente registro. |
| 2. El historial clínico como lista | Inserciones al inicio/final y recorrido | Lista enlazada con cabeza y cola; inserta en O(1) sin desplazar historiales anteriores. |
| 3. Corregir el historial | Búsqueda, inserción intermedia y eliminación segura | Lista enlazada; modifica enlaces sin perder la continuidad del historial. |
| 4. Patitas v0.1 | Historial por mascota y reporte | `Map` indexa listas enlazadas; acceso promedio O(1) a cada historial y conserva el orden clínico. |
| 5. La sala de espera | Encolar y desencolar en FIFO | Cola enlazada; atender al primero sin el costo O(n) de `Array.shift()`. |
| 6. Urgencias primero | Dos filas y simulación por tiempo | Dos colas FIFO; prioridad entre tipos y orden de llegada dentro de cada tipo. |
| 7. Deshacer y rehacer | Acciones reversibles | Dos pilas LIFO; la acción más reciente es la primera que se revierte o reaplica. |
| 8. Patitas v0.2 | Recepción integrada con historiales y editor | Composición de colas, `RegistroClinico` y `Editor`; registra al terminar turnos y corrige errores. |
| 9. El catálogo anidado | Conteo, listado y profundidad recursivos | Árbol de objetos con subcategorías; la recursión maneja profundidad variable. |
| 10. Rutas y paquetes | Búsquedas, rutas, descuentos y filtros recursivos | Funciones recursivas con retorno temprano y acumuladores; el descuento se aplica una sola vez. |
| 11. El historial recursivo | Operaciones de lista recursivas y análisis de pila | Recursión sobre `siguiente`; se conserva como aprendizaje y se prefieren iteraciones para listas grandes. |
| 12. Patitas v1.0 | Demo integrada, organización, pruebas y documentación | Módulos CommonJS por capas; `demo.js` presenta el motor y `pruebas/todo.js` valida casos normales y borde. |

El historial Git conserva un commit por cada minireto de implementación. La
versión v1.0 cierra la integración; las pruebas se pueden ejecutar desde un
clon limpio con `node demo.js` y `node pruebas/todo.js`.
Validación ejecutada: `node pruebas/catalogo.js`.

## Recursión sobre listas enlazadas

Las versiones recursivas reciben un nodo. `null` es el caso base: tamaño y
costo retornan 0, búsqueda retorna `null` y la impresión inversa no imprime
nada. Cada llamada reduce el problema avanzando a `nodo.siguiente`.

`imprimirAlReves()` primero llama recursivamente hasta el final y solo después
imprime el dato del nodo actual. Al volver las llamadas, la pila de llamadas
recuerda los nodos pendientes y los imprime del más reciente al más antiguo;
el método no crea arreglos ni una pila explícita.

### Prueba con 100.000 nodos

`node pruebas/lista-recursiva.js` construye 100.000 nodos de forma iterativa y
ejecuta `tamanioRecursivo()`. En esta versión de Node.js se produjo y capturó:

```text
RangeError: Maximum call stack size exceeded
```

Cada nodo añade un marco de llamada pendiente, así que el uso de memoria de la
recursión es O(n). El límite exacto depende del motor y del entorno; capturar el
error permite que el resto de las verificaciones continúe. El conteo iterativo
y el contador almacenado de la lista siguen funcionando con los 100.000 nodos.

### Comparación de tiempo y memoria

Sea `n` el número de nodos. Las complejidades recursivas se expresan para el
peor caso; la memoria recursiva corresponde a la profundidad de la pila.

| Operación | Iterativa: tiempo / memoria | Recursiva: tiempo / memoria |
| --- | --- | --- |
| Contar nodos recorriendo | O(n) / O(1) | O(n) / O(n) |
| Obtener tamaño cacheado (`obtenerTamanio`) | O(1) / O(1) | No aplica; `tamanioRecursivo` recuenta nodos |
| Sumar costos | O(n) / O(1) | O(n) / O(n) |
| Buscar por condición | Mejor O(1), peor O(n) / O(1) | Mejor O(1), peor O(n) / O(n) |
| Imprimir al revés sin mutar enlaces | O(n) / O(n) con arreglo o pila auxiliar | O(n) / O(n) en la pila de llamadas |

### Decisión para el motor

- **Tamaño:** mantener `obtenerTamanio()` como versión oficial: usa el contador y cuesta O(1). `tamanioRecursivo()` queda como demostración; falla con listas grandes.
- **Costo total:** usar un acumulador con `recorrer`, que cuesta O(n) tiempo y O(1) memoria adicional.
- **Búsqueda:** mantener `buscar()` iterativa; tiene el mismo tiempo que la recursiva, pero usa O(1) memoria y evita desbordar la pila.
- **Orden inverso:** conservar `imprimirAlReves()` como ejercicio recursivo. Para historiales grandes, la opción oficial debe usar una estructura auxiliar explícita y evitar la pila de llamadas, a cambio de O(n) memoria adicional.

