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
