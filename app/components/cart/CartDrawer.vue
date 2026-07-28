<script setup lang="ts">
import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X
} from 'lucide-vue-next'

import { formatCurrency } from '~/utils/currency'

const {
  cartItems,
  isCartOpen,
  cartCount,
  cartSubtotal,
  closeCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} = useCart()

function handleCheckout() {
  closeCart()
  navigateTo('/checkout')
}

watch(isCartOpen, isOpen => {
  if (!import.meta.client) {
    return
  }

  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="cart-overlay">
      <div
        v-if="isCartOpen"
        class="fixed inset-0 z-[90] bg-black/50 backdrop-blur-[2px]"
        aria-hidden="true"
        @click="closeCart"
      />
    </Transition>

    <Transition name="cart-drawer">
      <aside
        v-if="isCartOpen"
        class="fixed inset-y-0 right-0 z-[100] flex w-3/4 max-w-md flex-col bg-white shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Giỏ hàng"
      >
        <!-- Header -->
        <div
          class="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 px-5 sm:px-6"
        >
          <div>
            <div class="flex items-center gap-2">
              <ShoppingBag
                :size="22"
                class="text-blue-600"
              />

              <h2 class="text-xl font-bold text-slate-900">
                Giỏ hàng
              </h2>
            </div>

            <p class="mt-1 text-sm text-slate-500">
              {{ cartCount }} sản phẩm
            </p>
          </div>

          <button
            type="button"
            aria-label="Đóng giỏ hàng"
            class="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            @click="closeCart"
          >
            <X :size="22" />
          </button>
        </div>

        <!-- Empty cart -->
        <div
          v-if="cartItems.length === 0"
          class="flex flex-1 flex-col items-center justify-center px-6 text-center"
        >
          <div
            class="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100"
          >
            <ShoppingBag
              :size="36"
              class="text-slate-400"
            />
          </div>

          <h3 class="mt-5 text-xl font-bold text-slate-900">
            Giỏ hàng đang trống
          </h3>

          <p class="mt-2 max-w-xs text-sm leading-6 text-slate-500">
            Bạn chưa thêm sản phẩm nào vào giỏ hàng.
            Hãy khám phá các sản phẩm của cửa hàng.
          </p>

          <button
            type="button"
            class="mt-6 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            @click="closeCart"
          >
            Tiếp tục mua sắm
          </button>
        </div>

        <!-- Cart items -->
        <template v-else>
          <div class="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
            <div class="space-y-5">
              <article
                v-for="item in cartItems"
                :key="item.product.id"
                class="flex gap-4 border-b border-slate-100 pb-5"
              >
                <!-- Image -->
                <NuxtLink
                  :to="`/products/${item.product.id}`"
                  class="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  @click="closeCart"
                >
                  <img
                    :src="item.product.image"
                    :alt="item.product.name"
                    class="h-full w-full object-contain p-2"
                  >
                </NuxtLink>

                <!-- Information -->
                <div class="min-w-0 flex-1">
                  <div class="flex items-start justify-between gap-3">
                    <div class="min-w-0">
                      <p
                        class="text-xs font-medium uppercase tracking-wide text-blue-600"
                      >
                        {{ item.product.category }}
                      </p>

                      <NuxtLink
                        :to="`/products/${item.product.id}`"
                        class="mt-1 line-clamp-2 block font-semibold text-slate-900 transition hover:text-blue-600"
                        @click="closeCart"
                      >
                        {{ item.product.name }}
                      </NuxtLink>
                    </div>

                    <button
                      type="button"
                      :aria-label="`Xóa ${item.product.name}`"
                      class="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      @click="removeFromCart(item.product.id)"
                    >
                      <Trash2 :size="17" />
                    </button>
                  </div>

                  <p class="mt-2 font-bold text-blue-600">
                    {{ formatCurrency(item.product.price) }}
                  </p>

                  <div
                    class="mt-3 flex items-center justify-between gap-3"
                  >
                    <!-- Quantity -->
                    <div
                      class="inline-flex items-center rounded-lg border border-slate-300"
                    >
                      <button
                        type="button"
                        aria-label="Giảm số lượng"
                        class="flex h-8 w-8 items-center justify-center text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        @click="decreaseQuantity(item.product.id)"
                      >
                        <Minus :size="14" />
                      </button>

                      <span
                        class="min-w-9 text-center text-sm font-semibold text-slate-900"
                      >
                        {{ item.quantity }}
                      </span>

                      <button
                        type="button"
                        aria-label="Tăng số lượng"
                        :disabled="
                          item.quantity >= item.product.quantity
                        "
                        class="flex h-8 w-8 items-center justify-center text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        @click="increaseQuantity(item.product.id)"
                      >
                        <Plus :size="14" />
                      </button>
                    </div>

                    <p class="text-sm font-bold text-slate-900">
                      {{
                        formatCurrency(
                          item.product.price * item.quantity
                        )
                      }}
                    </p>
                  </div>

                  <p
                    v-if="
                      item.quantity >= item.product.quantity
                    "
                    class="mt-2 text-xs text-amber-600"
                  >
                    Đã đạt số lượng tối đa trong kho
                  </p>
                </div>
              </article>
            </div>

            <button
              type="button"
              class="mt-5 inline-flex items-center gap-2 text-sm font-medium text-red-600 transition hover:text-red-700"
              @click="clearCart"
            >
              <Trash2 :size="16" />
              Xóa toàn bộ giỏ hàng
            </button>
          </div>

          <!-- Footer -->
          <div
            class="shrink-0 border-t border-slate-200 bg-white px-5 py-5 sm:px-6"
          >
            <div class="space-y-3">
              <div
                class="flex items-center justify-between text-sm text-slate-600"
              >
                <span>Tạm tính</span>

                <span class="font-semibold text-slate-900">
                  {{ formatCurrency(cartSubtotal) }}
                </span>
              </div>

              <div
                class="flex items-center justify-between text-sm text-slate-600"
              >
                <span>Phí vận chuyển</span>

                <span class="font-medium text-green-600">
                  Tính khi thanh toán
                </span>
              </div>

              <div
                class="flex items-center justify-between border-t border-slate-200 pt-4"
              >
                <span class="font-semibold text-slate-900">
                  Tổng cộng
                </span>

                <span class="text-xl font-bold text-blue-600">
                  {{ formatCurrency(cartSubtotal) }}
                </span>
              </div>
            </div>

            <button
              type="button"
              class="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 active:scale-[0.99]"
              @click="handleCheckout"
            >
              Tiến hành thanh toán
            </button>

            <button
              type="button"
              class="mt-3 w-full rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
              @click="closeCart"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </template>
      </aside>
    </Transition>
  </Teleport>
</template>

<style scoped>
.cart-overlay-enter-active,
.cart-overlay-leave-active {
  transition: opacity 250ms ease;
}

.cart-overlay-enter-from,
.cart-overlay-leave-to {
  opacity: 0;
}

.cart-drawer-enter-active,
.cart-drawer-leave-active {
  transition: transform 300ms ease;
}

.cart-drawer-enter-from,
.cart-drawer-leave-to {
  transform: translateX(100%);
}
</style>