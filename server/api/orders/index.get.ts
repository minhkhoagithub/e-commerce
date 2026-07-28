import { orderStore } from '#server/utils/order-store'

export default defineEventHandler(event => {
  const query = getQuery(event)

  const status =
    typeof query.status === 'string'
      ? query.status.toUpperCase()
      : undefined

  let orders = [...orderStore.orders]

  if (status) {
    orders = orders.filter(
      order => order.status === status
    )
  }

  orders.sort((firstOrder, secondOrder) => {
    return (
      new Date(secondOrder.createdAt).getTime() -
      new Date(firstOrder.createdAt).getTime()
    )
  })

  return {
    total: orders.length,
    orders
  }
})