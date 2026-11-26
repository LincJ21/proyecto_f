import TarjetaVuelo from './TarjetaVuelo'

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
