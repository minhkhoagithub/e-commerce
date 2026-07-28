import type { Order } from '#shared/types/order'

export const orderStore = {
  orders: [] as Order[],
  nextId: 1
}