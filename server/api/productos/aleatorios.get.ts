import productos from '../../data/productos.json'

export default defineEventHandler(() => {
  const mezclados = [...productos].sort(() => Math.random() - 0.5)
  return mezclados.slice(0, Math.min(10, mezclados.length))
})
