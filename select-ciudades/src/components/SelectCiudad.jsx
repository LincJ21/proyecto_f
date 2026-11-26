/**
 * Selector desplegable reutilizable para elegir una ciudad (origen o destino).
 * @param {object} props
 * @param {string} props.etiqueta - Texto visible de la etiqueta del campo.
 * @param {string} props.valor - Código de la ciudad actualmente seleccionada.
 * @param {Array<{codigo: string, nombre: string}>} props.opciones - Lista de ciudades disponibles.
 * @param {string} props.placeholder - Texto de la opción inicial vacía.
 * @param {boolean} [props.deshabilitado=false] - Deshabilita el selector cuando es true.
 * @param {(codigo: string) => void} props.onChange - Callback al cambiar la selección.
 */
function SelectCiudad({
  etiqueta,
  valor,
  opciones,
  placeholder,
  deshabilitado = false,
  onChange,
}) {
  return (
    <label className="campo-ciudad">
      <span>{etiqueta}</span>
      <select
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        disabled={deshabilitado}
      >
        <option value="">{placeholder}</option>
        {opciones.map((c) => (
          <option key={c.codigo} value={c.codigo}>
            {c.nombre} ({c.codigo})
          </option>
        ))}
      </select>
    </label>
  )
}

export default SelectCiudad
