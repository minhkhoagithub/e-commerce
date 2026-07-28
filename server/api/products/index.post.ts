import { productStore } from '#server/utils/product-store'
import type { Product } from '#shared/types/product'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  if (!body.name || !body.price || !body.category) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Thiếu thông tin: name, price, category là bắt buộc'
    })
  }

  const newProduct: Product = {
    id: productStore.nextId++,
    name: body.name,
    price: Number(body.price),
    quantity: Number(body.quantity) || 0,
    category: body.category,
    description: body.description || '',
    image: body.image || 'https://placehold.co/600x400?text=No+Image'
  }

  productStore.products.push(newProduct)
  return newProduct
})