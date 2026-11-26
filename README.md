# AeroCol — Reserva tu vuelo

## Proyecto Final

Aplicación web construida con **React + Vite** para buscar vuelos nacionales, seleccionar una ruta, reservar con cálculo de precio en tiempo real y consultar o eliminar las reservas.

### Respuestas de las funcionalidades

#### F1 — Formulario de reserva

1. `nombre`, `pasajeros` y `claseId` viven dentro de `FormularioReserva`, porque son datos temporales del formulario que no necesita ningún componente hermano.
2. El total no es un estado: se calcula en cada render con `precio × pasajeros × factor`, evitando una segunda fuente de verdad que pudiera desactualizarse.
3. Se agregó la prop `onSeleccionar` a `TarjetaVuelo`. Esta función permite avisar a `App` qué vuelo fue seleccionado; `App` muestra el formulario y comparte el vuelo seleccionado mediante props.

#### F2 — Mis reservas

1. Las reservas no se modifican con `push`: se utilizan operaciones inmutables como `[...prev, nuevaReserva]` y `filter`, conservando el arreglo anterior y evitando efectos secundarios.
2. Sin `localStorage`, las reservas desaparecen al recargar. Con `localStorage`, se cargan mediante una función inicializadora y se vuelven a guardar al cambiar el arreglo.
3. La lógica se conserva en `App`: carga y persiste las reservas porque ese componente comparte el estado con `FormularioReserva` y `MisReservas`.

#### F3 — Catálogo inteligente

1. El catálogo usa `[...vuelos].sort(...)`, así que `.sort()` modifica una copia y no altera el arreglo original recibido.
2. El estado `orden` vive en `App`, junto al origen y el destino. Al cambiar de ruta se conserva el criterio elegido y `ListaVuelos` vuelve a calcular el arreglo ordenado.
3. Al hacer clic, `TarjetaVuelo` ejecuta `onSeleccionar(vuelo)`. `ListaVuelos` recibe esa función desde `App` y se usa el dato para seleccionar la tarjeta y abrir el detalle.

---

## Cómo correr la app

```bash
# Entra a la carpeta de la aplicación
cd select-ciudades

# Instala las dependencias (solo la primera vez)
npm install

# Inicia el servidor de desarrollo
npm run dev

# Verificación de calidad y build de producción
npm run lint
npm run build
```

---

## Árbol de componentes

```
App
   Estado: origen, destino, orden, vueloSeleccionado, reservas

   Header
   SelectorRuta (origen, destino, ciudades, onCambiarOrigen, onCambiarDestino)
      SelectCiudad — Origen
      SelectCiudad — Destino (excluye el origen de las opciones)
   ListaVuelos (vuelos, nombreOrigen, nombreDestino, vueloSeleccionado,
                onSeleccionarVuelo, orden, onCambiarOrden)
      TarjetaVuelo (vuelo, seleccionada, onSeleccionar)
   FormularioReserva (vuelo, onReservar, onCancelar)   <- solo si hay vueloSeleccionado
      Estado local: nombre, pasajeros, claseId
      Derivado: total = precio x pasajeros x factor
   MisReservas (reservas, onEliminar)
   Footer
```

---

## Flujo completo: buscar → reservar → ver reservas → recargar

### 1. Buscar una ruta

1. En el selector **Origen**, elige una ciudad (p. ej. *Medellín*).
2. El selector **Destino** se activa automáticamente y **nunca muestra el mismo origen** en su lista.
3. Elige el destino (p. ej. *Bogotá*). La app filtra los vuelos de esa ruta exacta y los muestra en tarjetas.
4. Usa el control **"Ordenar por"** para reordenar por precio (menor a mayor, mayor a menor), hora de salida o nombre del avión (A–Z).

> El orden elegido **persiste** al cambiar de ruta porque su estado vive en `App`, no en `ListaVuelos`.

---

### 2. Reservar un vuelo

1. Haz clic en una tarjeta de vuelo — la tarjeta queda **resaltada** (borde azul) y aparece el **Formulario de reserva**.
2. El formulario muestra el detalle del vuelo seleccionado (avión, horario, precio base).
3. Completa los campos:
   - **Nombre del pasajero** — input de texto.
   - **Cantidad de pasajeros** — botones `−` / `+` (mínimo 1).
   - **Clase** — radio: Economica x1 · Ejecutiva x1.6 · Primera x2.4.
4. El **Total estimado** se actualiza al instante con cada cambio:
   ```
   Total = precio x pasajeros x factor
   Ej: 260.000 x 2 x 1.6 = $832.000
   ```
5. El botón **Reservar** permanece **deshabilitado** mientras el nombre esté vacío.
6. Al presionar **Reservar**, la reserva se guarda y el formulario se cierra.

---

### 3. Ver mis reservas

La sección **Mis reservas** aparece siempre al final de la página. Muestra cada reserva con:

| Campo | Ejemplo |
|---|---|
| Nombre | Ana Pérez |
| Vuelo (ID) | AV-204 |
| Ruta | Medellin → Bogotá |
| Pasajeros | 2 pasajeros |
| Clase | Ejecutiva |
| Total | $832.000 |
| Fecha | 26/11/2026, 09:15:00 |

Cada reserva tiene un botón **Eliminar** para borrarla. Si no hay reservas, se muestra el estado vacío: *"Aún no tienes reservas."*.

---

### 4. Recargar la página

Las reservas se guardan en **`localStorage`** de forma automática. Al recargar el navegador, la lista de reservas se recupera exactamente como estaba — sin necesidad de base de datos ni servidor.

---

## Dónde vive cada estado y por qué

### `origen` y `destino` — viven en `App`

Ambos estados se elevan a `App` (*lifting state up*) porque **varios componentes hermanos los necesitan al mismo tiempo**:

- `SelectorRuta` los recibe para mostrar cuál está seleccionado y para que el selector de destino excluya el origen.
- `ListaVuelos` los necesita para filtrar los vuelos correctos de la ruta elegida.
- `FormularioReserva` los necesita para armar el resumen de la ruta en la reserva.

Si `origen`/`destino` vivieran dentro de `SelectCiudad`, ningún otro componente podría leerlos.

---

### `orden` — vive en `App`

El criterio de ordenamiento se guarda en `App` para que **persista al cambiar de ruta**. Si viviera en `ListaVuelos`, se reiniciaría cada vez que el componente se re-renderiza con vuelos nuevos, perdiendo la selección del usuario.

---

### `vueloSeleccionado` — vive en `App`

`TarjetaVuelo` (dentro de `ListaVuelos`) es quien detecta el clic, pero `FormularioReserva` es un componente **hermano** que necesita saber qué vuelo fue elegido. El estado sube a su ancestro común: `App`.

---

### `reservas` — vive en `App`

`FormularioReserva` **crea** reservas y `MisReservas` las **muestra y elimina**. Como son hermanos, `App` actúa como fuente única de verdad (*single source of truth*) y se encarga de sincronizarlas con `localStorage`.

```js
// Carga inicial desde localStorage (función inicializadora)
const [reservas, setReservas] = useState(cargarReservas)

// Guarda automáticamente cada vez que reservas cambia
useEffect(() => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas))
}, [reservas])
```

---

### `nombre`, `pasajeros`, `claseId` — viven en `FormularioReserva` (local)

Son datos de **borrador** que nadie más necesita ver mientras el usuario llena el formulario. `App` solo recibe el objeto de reserva completo al presionar **Reservar**. Encapsularlos localmente reduce el acoplamiento y permite que cambiar de vuelo (`key={vueloSeleccionado.id}`) reinicie el formulario limpiamente sin lógica adicional.

---

### `total` — no es un estado, es derivado

```js
const total = Math.round(vuelo.precio * pasajeros * claseSeleccionada.factor)
```

El total se **calcula en cada render** a partir de `precio`, `pasajeros` y `factor`. Guardarlo en un `useState` duplicaría la fuente de verdad y podría desincronizarse si el usuario cambia de clase o cantidad sin actualizarlo correctamente.

---

## Decisión de diseño: `key={vueloSeleccionado.id}` en `FormularioReserva`

### La decisión tomada

Cuando el usuario selecciona un vuelo diferente (sin haber reservado el anterior), el `FormularioReserva` recibe la prop `key={vueloSeleccionado.id}`:

```jsx
<FormularioReserva
  key={vueloSeleccionado.id}
  vuelo={vueloSeleccionado}
  onReservar={agregarReserva}
  onCancelar={() => setVueloSeleccionado(null)}
/>
```

Cuando `key` cambia, React **destruye el componente anterior y monta uno nuevo**, reiniciando automáticamente `nombre`, `pasajeros` y `claseId` a sus valores iniciales sin ningún código extra.

### La alternativa descartada

Manejar el reinicio manualmente con un `useEffect` dentro de `FormularioReserva`:

```js
// Alternativa descartada
useEffect(() => {
  setNombre('')
  setPasajeros(1)
  setClaseId('economica')
}, [vuelo.id])
```

**Por qué se descartó:** requiere código extra, se ejecuta un render *después* del cambio (el formulario muestra brevemente los valores del vuelo anterior), y acopla el componente a la lógica de "cuándo limpiar". Con `key`, React hace ese trabajo de forma declarativa y eficiente, sin renders intermedios con estado incorrecto.

---

## Checklist de funcionalidades

- [x] Buscar ruta — Medellin → Bogotá muestra exactamente 1 vuelo (AV-204, $260.000)
- [x] El destino nunca lista el origen elegido
- [x] F1: cambiar pasajeros o clase actualiza el total al instante
- [x] F1: sin nombre, botón Reservar deshabilitado
- [x] F2: al reservar, aparece en Mis reservas con su fecha
- [x] F2: recargar la página — las reservas siguen
- [x] F2: Eliminar borra la reserva; sin reservas, aparece el estado vacío
- [x] F3: cada opción de "Ordenar por" reordena la lista
- [x] Cambiar de ruta no rompe el orden ni las reservas anteriores
- [x] `npm run lint` sin errores
- [x] `npm run build` sin errores

---

## Estructura del proyecto

```
proyecto_f/
├── select-ciudades/
│   ├── docs/
│   │   └── analisis-proyecto-final.md   # Fase 1: análisis y árbol de componentes
│   ├── src/
│   │   ├── data/
│   │   │   └── vuelos.js                # CIUDADES, CLASES, VUELOS, helpers
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── SelectCiudad.jsx
│   │   │   ├── SelectorRuta.jsx
│   │   │   ├── TarjetaVuelo.jsx
│   │   │   ├── ListaVuelos.jsx
│   │   │   ├── FormularioReserva.jsx
│   │   │   └── MisReservas.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```
