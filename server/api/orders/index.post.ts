import type {
  CreateOrderInput,
  Order,
  OrderCustomer,
  OrderItem,
  PaymentMethod
} from '#shared/types/order'

import { orderStore } from '#server/utils/order-store'
import { productStore } from '#server/utils/product-store'

const validPaymentMethods: PaymentMethod[] = [
  'COD',
  'BANK_TRANSFER'
]

function validateCustomer(customer: OrderCustomer | undefined) {
  if (!customer) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Thiếu thông tin người nhận'
    })
  }

  if (!customer.fullName?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Họ và tên không được để trống'
    })
  }

  if (!customer.phone?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Số điện thoại không được để trống'
    })
  }

  const phonePattern = /^(0|\+84)[0-9]{9}$/

  if (!phonePattern.test(customer.phone.trim())) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Số điện thoại không hợp lệ'
    })
  }

  if (
    customer.email?.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      customer.email.trim()
    )
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Email không hợp lệ'
    })
  }

  if (!customer.address?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Địa chỉ không được để trống'
    })
  }

  if (!customer.ward?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Phường/xã không được để trống'
    })
  }

  if (!customer.district?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Quận/huyện không được để trống'
    })
  }

  if (!customer.city?.trim()) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Tỉnh/thành phố không được để trống'
    })
  }
}

function createOrderCode(id: number) {
  const date = new Date()

  const year = date.getFullYear().toString()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `EC${year}${month}${day}${String(id).padStart(5, '0')}`
}

export default defineEventHandler(async event => {
  const body = await readBody<CreateOrderInput>(event)

  validateCustomer(body.customer)

  if (
    !body.paymentMethod ||
    !validPaymentMethods.includes(body.paymentMethod)
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Phương thức thanh toán không hợp lệ'
    })
  }

  if (!Array.isArray(body.items) || body.items.length === 0) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Đơn hàng phải có ít nhất một sản phẩm'
    })
  }

  const productIds = new Set<number>()

  for (const item of body.items) {
    if (
      !Number.isInteger(item.productId) ||
      item.productId <= 0
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: 'ID sản phẩm không hợp lệ'
      })
    }

    if (
      !Number.isInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Số lượng sản phẩm phải lớn hơn 0'
      })
    }

    if (productIds.has(item.productId)) {
      throw createError({
        statusCode: 400,
        statusMessage: `Sản phẩm ID ${item.productId} bị trùng trong đơn hàng`
      })
    }

    productIds.add(item.productId)
  }

  /*
   * Kiểm tra toàn bộ sản phẩm trước khi trừ kho.
   * Việc này tránh trường hợp trừ một phần rồi mới phát hiện lỗi.
   */
  const resolvedItems = body.items.map(inputItem => {
    const product = productStore.products.find(
      item => item.id === inputItem.productId
    )

    if (!product) {
      throw createError({
        statusCode: 404,
        statusMessage:
          `Không tìm thấy sản phẩm ID ${inputItem.productId}`
      })
    }

    if (product.quantity < inputItem.quantity) {
      throw createError({
        statusCode: 409,
        statusMessage:
          `Sản phẩm "${product.name}" chỉ còn ${product.quantity} sản phẩm`
      })
    }

    return {
      product,
      quantity: inputItem.quantity
    }
  })

  const orderItems: OrderItem[] = resolvedItems.map(
    ({ product, quantity }) => ({
      productId: product.id,
      productName: product.name,
      productImage: product.image,
      price: product.price,
      quantity,
      totalPrice: product.price * quantity
    })
  )

  const subtotal = orderItems.reduce(
    (total, item) => total + item.totalPrice,
    0
  )

  const shippingFee = subtotal >= 10_000_000
    ? 0
    : 30_000

  const total = subtotal + shippingFee

  const now = new Date().toISOString()
  const orderId = orderStore.nextId++

  const order: Order = {
    id: orderId,
    orderCode: createOrderCode(orderId),

    customer: {
      fullName: body.customer.fullName.trim(),
      phone: body.customer.phone.trim(),
      email: body.customer.email?.trim() || undefined,
      address: body.customer.address.trim(),
      ward: body.customer.ward.trim(),
      district: body.customer.district.trim(),
      city: body.customer.city.trim()
    },

    items: orderItems,

    note: body.note?.trim() || undefined,
    paymentMethod: body.paymentMethod,
    status: 'PENDING',

    subtotal,
    shippingFee,
    total,

    createdAt: now,
    updatedAt: now
  }

  /*
   * Chỉ trừ kho sau khi tất cả dữ liệu đã hợp lệ.
   */
  resolvedItems.forEach(({ product, quantity }) => {
    product.quantity -= quantity
  })

  orderStore.orders.push(order)

  setResponseStatus(event, 201)

  return {
    message: 'Đặt hàng thành công',
    order
  }
})