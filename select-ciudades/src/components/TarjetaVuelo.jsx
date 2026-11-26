import { formatearPesos } from '../data/vuelos'

/**
 * Tarjeta interactiva que muestra la información de un vuelo y permite seleccionarlo.
 * @param {object} props
 * @param {object} props.vuelo - Datos del vuelo (id, avion, horaSalida, horaLlegada, precio).
 * @param {boolean} props.seleccionada - Indica si el vuelo está seleccionado actualmente.
 * @param {(vuelo: object) => void} props.onSeleccionar - Callback al hacer clic en la tarjeta.
 */
function TarjetaVuelo({ vuelo, seleccionada, onSeleccionar }) {
  return (
    <button
      type="button"
      className={`tarjeta-vuelo ${seleccionada ? 'seleccionada' : ''}`}
      onClick={() => onSeleccionar(vuelo)}
    >
      <div className="tarjeta-vuelo-top">
        <span className="vuelo-id">{vuelo.id}</span>
        <span className="vuelo-avion">{vuelo.avion}</span>
      </div>

      <div className="tarjeta-vuelo-horario">
        <span>
          {vuelo.horaSalida} → {vuelo.horaLlegada}
        </span>
      </div>

      <div className="tarjeta-vuelo-precio">
        <strong>{formatearPesos(vuelo.precio)}</strong>
        <span className="tarjeta-accion">
          {seleccionada ? 'Seleccionado' : 'Seleccionar'}
        </span>
      </div>
    </button>
  )
}

export default TarjetaVuelo
