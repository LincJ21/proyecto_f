import { formatearPesos } from '../data/vuelos'

/**
 * Lista las reservas confirmadas del usuario y permite eliminarlas individualmente.
 * @param {object} props
 * @param {Array<object>} props.reservas - Arreglo de reservas almacenadas.
 * @param {(id: string) => void} props.onEliminar - Callback para eliminar una reserva por su id.
 */
function MisReservas({ reservas, onEliminar }) {
  return (
    <section className="panel mis-reservas">
      <h2>Mis reservas</h2>

      {reservas.length === 0 ? (
        <p className="estado-vacio">Aún no tienes reservas.</p>
      ) : (
        <ul className="reservas-lista">
          {reservas.map((r) => (
            <li key={r.id} className="reserva-item">
              <div className="reserva-info">
                <div className="reserva-titulo">
                  <strong>{r.nombre}</strong>
                  <span className="badge-vuelo">Vuelo {r.vuelo}</span>
                  {r.ruta && <span className="reserva-ruta">{r.ruta}</span>}
                </div>
                <div className="reserva-detalles">
                  <span>
                    {r.pasajeros}{' '}
                    {r.pasajeros === 1 ? 'pasajero' : 'pasajeros'}
                  </span>
                  <span>Clase: {r.clase}</span>
                  <span>Total: {formatearPesos(r.total)}</span>
                  <span>Fecha: {r.fecha}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-eliminar"
                onClick={() => onEliminar(r.id)}
                title="Eliminar reserva"
                aria-label={`Eliminar reserva de ${r.nombre}`}
              >
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default MisReservas
