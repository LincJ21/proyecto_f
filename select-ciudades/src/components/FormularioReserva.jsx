import { useState } from 'react'
import { CLASES, formatearPesos, nombreCiudad } from '../data/vuelos'

/**
 * Formulario para completar los datos de una reserva a partir de un vuelo seleccionado.
 * Calcula el total dinámicamente como estado derivado de precio, pasajeros y clase.
 * @param {object} props
 * @param {object} props.vuelo - Vuelo seleccionado sobre el que se realiza la reserva.
 * @param {(reserva: object) => void} props.onReservar - Callback al confirmar la reserva.
 * @param {() => void} props.onCancelar - Callback para cerrar el formulario.
 */
function FormularioReserva({ vuelo, onReservar, onCancelar }) {
  const [nombre, setNombre] = useState('')
  const [pasajeros, setPasajeros] = useState(1)
  const [claseId, setClaseId] = useState('economica')

  // Estado derivado: se calcula en cada render para evitar desincronización.
  const claseSeleccionada = CLASES.find((c) => c.id === claseId) ?? CLASES[0]
  const total = Math.round(vuelo.precio * pasajeros * claseSeleccionada.factor)
  const nombreValido = nombre.trim() !== ''

  /** Valida el formulario, construye la reserva y notifica al componente padre. */
  function manejarSubmit(e) {
    e.preventDefault()
    if (!nombreValido) return

    const nuevaReserva = {
      id: crypto.randomUUID(),
      nombre: nombre.trim(),
      vuelo: vuelo.id,
      ruta: `${nombreCiudad(vuelo.origen)} → ${nombreCiudad(vuelo.destino)}`,
      pasajeros,
      clase: claseSeleccionada.nombre,
      total,
      fecha: new Date().toLocaleString('es-CO'),
    }

    onReservar(nuevaReserva)
    setNombre('')
    setPasajeros(1)
    setClaseId('economica')
  }

  return (
    <section className="panel formulario-reserva">
      <div className="formulario-header">
        <h2>Completar reserva</h2>
        <button type="button" className="btn-cerrar" onClick={onCancelar}>
          X
        </button>
      </div>

      {/* F3 Reto 2: Detalle del vuelo seleccionado */}
      <div className="detalle-vuelo">
        <div>
          <strong>Vuelo {vuelo.id}</strong> ·{' '}
          {nombreCiudad(vuelo.origen)} → {nombreCiudad(vuelo.destino)}
        </div>
        <div className="detalle-meta">
          <span>{vuelo.avion}</span>
          <span>
            {vuelo.horaSalida} – {vuelo.horaLlegada}
          </span>
          <span>Base: {formatearPesos(vuelo.precio)}</span>
        </div>
      </div>

      <form onSubmit={manejarSubmit} className="reserva-form">
        <label className="campo-form">
          <span>Nombre del pasajero</span>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Ej. Laura Gómez"
          />
        </label>

        <div className="campo-form">
          <span>Cantidad de pasajeros</span>
          <div className="contador-pasajeros">
            <button
              type="button"
              onClick={() => setPasajeros((p) => Math.max(1, p - 1))}
              disabled={pasajeros <= 1}
              aria-label="Disminuir pasajeros"
            >
              −
            </button>
            <span className="contador-valor">{pasajeros}</span>
            <button
              type="button"
              onClick={() => setPasajeros((p) => p + 1)}
              aria-label="Aumentar pasajeros"
            >
              +
            </button>
          </div>
        </div>

        <fieldset className="campo-form grupo-clases">
          <legend>Clase</legend>
          <div className="clases-opciones">
            {CLASES.map((c) => (
              <label key={c.id} className="opcion-clase">
                <input
                  type="radio"
                  name="clase"
                  value={c.id}
                  checked={claseId === c.id}
                  onChange={(e) => setClaseId(e.target.value)}
                />
                <span>
                  {c.nombre} ×{c.factor}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="resumen-total">
          <span>Total estimado:</span>
          <strong>{formatearPesos(total)}</strong>
        </div>

        <button
          type="submit"
          className="btn-reservar"
          disabled={!nombreValido}
        >
          Reservar
        </button>
      </form>
    </section>
  )
}

export default FormularioReserva
