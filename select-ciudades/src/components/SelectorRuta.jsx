import SelectCiudad from './SelectCiudad'
import { nombreCiudad } from '../data/vuelos'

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
