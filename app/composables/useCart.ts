import type { Product } from "#shared/types/product";

export interface CartItem {
  product: Product
  quantity: number
}

export function useCart() {
  const cartItems = useState<CartItem[]>('cart-items', () => [])
  const isCartOpen = useState<boolean>('cart-open', () => false)

  const cartCount = computed(() =>
    cartItems.value.reduce(
      (total, item) => total + item.quantity,
      0
    )
  )

  const cartSubtotal = computed(() =>
    cartItems.value.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    )
  )

  function openCart() {
    isCartOpen.value = true
  }

  function closeCart() {
    isCartOpen.value = false
  }

  function toggleCart() {
    isCartOpen.value = !isCartOpen.value
  }

  function addToCart(product: Product, quantity = 1) {
    if (product.quantity <= 0) {
      return
    }

    const existingItem = cartItems.value.find(
      item => item.product.id === product.id
    )

    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity

      existingItem.quantity = Math.min(
        newQuantity,
        product.quantity
      )
    } else {
      cartItems.value.push({
        product,
        quantity: Math.min(quantity, product.quantity)
      })
    }

    openCart()
  }

  function increaseQuantity(productId: number) {
    const item = cartItems.value.find(
      cartItem => cartItem.product.id === productId
    )

    if (!item) {
      return
    }

    if (item.quantity < item.product.quantity) {
      item.quantity++
    }
  }

  function decreaseQuantity(productId: number) {
    const item = cartItems.value.find(
      cartItem => cartItem.product.id === productId
    )

    if (!item) {
      return
    }

    if (item.quantity > 1) {
      item.quantity--
    } else {
      removeFromCart(productId)
    }
  }

  function removeFromCart(productId: number) {
    cartItems.value = cartItems.value.filter(
      item => item.product.id !== productId
    )
  }

  function clearCart() {
    cartItems.value = []
  }

  return {
    cartItems,
    isCartOpen,
    cartCount,
    cartSubtotal,
    openCart,
    closeCart,
    toggleCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart
  }
}