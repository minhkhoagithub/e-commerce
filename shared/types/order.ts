export type PaymentMethod =
  | 'COD'
  | 'BANK_TRANSFER'

export type OrderStatus =
  | 'PENDING'
  | 'CONFIRMED'
  | 'SHIPPING'
  | 'COMPLETED'
  | 'CANCELLED'

export interface OrderCustomer {
  fullName: string
  phone: string
  email?: string
  address: string
  ward: string
  district: string
  city: string
}

export interface OrderItem {
  productId: number
  productName: string
  productImage: string
  price: number
  quantity: number
  totalPrice: number
}

export interface Order {
  id: number
  orderCode: string

  customer: OrderCustomer
  items: OrderItem[]

  note?: string
  paymentMethod: PaymentMethod
  status: OrderStatus

  subtotal: number
  shippingFee: number
  total: number

  createdAt: string
  updatedAt: string
}

export interface CreateOrderItemInput {
  productId: number
  quantity: number
}

export interface CreateOrderInput {
  customer: OrderCustomer
  items: CreateOrderItemInput[]

  note?: string
  paymentMethod: PaymentMethod
}