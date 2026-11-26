import { useEffect, useState } from 'react'
import { CIUDADES, VUELOS, nombreCiudad } from './data/vuelos'
import Header from './components/Header'
import SelectorRuta from './components/SelectorRuta'
import ListaVuelos from './components/ListaVuelos'
import FormularioReserva from './components/FormularioReserva'
import MisReservas from './components/MisReservas'
import Footer from './components/Footer'
import './App.css'

/** Clave usada en localStorage para persistir las reservas del usuario. */
const STORAGE_KEY = 'select-ciudades-reservas'

/**
 * Lee las reservas guardadas en localStorage al inicializar el estado.
 * Devuelve un arreglo vacío si no hay datos previos o si el JSON es inválido.
 */
function cargarReservas() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    return guardado ? JSON.parse(guardado) : []
  } catch {
    return []
  }
}

/**
 * Componente raíz de la aplicación.
 * Centraliza el estado compartido (ruta, orden, vuelo seleccionado y reservas)
 * y sincroniza las reservas con localStorage.
 */
function App() {
  const [origen, setOrigen] = useState('')
  const [destino, setDestino] = useState('')
  const [orden, setOrden] = useState('precio-asc')
  const [vueloSeleccionado, setVueloSeleccionado] = useState(null)
  const [reservas, setReservas] = useState(cargarReservas)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas))
  }, [reservas])

  const rutaValida = origen !== '' && destino !== '' && origen !== destino

  const vuelosDeRuta = rutaValida
    ? VUELOS.filter((v) => v.origen === origen && v.destino === destino)
    : []

  /** Actualiza el origen, limpia el destino si coincide y deselecciona el vuelo actual. */
  function manejarCambioOrigen(nuevoOrigen) {
    setOrigen(nuevoOrigen)
    if (nuevoOrigen === destino) {
      setDestino('')
    }
    setVueloSeleccionado(null)
  }

  /** Actualiza el destino y deselecciona cualquier vuelo previo. */
  function manejarCambioDestino(nuevoDestino) {
    setDestino(nuevoDestino)
    setVueloSeleccionado(null)
  }

  /** Agrega una nueva reserva de forma inmutable y cierra el formulario. */
  function agregarReserva(nuevaReserva) {
    setReservas((prev) => [...prev, nuevaReserva])
    setVueloSeleccionado(null)
  }

  /** Elimina una reserva por su id de forma inmutable. */
  function eliminarReserva(id) {
    setReservas((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div className="app-layout">
      <Header />

      <main className="app-main">
        <SelectorRuta
          origen={origen}
          destino={destino}
          ciudades={CIUDADES}
          onCambiarOrigen={manejarCambioOrigen}
          onCambiarDestino={manejarCambioDestino}
        />

        {rutaValida && (
          <ListaVuelos
            vuelos={vuelosDeRuta}
            nombreOrigen={nombreCiudad(origen)}
            nombreDestino={nombreCiudad(destino)}
            vueloSeleccionado={vueloSeleccionado}
            onSeleccionarVuelo={setVueloSeleccionado}
            orden={orden}
            onCambiarOrden={setOrden}
          />
        )}

        {vueloSeleccionado && (
          <FormularioReserva
            key={vueloSeleccionado.id}
            vuelo={vueloSeleccionado}
            onReservar={agregarReserva}
            onCancelar={() => setVueloSeleccionado(null)}
          />
        )}

        <MisReservas reservas={reservas} onEliminar={eliminarReserva} />
      </main>

      <Footer />
    </div>
  )
}

export default App
