import { productStore } from '#server/utils/product-store'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const id = Number(body.id)

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID sản phẩm không hợp lệ'
    })
  }

  const index = productStore.products.findIndex(p => p.id === id)

  if (index === -1) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Không tìm thấy sản phẩm'
    })
  }

  const deleted = productStore.products.splice(index, 1)[0]
  return { message: 'Đã xóa sản phẩm', product: deleted }
})