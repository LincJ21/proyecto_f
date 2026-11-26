/** Catálogo de ciudades disponibles con su código IATA y nombre legible. */
export const CIUDADES = [
  { codigo: 'CTG', nombre: 'Cartagena' },
  { codigo: 'BOG', nombre: 'Bogotá' },
  { codigo: 'MDE', nombre: 'Medellín' },
  { codigo: 'BAQ', nombre: 'Barranquilla' },
  { codigo: 'SMR', nombre: 'Santa Marta' },
  { codigo: 'CLO', nombre: 'Cali' },
  { codigo: 'PEG', nombre: 'Pereira' },
]

/** Clases de cabina disponibles y su multiplicador sobre el precio base del vuelo. */
export const CLASES = [
  { id: 'economica', nombre: 'Económica', factor: 1 },
  { id: 'ejecutiva', nombre: 'Ejecutiva', factor: 1.6 },
  { id: 'primera', nombre: 'Primera', factor: 2.4 },
]

/** Catálogo estático de vuelos nacionales con horario y tarifa base en COP. */
export const VUELOS = [
  // Medellín -> Bogotá (1 vuelo exacto para verificación del checklist: 260.000)
  {
    id: 'AV-204',
    origen: 'MDE',
    destino: 'BOG',
    avion: 'Airbus A320',
    horaSalida: '08:30',
    horaLlegada: '09:30',
    precio: 260000,
  },
  // Bogotá -> Medellín (múltiples vuelos para probar ordenamiento)
  {
    id: 'AV-205',
    origen: 'BOG',
    destino: 'MDE',
    avion: 'Airbus A320',
    horaSalida: '10:15',
    horaLlegada: '11:15',
    precio: 260000,
  },
  {
    id: 'LA-410',
    origen: 'BOG',
    destino: 'MDE',
    avion: 'Boeing 737',
    horaSalida: '06:45',
    horaLlegada: '07:45',
    precio: 215000,
  },
  {
    id: 'VE-812',
    origen: 'BOG',
    destino: 'MDE',
    avion: 'Embraer E190',
    horaSalida: '16:20',
    horaLlegada: '17:20',
    precio: 310000,
  },
  // Bogotá -> Cartagena
  {
    id: 'AV-101',
    origen: 'BOG',
    destino: 'CTG',
    avion: 'Airbus A320neo',
    horaSalida: '07:00',
    horaLlegada: '08:30',
    precio: 340000,
  },
  {
    id: 'LA-308',
    origen: 'BOG',
    destino: 'CTG',
    avion: 'Boeing 787',
    horaSalida: '14:10',
    horaLlegada: '15:40',
    precio: 420000,
  },
  {
    id: 'WW-502',
    origen: 'BOG',
    destino: 'CTG',
    avion: 'Airbus A319',
    horaSalida: '19:45',
    horaLlegada: '21:15',
    precio: 280000,
  },
  // Cartagena -> Bogotá
  {
    id: 'AV-102',
    origen: 'CTG',
    destino: 'BOG',
    avion: 'Airbus A320neo',
    horaSalida: '11:00',
    horaLlegada: '12:30',
    precio: 335000,
  },
  {
    id: 'LA-309',
    origen: 'CTG',
    destino: 'BOG',
    avion: 'Boeing 737',
    horaSalida: '17:30',
    horaLlegada: '19:00',
    precio: 295000,
  },
  // Medellín -> Cartagena
  {
    id: 'VE-615',
    origen: 'MDE',
    destino: 'CTG',
    avion: 'Airbus A320',
    horaSalida: '09:15',
    horaLlegada: '10:30',
    precio: 275000,
  },
  {
    id: 'LA-618',
    origen: 'MDE',
    destino: 'CTG',
    avion: 'Boeing 737',
    horaSalida: '15:50',
    horaLlegada: '17:05',
    precio: 240000,
  },
  // Cali -> Bogotá
  {
    id: 'AV-701',
    origen: 'CLO',
    destino: 'BOG',
    avion: 'Airbus A320',
    horaSalida: '06:20',
    horaLlegada: '07:25',
    precio: 230000,
  },
  {
    id: 'LA-705',
    origen: 'CLO',
    destino: 'BOG',
    avion: 'Embraer E190',
    horaSalida: '18:00',
    horaLlegada: '19:05',
    precio: 255000,
  },
  // Bogotá -> Cali
  {
    id: 'AV-702',
    origen: 'BOG',
    destino: 'CLO',
    avion: 'Airbus A320',
    horaSalida: '09:00',
    horaLlegada: '10:05',
    precio: 235000,
  },
  // Barranquilla -> Bogotá
  {
    id: 'AV-801',
    origen: 'BAQ',
    destino: 'BOG',
    avion: 'Airbus A320',
    horaSalida: '12:10',
    horaLlegada: '13:40',
    precio: 300000,
  },
  // Santa Marta -> Bogotá
  {
    id: 'LA-901',
    origen: 'SMR',
    destino: 'BOG',
    avion: 'Boeing 737',
    horaSalida: '13:20',
    horaLlegada: '14:55',
    precio: 315000,
  },
  // Pereira -> Bogotá
  {
    id: 'AV-950',
    origen: 'PEG',
    destino: 'BOG',
    avion: 'ATR 72',
    horaSalida: '07:50',
    horaLlegada: '08:45',
    precio: 195000,
  },
]

/**
 * Obtiene el nombre legible de una ciudad a partir de su código IATA.
 * @param {string} codigo - Código de la ciudad (ej. 'BOG').
 * @returns {string} Nombre de la ciudad o el mismo código si no existe.
 */
export function nombreCiudad(codigo) {
  return CIUDADES.find((c) => c.codigo === codigo)?.nombre ?? codigo
}

/**
 * Formatea un valor numérico como moneda colombiana (COP) sin decimales.
 * @param {number} valor - Monto en pesos colombianos.
 * @returns {string} Cadena formateada (ej. "$ 260.000").
 */
export function formatearPesos(valor) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(valor)
}
