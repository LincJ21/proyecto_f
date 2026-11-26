import TarjetaVuelo from './TarjetaVuelo'

/**
 * Devuelve una copia ordenada del arreglo de vuelos según el criterio elegido,
 * sin mutar el arreglo original.
 * @param {Array<object>} vuelos - Lista de vuelos de la ruta.
 * @param {string} orden - Criterio ('precio-asc' | 'precio-desc' | 'hora' | 'avion').
 * @returns {Array<object>} Nuevo arreglo ordenado.
 */
function ordenarVuelos(vuelos, orden) {
  const copia = [...vuelos]

  switch (orden) {
    case 'precio-asc':
      return copia.sort((a, b) => a.precio - b.precio)
    case 'precio-desc':
      return copia.sort((a, b) => b.precio - a.precio)
    case 'hora':
      return copia.sort((a, b) => a.horaSalida.localeCompare(b.horaSalida))
    case 'avion':
      return copia.sort((a, b) => a.avion.localeCompare(b.avion))
    default:
      return copia
  }
}

/**
 * Muestra los vuelos disponibles para la ruta seleccionada junto con el control de ordenamiento.
 * @param {object} props
 * @param {Array<object>} props.vuelos - Vuelos filtrados para la ruta actual.
 * @param {string} props.nombreOrigen - Nombre legible de la ciudad de origen.
 * @param {string} props.nombreDestino - Nombre legible de la ciudad de destino.
 * @param {object|null} props.vueloSeleccionado - Vuelo activo o null si no hay selección.
 * @param {(vuelo: object) => void} props.onSeleccionarVuelo - Callback al elegir un vuelo.
 * @param {string} props.orden - Criterio de ordenamiento actual.
 * @param {(nuevoOrden: string) => void} props.onCambiarOrden - Callback al cambiar el orden.
 */
function ListaVuelos({
  vuelos,
  nombreOrigen,
  nombreDestino,
  vueloSeleccionado,
  onSeleccionarVuelo,
  orden,
  onCambiarOrden,
}) {
  const vuelosOrdenados = ordenarVuelos(vuelos, orden)

  return (
    <section className="panel lista-vuelos">
      <div className="lista-vuelos-header">
        <div>
          <h2>Vuelos disponibles</h2>
          <p className="subtitulo-ruta">
            {nombreOrigen} → {nombreDestino} ({vuelos.length}{' '}
            {vuelos.length === 1 ? 'vuelo' : 'vuelos'})
          </p>
        </div>

        <label className="orden-control">
          <span>Ordenar por</span>
          <select
            value={orden}
            onChange={(e) => onCambiarOrden(e.target.value)}
          >
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="hora">Hora de salida</option>
            <option value="avion">Avión (A–Z)</option>
          </select>
        </label>
      </div>

      {vuelosOrdenados.length === 0 ? (
        <p className="estado-vacio">
          No hay vuelos directos registrados para esta ruta por ahora ✈️
        </p>
      ) : (
        <div className="vuelos-grid">
          {vuelosOrdenados.map((vuelo) => (
            <TarjetaVuelo
              key={vuelo.id}
              vuelo={vuelo}
              seleccionada={vueloSeleccionado?.id === vuelo.id}
              onSeleccionar={onSeleccionarVuelo}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ListaVuelos
