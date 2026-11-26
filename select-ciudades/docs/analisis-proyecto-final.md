# Fase 1 — Análisis del Proyecto Final (`select-ciudades`)

## 1️⃣ Respuestas de análisis

### ¿Dónde viven hoy los estados `origen` y `destino`? ¿Por qué ahí y no en `SelectCiudad`?
Los estados `origen` y `destino` viven en el componente padre `App` (por medio de `useState`). Viven ahí y no dentro de `SelectCiudad` porque **múltiples componentes hermanos necesitan conocer esa información**:
- El selector de **destino** necesita saber cuál es el `origen` para excluir esa ciudad de su lista y evitar que el usuario elija la misma ciudad.
- `ListaVuelos` necesita tanto `origen` como `destino` para filtrar qué vuelos mostrar en esa ruta.
- El resumen de ruta también los necesita para mostrar el trayecto elegido.

A este patrón en React se le llama **elevar el estado (*lifting state up*)**: cuando dos o más componentes comparten o dependen de un mismo dato, el estado se coloca en su ancestro común más cercano (`App`), y se pasa hacia abajo mediante `props`.

---

### `ListaVuelos` recibe `vuelos`, `nombreOrigen`, `nombreDestino`… ¿qué más necesitará recibir para que una tarjeta sea seleccionable?
Para soportar la selección de vuelos (F1) y el ordenamiento (F3), `ListaVuelos` necesitará recibir además:
1. **`vueloSeleccionado`**: el objeto (o `id`) del vuelo actualmente seleccionado, para poder pasarlo a cada `TarjetaVuelo` y saber cuál debe resaltarse visualmente.
2. **`onSeleccionarVuelo`**: una función callback que baja desde `App` hacia `ListaVuelos` y luego hacia cada `TarjetaVuelo`, permitiendo que al hacer clic en una tarjeta se notifique a `App` cuál vuelo fue elegido.
3. **`orden`** y **`onCambiarOrden`**: el criterio de ordenamiento actual y la función para actualizarlo desde el `<select>` de "Ordenar por".

---

### ¿Qué datos necesita guardar una reserva?
Cada reserva se representa como un objeto con la siguiente estructura:

```js
{
  id: '550e8400-e29b-41d4-a716-446655440000', // Generado con crypto.randomUUID()
  nombre: 'Ana Pérez',                         // Nombre del pasajero
  vuelo: 'AV-101',                             // ID del vuelo seleccionado
  ruta: 'Medellín → Bogotá',                   // Trayecto legible (opcional/útil)
  pasajeros: 2,                                // Cantidad de pasajeros (mínimo 1)
  clase: 'Ejecutiva',                          // Nombre de la clase elegida
  total: 832000,                               // Precio calculado (precio * pasajeros * factor)
  fecha: '26/11/2026, 07:51:12'                // Fecha y hora de creación de la reserva
}
```

---

### ¿Dónde crees que debe vivir el estado de las reservas y por qué?
El estado `reservas` debe vivir en **`App`**.
- **Por qué:** `FormularioReserva` es el componente que **crea** una nueva reserva al enviar el formulario, mientras que `MisReservas` es el componente hermano encargado de **mostrarlas y eliminarlas**. Como ambos son hermanos y necesitan acceder/modificar la misma lista, `App` actúa como fuente única de verdad (*single source of truth*): recibe nuevas reservas desde `FormularioReserva` mediante `onReservar` y pasa el arreglo `reservas` junto con `onEliminar` hacia `MisReservas`. Además, `App` se encarga de sincronizar ese estado con `localStorage`.

---

## 2️⃣ Árbol de componentes futuro (con props)

```text
App
│  Estado: origen, destino, orden, vueloSeleccionado, reservas (localStorage)
│
├── Header
│
├── SelectorRuta (origen, destino, ciudades, onCambiarOrigen, onCambiarDestino)
│   ├── SelectCiudad (etiqueta="Origen", valor=origen, opciones=ciudades, onChange)
│   └── SelectCiudad (etiqueta="Destino", valor=destino, opciones=ciudadesSinOrigen, deshabilitado, onChange)
│
├── ListaVuelos (vuelos, nombreOrigen, nombreDestino, vueloSeleccionado, onSeleccionarVuelo, orden, onCambiarOrden)
│   └── TarjetaVuelo (vuelo, seleccionada, onSeleccionar)
│
├── FormularioReserva (vuelo, onReservar, onCancelar)   [solo si hay vueloSeleccionado]
│      Estado local: nombre, pasajeros, clase
│      Derivado: factor, total
│
├── MisReservas (reservas, onEliminar)
│
└── Footer
```
