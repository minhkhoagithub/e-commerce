import { productStore } from '~~/server/ultils/product-store'

export default defineEventHandler(() => {
  return productStore.product
})
