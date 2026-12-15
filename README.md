# Gimnasio UC · Clases grupales

**Estudiante:** Nicole Jimenez  
**Curso:** ECN-24 · Desarrollo web en entorno servidor  
**Laboratorio:** 2 — Angular: componentes, directivas y signals

---

## Comandos

```bash
npm install
ng serve -o
```

La aplicación queda disponible en `http://localhost:4200`.

---

## Capturas de pantalla

### 1. Vista inicial

Muestra las 8 clases al cargar. "Natación técnica" y "Yoga flow" aparecen llenas con el aviso de la plantilla `#llena`. El contador indica **2 llena(s)**.

![Vista inicial](screenshots/captura1-vista-inicial.jpg)

---

### 2. Filtro aplicado — Yoga + Solo con cupo

Al seleccionar **Yoga** y activar **Solo con cupo**, solo aparece "Yoga suave" (11 cupos disponibles). "Yoga flow" desaparece porque está llena.

![Filtro Yoga con cupo](screenshots/captura2-filtro-yoga.jpg)

---

### 3. Resumen con clases inscritas

Con tres clases inscritas (Cross training, Yoga suave, Spinning) el resumen muestra las listas Mañana y Tarde separadas mediante el `ng-template #fila`. El total con membresía **Básica** es **₡9000** (3 × ₡3000).

![Resumen con inscripciones](screenshots/captura3-resumen-inscripciones.jpg)

---

## Respuestas breves

### (a) ¿Qué pasaría si en `inscribir` y `cancelar` se usara `push` en lugar de `update`?

Usar `push` modifica el arreglo directamente (mutación), por lo que Angular Signals no detectaría el cambio y los `computed` derivados (`misClases`, `costoTotal`, `limiteAlcanzado`) nunca se recalcularían. La vista quedaría desactualizada aunque el arreglo interno ya hubiera cambiado. `signal.update` crea un nuevo arreglo con `map`/`filter`/spread, lo que notifica a todos los dependientes correctamente.

### (b) ¿Para qué sirve `track c.id` en `@for`?

Le indica a Angular qué propiedad identifica de forma única cada elemento de la lista. Con eso puede reutilizar los nodos del DOM existentes cuando el arreglo cambia (por ejemplo al inscribirse o cancelar), en lugar de destruirlos y recrearlos todos. En `@for` es obligatorio escribirlo. Si en su lugar usara `track c` (el objeto completo), como `update` crea un objeto nuevo con spread (`{ ...c }`) para la clase que cambió, Angular no lo reconocería y volvería a crear esa tarjeta.

### (c) ¿Qué ventaja tuvo usar una clase abstracta en las membresías?

La clase abstracta `Membresia` garantizó que las tres subclases implementen `costoPorClase()`, de modo que el componente puede llamar a `membresia().costoTotal(n)` y `membresia().descripcion()` sin conocer cuál subclase concreta es. Gracias al polimorfismo, `MembresiaPremium` puede sobrescribir `descripcion()` devolviendo "Premium: clases ilimitadas", y la vista lo muestra automáticamente. Si se hubiera usado solo una interfaz, no habría podido compartir la implementación de `costoTotal` ni `descripcion` en un solo lugar.
