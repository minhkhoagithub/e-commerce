import { orderStore } from '#server/utils/order-store'

export default defineEventHandler(event => {
  const idParam = getRouterParam(event, 'id')

  if (!idParam) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Thiếu ID đơn hàng'
    })
  }

  const id = Number(idParam)

  if (!Number.isInteger(id) || id <= 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID đơn hàng không hợp lệ'
    })
  }

  const order = orderStore.orders.find(
    item => item.id === id
  )

  if (!order) {
    throw createError({
      statusCode: 404,
      statusMessage: 'Không tìm thấy đơn hàng'
    })
  }

  return order
})