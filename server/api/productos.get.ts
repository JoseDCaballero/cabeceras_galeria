import productos from '../data/productos.json'

export default defineEventHandler((event) => {
  const { size } = getQuery(event)
  if (size) {
    return productos.filter(p => p.tamaño === size)
  }
  return productos
})
