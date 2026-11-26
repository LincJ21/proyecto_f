import SelectCiudad from './SelectCiudad'
import { nombreCiudad } from '../data/vuelos'

/**
 * Panel para seleccionar la ruta (origen y destino) evitando que ambas ciudades coincidan.
 * @param {object} props
 * @param {string} props.origen - Código de la ciudad de origen.
 * @param {string} props.destino - Código de la ciudad de destino.
 * @param {Array<{codigo: string, nombre: string}>} props.ciudades - Catálogo completo de ciudades.
 * @param {(codigo: string) => void} props.onCambiarOrigen - Callback al cambiar el origen.
 * @param {(codigo: string) => void} props.onCambiarDestino - Callback al cambiar el destino.
 */
function SelectorRuta({
  origen,
  destino,
  ciudades,
  onCambiarOrigen,
  onCambiarDestino,
}) {
  const origenValido = origen !== ''
  const destinoIgual = origenValido && origen === destino
  const ciudadesDestino = ciudades.filter((c) => c.codigo !== origen)

  return (
    <section className="selector">
      <h2>Elige tu ruta</h2>

      <div className="selector-grid">
        <SelectCiudad
          etiqueta="Origen"
          valor={origen}
          opciones={ciudades}
          placeholder="— Elige origen —"
          onChange={onCambiarOrigen}
        />

        <SelectCiudad
          etiqueta="Destino"
          valor={destino}
          opciones={ciudadesDestino}
          placeholder="— Elige destino —"
          deshabilitado={!origenValido}
          onChange={onCambiarDestino}
        />
      </div>

      {destinoIgual && (
        <p className="aviso">El destino debe ser distinto al origen.</p>
      )}

      {origenValido && destino !== '' && !destinoIgual && (
        <p className="ciudad-elegida">
          Ruta seleccionada: {nombreCiudad(origen)} → {nombreCiudad(destino)}
        </p>
      )}
    </section>
  )
}

export default SelectorRuta
