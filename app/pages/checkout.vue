<script setup lang="ts">
import {
  Banknote,
  Check,
  ChevronLeft,
  CreditCard,
  MapPin,
  PackageCheck,
  ShoppingBag,
  Truck
} from 'lucide-vue-next'

import { formatCurrency } from '~/utils/currency'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Thanh toán | E-Commerce Shop',
  description: 'Hoàn tất thông tin để đặt hàng'
})

type PaymentMethod = 'COD' | 'BANK_TRANSFER'

interface CheckoutForm {
  fullName: string
  phone: string
  email: string
  address: string
  ward: string
  district: string
  city: string
  note: string
  paymentMethod: PaymentMethod
}

interface FormErrors {
  fullName?: string
  phone?: string
  email?: string
  address?: string
  ward?: string
  district?: string
  city?: string
}

interface CreateOrderResponse {
  message: string
  order: {
    id: number
    orderCode: string
  }
}

const {
  cartItems,
  cartCount,
  cartSubtotal,
  clearCart
} = useCart()

const token = useCookie('auth_token')

if (token.value) {
  try {
    const profile = await $fetch('/api/auth/me')
    if (profile) {
      form.fullName = profile.name || form.fullName
      form.email = profile.email || form.email
    }
  } catch {
    // không đăng nhập
  }
}

const isSubmitting = ref(false)
const submitError = ref('')

const shippingFee = computed(() => {
  return cartSubtotal.value >= 10_000_000
    ? 0
    : 30_000
})

const orderTotal = computed(() => {
  return cartSubtotal.value + shippingFee.value
})

const form = reactive<CheckoutForm>({
  fullName: '',
  phone: '',
  email: '',
  address: '',
  ward: '',
  district: '',
  city: '',
  note: '',
  paymentMethod: 'COD'
})

const errors = reactive<FormErrors>({})

function clearErrors() {
  Object.keys(errors).forEach(key => {
    delete errors[key as keyof FormErrors]
  })
}

function validateForm() {
  clearErrors()

  if (!form.fullName.trim()) {
    errors.fullName = 'Vui lòng nhập họ và tên'
  }

  if (!form.phone.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại'
  } else if (!/^(0|\+84)[0-9]{9}$/.test(form.phone.trim())) {
    errors.phone = 'Số điện thoại không hợp lệ'
  }

  if (form.email.trim()) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(form.email.trim())) {
      errors.email = 'Email không hợp lệ'
    }
  }

  if (!form.address.trim()) {
    errors.address = 'Vui lòng nhập địa chỉ'
  }

  if (!form.ward.trim()) {
    errors.ward = 'Vui lòng nhập phường/xã'
  }

  if (!form.district.trim()) {
    errors.district = 'Vui lòng nhập quận/huyện'
  }

  if (!form.city.trim()) {
    errors.city = 'Vui lòng nhập tỉnh/thành phố'
  }

  return Object.keys(errors).length === 0
}

function getApiErrorMessage(error: unknown) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'data' in error
  ) {
    const data = error.data

    if (
      typeof data === 'object' &&
      data !== null &&
      'statusMessage' in data &&
      typeof data.statusMessage === 'string'
    ) {
      return data.statusMessage
    }

    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
    ) {
      return data.message
    }
  }

  return 'Không thể tạo đơn hàng. Vui lòng thử lại.'
}

async function submitOrder() {
  if (cartItems.value.length === 0) {
    submitError.value = 'Giỏ hàng đang trống'
    return
  }

  if (!validateForm()) {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })

    return
  }

  isSubmitting.value = true
  submitError.value = ''

  try {
    const response = await $fetch<CreateOrderResponse>(
      '/api/orders',
      {
        method: 'POST',
        body: {
          customer: {
            fullName: form.fullName.trim(),
            phone: form.phone.trim(),
            email: form.email.trim() || undefined,
            address: form.address.trim(),
            ward: form.ward.trim(),
            district: form.district.trim(),
            city: form.city.trim()
          },
          note: form.note.trim() || undefined,
          paymentMethod: form.paymentMethod,
          items: cartItems.value.map(item => ({
            productId: item.product.id,
            quantity: item.quantity
          }))
        }
      }
    )

    clearCart()

    await navigateTo({
      path: '/checkout/success',
      query: {
        orderId: response.order.id.toString(),
        orderCode: response.order.orderCode
      }
    })
  } catch (error: unknown) {
    console.error('Không thể tạo đơn hàng:', error)

    submitError.value = getApiErrorMessage(error)

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-slate-50">
    <section
      class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
    >
      <div class="mb-8">
        <NuxtLink
          to="/products"
          class="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600"
        >
          <ChevronLeft :size="18" />
          Tiếp tục mua sắm
        </NuxtLink>

        <div class="mt-5 flex items-center gap-3">
          <div
            class="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600"
          >
            <ShoppingBag :size="24" />
          </div>

          <div>
            <h1
              class="text-2xl font-bold text-slate-900 sm:text-3xl"
            >
              Thanh toán
            </h1>

            <p class="mt-1 text-sm text-slate-500">
              Hoàn tất thông tin để đặt hàng
            </p>
          </div>
        </div>
      </div>

      <div
        v-if="submitError"
        class="mb-6 flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-red-700"
      >
        <div>
          <p class="font-semibold">
            Không thể đặt hàng
          </p>

          <p class="mt-1 text-sm">
            {{ submitError }}
          </p>
        </div>

        <button
          type="button"
          class="shrink-0 text-xl leading-none text-red-500 transition hover:text-red-700"
          aria-label="Đóng thông báo"
          @click="submitError = ''"
        >
          ×
        </button>
      </div>

      <div
        v-if="cartItems.length === 0"
        class="rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-sm"
      >
        <div
          class="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-100"
        >
          <ShoppingBag
            :size="36"
            class="text-slate-400"
          />
        </div>

        <h2 class="mt-5 text-xl font-bold text-slate-900">
          Không có sản phẩm để thanh toán
        </h2>

        <p class="mt-2 text-slate-500">
          Hãy thêm sản phẩm vào giỏ hàng trước khi thanh toán.
        </p>

        <NuxtLink
          to="/products"
          class="mt-6 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Xem sản phẩm
        </NuxtLink>
      </div>

      <form
        v-else
        class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]"
        @submit.prevent="submitOrder"
      >
        <div class="space-y-6">
          <section
            class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div class="mb-6 flex items-center gap-3">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600"
              >
                <PackageCheck :size="21" />
              </div>

              <div>
                <h2 class="font-bold text-slate-900">
                  Thông tin người nhận
                </h2>

                <p class="text-sm text-slate-500">
                  Thông tin dùng để giao và liên hệ
                </p>
              </div>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  for="fullName"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Họ và tên
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="fullName"
                  v-model="form.fullName"
                  type="text"
                  autocomplete="name"
                  placeholder="Nguyễn Văn A"
                  class="checkout-input"
                  :class="{ 'input-error': errors.fullName }"
                >

                <p
                  v-if="errors.fullName"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.fullName }}
                </p>
              </div>

              <div>
                <label
                  for="phone"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Số điện thoại
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  autocomplete="tel"
                  placeholder="0901234567"
                  class="checkout-input"
                  :class="{ 'input-error': errors.phone }"
                >

                <p
                  v-if="errors.phone"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.phone }}
                </p>
              </div>

              <div class="sm:col-span-2">
                <label
                  for="email"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Email
                  <span class="font-normal text-slate-400">
                    (không bắt buộc)
                  </span>
                </label>

                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  autocomplete="email"
                  placeholder="example@gmail.com"
                  class="checkout-input"
                  :class="{ 'input-error': errors.email }"
                >

                <p
                  v-if="errors.email"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.email }}
                </p>
              </div>
            </div>
          </section>

          <section
            class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div class="mb-6 flex items-center gap-3">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-100 text-purple-600"
              >
                <MapPin :size="21" />
              </div>

              <div>
                <h2 class="font-bold text-slate-900">
                  Địa chỉ giao hàng
                </h2>

                <p class="text-sm text-slate-500">
                  Nhập địa chỉ nhận hàng chính xác
                </p>
              </div>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label
                  for="address"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Số nhà, tên đường
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="address"
                  v-model="form.address"
                  type="text"
                  autocomplete="street-address"
                  placeholder="Ví dụ: 12 Nguyễn Văn Bảo"
                  class="checkout-input"
                  :class="{ 'input-error': errors.address }"
                >

                <p
                  v-if="errors.address"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.address }}
                </p>
              </div>

              <div>
                <label
                  for="ward"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Phường/Xã
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="ward"
                  v-model="form.ward"
                  type="text"
                  placeholder="Phường 4"
                  class="checkout-input"
                  :class="{ 'input-error': errors.ward }"
                >

                <p
                  v-if="errors.ward"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.ward }}
                </p>
              </div>

              <div>
                <label
                  for="district"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Quận/Huyện
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="district"
                  v-model="form.district"
                  type="text"
                  placeholder="Quận Gò Vấp"
                  class="checkout-input"
                  :class="{ 'input-error': errors.district }"
                >

                <p
                  v-if="errors.district"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.district }}
                </p>
              </div>

              <div class="sm:col-span-2">
                <label
                  for="city"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Tỉnh/Thành phố
                  <span class="text-red-500">*</span>
                </label>

                <input
                  id="city"
                  v-model="form.city"
                  type="text"
                  placeholder="TP. Hồ Chí Minh"
                  class="checkout-input"
                  :class="{ 'input-error': errors.city }"
                >

                <p
                  v-if="errors.city"
                  class="mt-1.5 text-sm text-red-600"
                >
                  {{ errors.city }}
                </p>
              </div>

              <div class="sm:col-span-2">
                <label
                  for="note"
                  class="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Ghi chú giao hàng
                </label>

                <textarea
                  id="note"
                  v-model="form.note"
                  rows="4"
                  placeholder="Ví dụ: Gọi trước khi giao hàng..."
                  class="checkout-input resize-none"
                />
              </div>
            </div>
          </section>

          <section
            class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div class="mb-6 flex items-center gap-3">
              <div
                class="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 text-green-600"
              >
                <CreditCard :size="21" />
              </div>

              <div>
                <h2 class="font-bold text-slate-900">
                  Phương thức thanh toán
                </h2>

                <p class="text-sm text-slate-500">
                  Chọn cách thanh toán phù hợp
                </p>
              </div>
            </div>

            <div class="space-y-3">
              <label
                class="payment-option"
                :class="{
                  'payment-option-active':
                    form.paymentMethod === 'COD'
                }"
              >
                <input
                  v-model="form.paymentMethod"
                  type="radio"
                  value="COD"
                  class="sr-only"
                >

                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600"
                >
                  <Banknote :size="23" />
                </span>

                <span class="min-w-0 flex-1">
                  <span class="block font-semibold text-slate-900">
                    Thanh toán khi nhận hàng
                  </span>

                  <span class="mt-1 block text-sm text-slate-500">
                    Thanh toán bằng tiền mặt khi nhận sản phẩm
                  </span>
                </span>

                <span
                  v-if="form.paymentMethod === 'COD'"
                  class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white"
                >
                  <Check :size="15" />
                </span>
              </label>

              <label
                class="payment-option"
                :class="{
                  'payment-option-active':
                    form.paymentMethod === 'BANK_TRANSFER'
                }"
              >
                <input
                  v-model="form.paymentMethod"
                  type="radio"
                  value="BANK_TRANSFER"
                  class="sr-only"
                >

                <span
                  class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600"
                >
                  <CreditCard :size="23" />
                </span>

                <span class="min-w-0 flex-1">
                  <span class="block font-semibold text-slate-900">
                    Chuyển khoản ngân hàng
                  </span>

                  <span class="mt-1 block text-sm text-slate-500">
                    Thông tin chuyển khoản sẽ hiển thị sau khi đặt hàng
                  </span>
                </span>

                <span
                  v-if="form.paymentMethod === 'BANK_TRANSFER'"
                  class="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white"
                >
                  <Check :size="15" />
                </span>
              </label>
            </div>
          </section>
        </div>

        <aside>
          <div
            class="sticky top-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <div class="flex items-center justify-between">
              <h2 class="text-lg font-bold text-slate-900">
                Đơn hàng của bạn
              </h2>

              <span class="text-sm text-slate-500">
                {{ cartCount }} sản phẩm
              </span>
            </div>

            <div
              class="my-5 max-h-[360px] space-y-4 overflow-y-auto pr-1"
            >
              <article
                v-for="item in cartItems"
                :key="item.product.id"
                class="flex gap-3"
              >
                <div
                  class="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                >
                  <img
                    v-if="item.product.image"
                    :src="item.product.image"
                    :alt="item.product.name"
                    class="h-full w-full object-contain p-2"
                  >

                  <div
                    v-else
                    class="flex h-full w-full items-center justify-center text-xs text-slate-400"
                  >
                    Không ảnh
                  </div>

                  <span
                    class="absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-slate-900 px-1 text-[10px] font-bold text-white"
                  >
                    {{ item.quantity }}
                  </span>
                </div>

                <div class="min-w-0 flex-1">
                  <h3
                    class="line-clamp-2 text-sm font-semibold text-slate-900"
                  >
                    {{ item.product.name }}
                  </h3>

                  <p class="mt-1 text-xs text-slate-500">
                    {{ item.product.category }}
                  </p>

                  <p class="mt-2 text-sm font-bold text-blue-600">
                    {{
                      formatCurrency(
                        item.product.price * item.quantity
                      )
                    }}
                  </p>
                </div>
              </article>
            </div>

            <div class="space-y-3 border-t border-slate-200 pt-5">
              <div class="flex items-center justify-between text-sm">
                <span class="text-slate-600">
                  Tạm tính
                </span>

                <span class="font-semibold text-slate-900">
                  {{ formatCurrency(cartSubtotal) }}
                </span>
              </div>

              <div class="flex items-center justify-between text-sm">
                <span class="flex items-center gap-2 text-slate-600">
                  <Truck :size="16" />
                  Phí vận chuyển
                </span>

                <span
                  v-if="shippingFee === 0"
                  class="font-semibold text-green-600"
                >
                  Miễn phí
                </span>

                <span
                  v-else
                  class="font-semibold text-slate-900"
                >
                  {{ formatCurrency(shippingFee) }}
                </span>
              </div>

              <div
                class="flex items-center justify-between border-t border-slate-200 pt-4"
              >
                <span class="font-bold text-slate-900">
                  Tổng cộng
                </span>

                <span class="text-2xl font-bold text-rose-700">
                  {{ formatCurrency(orderTotal) }}
                </span>
              </div>
            </div>

            <button
              type="submit"
              :disabled="isSubmitting"
              class="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
            >
              <template v-if="isSubmitting">
                <span
                  class="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white"
                />

                Đang xử lý...
              </template>

              <template v-else>
                <PackageCheck :size="20" />
                Xác nhận đặt hàng
              </template>
            </button>

            <p
              class="mt-4 text-center text-xs leading-5 text-slate-500"
            >
              Bằng việc đặt hàng, bạn đồng ý với các điều khoản
              mua hàng của cửa hàng.
            </p>
          </div>
        </aside>
      </form>
    </section>
  </main>
</template>

<style scoped>
.checkout-input {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  background-color: #ffffff;
  padding: 0.75rem 1rem;
  color: #0f172a;
  outline: none;
  transition: 200ms;
}

.checkout-input::placeholder {
  color: #94a3b8;
}

.checkout-input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 12%);
}

.input-error {
  border-color: #dc2626;
}

.input-error:focus {
  border-color: #dc2626;
  box-shadow: 0 0 0 3px rgb(220 38 38 / 12%);
}

.payment-option {
  display: flex;
  cursor: pointer;
  align-items: center;
  gap: 1rem;
  border: 1px solid #e2e8f0;
  border-radius: 0.875rem;
  padding: 1rem;
  transition: 200ms;
}

.payment-option:hover {
  border-color: #93c5fd;
  background-color: #eff6ff;
}

.payment-option-active {
  border-color: #2563eb;
  background-color: #eff6ff;
  box-shadow: 0 0 0 1px #2563eb;
}
</style>
