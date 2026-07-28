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

  const updated = {
    ...productStore.products[index],
    name: body.name ?? productStore.products[index].name,
    price: body.price != null ? Number(body.price) : productStore.products[index].price,
    quantity: body.quantity != null ? Number(body.quantity) : productStore.products[index].quantity,
    category: body.category ?? productStore.products[index].category,
    description: body.description ?? productStore.products[index].description,
    image: body.image ?? productStore.products[index].image
  }

  productStore.products[index] = updated
  return updated
})