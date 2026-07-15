import productos from '../../data/productos.json'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))
  const producto = productos.find(p => p.id === id)
  if (!producto) {
    throw createError({ statusCode: 404, message: 'Producto no encontrado' })
  }
  return producto
})
