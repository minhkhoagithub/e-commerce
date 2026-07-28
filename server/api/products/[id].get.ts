import { productStore } from '#server/utils/product-store'

export default defineEventHandler((event) => {
  const id = Number(getRouterParam(event, 'id'))

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID sản phẩm không hợp lệ'
    })
  }

  const product = productStore.products.find(
    product => product.id === id
  )

  if (!product) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Không tìm thấy sản phẩm'
    })
  }

  return product
})