import { formatearPesos } from '../data/vuelos'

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
