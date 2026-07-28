import { productStore } from '#server/utils/product-store'

export default defineEventHandler(() => {
  return productStore.products
})