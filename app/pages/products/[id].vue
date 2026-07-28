<script setup lang="ts">
  import {
    Heart,
    Minus,
    Plus,
    ShoppingBag,
    Star
  } from 'lucide-vue-next'

  import type { Product } from '#shared/types/product'
  import { formatCurrency } from '~/utils/currency'

  definePageMeta({
    layout: 'default'
  })

  const route = useRoute()

  const productId = computed(() => {
    const id = Number(route.params.id)

    return Number.isInteger(id) && id > 0
      ? id
      : null
  })

  if (!productId.value) {
    throw createError({
      statusCode: 400,
      statusMessage: 'ID sản phẩm không hợp lệ'
    })
  }

  

  const {
    data: product,
    status,
    error,
    refresh
  } = await useFetch<Product>(
    () => `/api/products/${productId.value}`,
    {
      key: `product-${productId.value}`
    }
  )

  const selectedQuantity = ref(1);

  const { addToCart: addProductToCart } = useCart()

  function handleAddToCart() {
    if (!product.value || !isInStock.value) {
      return
    }

    addProductToCart(
      product.value,
      selectedQuantity.value
    )
  }

  const isInStock = computed(() => {
    return (product.value?.quantity ?? 0) > 0
  })

  const totalPrice = computed(() => {
    if (!product.value) {
      return 0
    }

    return product.value.price * selectedQuantity.value
  })

  function increaseQuantity() {
    if (!product.value) {
      return
    }

    if (selectedQuantity.value < product.value.quantity) {
      selectedQuantity.value++
    }
  }

  function decreaseQuantity() {
    if (selectedQuantity.value > 1) {
      selectedQuantity.value--
    }
  }

  // function addToCart() {
  //   if (!product.value || !isInStock.value) {
  //     return
  //   }

  //   console.log('Thêm vào giỏ hàng:', {
  //     product: product.value,
  //     quantity: selectedQuantity.value
  //   })
  // }

  function toggleFavorite() {
    if (!product.value) {
      return
    }

    console.log('Yêu thích:', product.value)
  }

  useSeoMeta({
    title: () =>
      product.value
        ? `${product.value.name} | E-Commerce`
        : 'Chi tiết sản phẩm',

    description: () =>
      product.value?.description ??
      'Thông tin chi tiết sản phẩm'
  })


</script>

<template>
  <main class="min-h-screen bg-gray-50">
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <nav class="mb-8 flex items-center gap-2 text-sm text-gray-500">
        <NuxtLink
          to="/products"
          class="transition hover:text-blue-600"
        >
          Sản phẩm
        </NuxtLink>

        <template v-if="product">
          <span>/</span>

          <span class="line-clamp-1 text-gray-900">
            {{ product.name }}
          </span>
        </template>
      </nav>

      <!-- Loading -->
      <div
        v-if="status === 'pending'"
        class="grid gap-10 lg:grid-cols-2"
      >
        <div
          class="aspect-square animate-pulse rounded-2xl bg-gray-200"
        />

        <div class="space-y-5">
          <div
            class="h-5 w-32 animate-pulse rounded bg-gray-200"
          />

          <div
            class="h-10 w-3/4 animate-pulse rounded bg-gray-200"
          />

          <div
            class="h-6 w-40 animate-pulse rounded bg-gray-200"
          />

          <div
            class="h-20 w-full animate-pulse rounded bg-gray-200"
          />

          <div
            class="h-14 w-full animate-pulse rounded bg-gray-200"
          />
        </div>
      </div>

      <!-- Error -->
      <div
        v-else-if="error"
        class="rounded-2xl border border-red-200 bg-red-50 px-6 py-16 text-center"
      >
        <h1 class="text-2xl font-bold text-red-700">
          Không thể tải sản phẩm
        </h1>

        <p class="mt-3 text-red-600">
          {{
            error.statusCode === 404
              ? 'Sản phẩm này không tồn tại hoặc đã bị xóa.'
              : error.message
          }}
        </p>

        <div class="mt-6 flex justify-center gap-3">
          <NuxtLink
            to="/products"
            class="rounded-lg border border-gray-300 bg-white px-5 py-2.5 font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Quay lại danh sách
          </NuxtLink>

          <button
            type="button"
            class="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white transition hover:bg-red-700"
            @click="refresh()"
          >
            Thử lại
          </button>
        </div>
      </div>

      <!-- Product Detail -->
      <div
        v-else-if="product"
        class="grid gap-10 lg:grid-cols-2 lg:gap-16"
      >
        <!-- Product image -->
        <div>
          <div
            class="group relative aspect-square overflow-hidden rounded-2xl bg-white shadow-sm"
          >
            <img
              v-if="product.image"
              :src="product.image"
              :alt="product.name"
              class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            >

            <div
              v-else
              class="flex h-full items-center justify-center text-sm uppercase tracking-[0.28em] text-gray-400"
            >
              Chưa có ảnh
            </div>

            <span
              v-if="product.quantity <= 0"
              class="absolute left-4 top-4 bg-gray-900 px-4 py-2 text-sm font-semibold uppercase text-white"
            >
              Hết hàng
            </span>

            <button
              type="button"
              aria-label="Thêm vào yêu thích"
              class="absolute right-4 top-4 rounded-full bg-white/90 p-3 shadow-sm backdrop-blur transition hover:scale-105"
              @click="toggleFavorite"
            >
              <Heart :size="20" />
            </button>
          </div>
        </div>

        <!-- Product information -->
        <div class="flex flex-col">
          <p class="text-sm uppercase tracking-[0.22em] text-blue-600">
            {{ product.category }}
          </p>

          <h1 class="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            {{ product.name }}
          </h1>

          <div class="mt-4 flex items-center gap-2">
            <div class="flex text-amber-500">
              <Star
                v-for="star in 5"
                :key="star"
                :size="17"
                fill="currentColor"
              />
            </div>

            <span class="text-sm text-gray-500">
              5.0
            </span>
          </div>

          <p class="mt-6 text-3xl font-bold text-rose-700">
            {{ formatCurrency(product.price) }}
          </p>

          <div class="mt-4">
            <span
              v-if="isInStock"
              class="inline-flex rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700"
            >
              Còn {{ product.quantity }} sản phẩm
            </span>

            <span
              v-else
              class="inline-flex rounded-full bg-red-100 px-3 py-1 text-sm font-semibold text-red-700"
            >
              Hết hàng
            </span>
          </div>

          <div class="my-8 border-t border-gray-200" />

          <div>
            <h2 class="text-lg font-semibold text-gray-900">
              Mô tả sản phẩm
            </h2>

            <p class="mt-3 leading-7 text-gray-600">
              {{ product.description }}
            </p>
          </div>

          <div class="my-8 border-t border-gray-200" />

          <!-- Quantity -->
          <div v-if="isInStock">
            <p class="mb-3 text-sm font-semibold text-gray-900">
              Số lượng
            </p>

            <div
              class="inline-flex items-center overflow-hidden rounded-lg border border-gray-300"
            >
              <button
                type="button"
                aria-label="Giảm số lượng"
                class="p-3 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                :disabled="selectedQuantity <= 1"
                @click="decreaseQuantity"
              >
                <Minus :size="18" />
              </button>

              <span
                class="min-w-14 border-x border-gray-300 px-4 py-3 text-center font-semibold"
              >
                {{ selectedQuantity }}
              </span>

              <button
                type="button"
                aria-label="Tăng số lượng"
                class="p-3 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                :disabled="selectedQuantity >= product.quantity"
                @click="increaseQuantity"
              >
                <Plus :size="18" />
              </button>
            </div>
          </div>

          <div
            v-if="isInStock"
            class="mt-6 rounded-xl bg-gray-100 p-4"
          >
            <div class="flex items-center justify-between">
              <span class="text-gray-600">
                Tổng tiền
              </span>

              <span class="text-xl font-bold text-rose-700">
                {{ formatCurrency(totalPrice) }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              class="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              :disabled="!isInStock"
              @click="handleAddToCart"
            >
              <ShoppingBag :size="20" />

              {{
                isInStock
                  ? 'Thêm vào giỏ hàng'
                  : 'Sản phẩm đã hết hàng'
              }}
            </button>

            <button
              type="button"
              class="flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3.5 font-semibold text-gray-800 transition hover:border-gray-900"
              @click="toggleFavorite"
            >
              <Heart :size="20" />

              Yêu thích
            </button>
          </div>

          <NuxtLink
            to="/products"
            class="mt-6 text-center text-sm font-medium text-blue-600 transition hover:underline"
          >
            ← Tiếp tục xem sản phẩm
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>