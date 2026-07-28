<script lang="ts" setup>
import { ArrowRight, ShoppingCart } from 'lucide-vue-next'
import type { Product } from '#shared/types/product'
import { formatCurrency } from '~/utils/currency'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  addToCart: [product: Product]
}>()
</script>

<template>
  <article
    class="group relative flex flex-col overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
  >
    <!-- Image -->
    <NuxtLink
      :to="`/products/${product.id}`"
      class="relative aspect-[4/3] sm:aspect-square overflow-hidden bg-slate-100"
    >
      <img
        :src="product.image"
        :alt="product.name"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        loading="lazy"
      />

      <!-- Overlay on hover -->
      <div
        class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-sm:hidden"
      />

      <!-- Category badge -->
      <span
        class="absolute left-2 sm:left-3 top-2 sm:top-3 rounded-full bg-white/90 px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-slate-700 shadow-sm backdrop-blur-sm"
      >
        {{ product.category }}
      </span>

      <!-- Stock badge -->
      <span
        v-if="product.quantity > 0"
        class="absolute right-2 sm:right-3 top-2 sm:top-3 rounded-full bg-emerald-500 px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-white shadow-sm"
      >
        Còn hàng
      </span>
      <span
        v-else
        class="absolute right-2 sm:right-3 top-2 sm:top-3 rounded-full bg-rose-500 px-1.5 sm:px-2.5 py-0.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-white shadow-sm"
      >
        Hết hàng
      </span>
    </NuxtLink>

    <!-- Content -->
    <div class="flex flex-1 flex-col p-3 sm:p-5">
      <!-- Name -->
      <NuxtLink
        :to="`/products/${product.id}`"
        class="mb-1"
      >
        <h3
          class="line-clamp-1 text-sm sm:text-base font-semibold text-slate-900 transition-colors hover:text-blue-600"
        >
          {{ product.name }}
        </h3>
      </NuxtLink>

      <!-- Description -->
      <p class="mb-3 sm:mb-4 line-clamp-2 min-h-0 sm:min-h-10 text-xs sm:text-sm leading-5 text-slate-500">
        {{ product.description }}
      </p>

      <!-- Spacer -->
      <div class="mt-auto" />

      <!-- Price -->
      <p class="mb-3 sm:mb-4 text-base sm:text-xl font-bold text-rose-600">
        {{ formatCurrency(product.price) }}
      </p>

      <!-- Actions -->
      <div class="flex items-center gap-2">
        <button
          type="button"
          class="flex-1 flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-slate-900 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white transition-all hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-200"
          @click="emit('addToCart', product)"
        >
          <ShoppingCart :size="16" />
          <span class="sm:hidden">Giỏ</span>
          <span class="hidden sm:inline">Thêm vào giỏ</span>
        </button>

        <NuxtLink
          :to="`/products/${product.id}`"
          class="flex items-center justify-center rounded-xl border border-slate-300 p-2 sm:px-3 sm:py-2.5 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <ArrowRight :size="16" />
        </NuxtLink>
      </div>
    </div>
  </article>
</template>