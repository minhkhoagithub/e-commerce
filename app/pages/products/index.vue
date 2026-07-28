<script setup lang="ts">
import { Search, X, Smartphone, Laptop, Headphones, Watch, Package } from 'lucide-vue-next'
import type { Product } from '#shared/types/product'
import ProductCard from '~/components/products/ProductCard.vue'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Danh sách sản phẩm | E-Commerce',
  description:
    'Khám phá danh sách sản phẩm nổi bật, tìm kiếm và sắp xếp sản phẩm dễ dàng.'
})

const { addToCart } = useCart()

const searchKey = ref('')
const sortOption = ref('default')
const selectedCategory = ref('')

const {
  data: products,
  status,
  error,
  refresh
} = await useFetch<Product[]>('/api/products', {
  default: () => []
})

const categories = computed(() => {
  const cats = [...new Set(products.value.map(p => p.category))]
  return cats
})

const categoryIcons: Record<string, Component> = {
  'Điện thoại': Smartphone,
  'Laptop': Laptop,
  'Phụ kiện': Headphones,
  'Đồng hồ thông minh': Watch
}

const filteredProducts = computed(() => {
  let result = [...products.value]

  if (selectedCategory.value) {
    result = result.filter(p => p.category === selectedCategory.value)
  }

  const keyword = searchKey.value.trim().toLowerCase()
  if (keyword) {
    result = result.filter(product =>
      product.name.toLowerCase().includes(keyword)
    )
  }

  switch (sortOption.value) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break

    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break

    case 'name-asc':
      result.sort((a, b) =>
        a.name.localeCompare(b.name, 'vi')
      )
      break

    case 'name-desc':
      result.sort((a, b) =>
        b.name.localeCompare(a.name, 'vi')
      )
      break
  }

  return result
})

const hasActiveFilters = computed(() => {
  return (
    searchKey.value.trim() !== '' ||
    sortOption.value !== 'default' ||
    selectedCategory.value !== ''
  )
})

function clearFilters() {
  searchKey.value = ''
  sortOption.value = 'default'
  selectedCategory.value = ''
}

function handleAddToCart(product: Product) {
  addToCart(product)
}
</script>

<template>
  <main class="min-h-screen bg-slate-50">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-slate-950">
      <!-- Grid pattern -->
      <svg
        class="absolute inset-0 h-full w-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="white"
              stroke-width="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <!-- Glow orbs -->
      <div
        class="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl"
      />
      <div
        class="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl"
      />

      <div
        class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div class="max-w-2xl">
          <p
            class="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-300"
          >
            <span
              class="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            Tech Store
          </p>

          <h1
            class="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Sản phẩm
            <span
              class="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
            >
              công nghệ
            </span>
          </h1>

          <p
            class="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base"
          >
            Khám phá bộ sưu tập thiết bị công nghệ mới nhất
            với giá ưu đãi và chế độ bảo hành chính hãng.
          </p>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section
      class="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <!-- Filter bar -->
      <div
        class="relative -mt-8 mb-10 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-lg shadow-slate-200/50 backdrop-blur-xl sm:p-5"
      >
        <div class="grid gap-3 sm:grid-cols-[1fr_220px] sm:gap-4">
          <!-- Search -->
          <div>
            <label
              for="search"
              class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
            >
              Tìm kiếm
            </label>
            <div class="relative">
              <Search
                :size="17"
                class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                id="search"
                v-model="searchKey"
                type="text"
                placeholder="Nhập tên sản phẩm..."
                class="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-10 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
              <button
                v-if="searchKey"
                type="button"
                aria-label="Xóa tìm kiếm"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                @click="searchKey = ''"
              >
                <X :size="16" />
              </button>
            </div>
          </div>

          <!-- Sort -->
          <div>
            <label
              for="sort"
              class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500"
            >
              Sắp xếp
            </label>
            <select
              id="sort"
              v-model="sortOption"
              class="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá thấp → cao</option>
              <option value="price-desc">Giá cao → thấp</option>
              <option value="name-asc">Tên A → Z</option>
              <option value="name-desc">Tên Z → A</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Category filter -->
      <div class="-mt-6 mb-8 flex flex-wrap items-center gap-2">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition"
          :class="selectedCategory === ''
            ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
            : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:bg-slate-50'"
          @click="selectedCategory = ''"
        >
          <Package :size="16" />
          Tất cả
        </button>

        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition"
          :class="selectedCategory === cat
            ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
            : 'border-slate-300 bg-white text-slate-600 hover:border-slate-400 hover:bg-slate-50'"
          @click="selectedCategory = cat"
        >
          <component :is="categoryIcons[cat] || Package" :size="16" />
          {{ cat }}
        </button>
      </div>

      <!-- Header row -->
      <div
        class="mb-6 flex items-center justify-between"
      >
        <div>
          <h2 class="text-lg font-bold text-slate-900">
            Tất cả sản phẩm
          </h2>
          <p class="text-sm text-slate-500">
            {{ filteredProducts.length }} sản phẩm
          </p>
        </div>

        <button
          v-if="hasActiveFilters"
          type="button"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-slate-400 hover:bg-slate-50"
          @click="clearFilters"
        >
          <X :size="15" />
          Xóa lọc
        </button>
      </div>

      <!-- Loading skeleton -->
      <div
        v-if="status === 'pending'"
        class="grid gap-3 sm:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <article
          v-for="index in 8"
          :key="index"
          class="overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-sm"
        >
          <div class="aspect-[4/3] sm:aspect-square animate-pulse bg-slate-200" />
          <div class="space-y-2 sm:space-y-3 p-3 sm:p-5">
            <div class="h-2 sm:h-3 w-16 sm:w-20 animate-pulse rounded bg-slate-200" />
            <div class="h-4 sm:h-5 w-3/4 animate-pulse rounded bg-slate-200" />
            <div class="h-3 sm:h-4 w-full animate-pulse rounded bg-slate-200 max-sm:hidden" />
            <div class="h-3 sm:h-4 w-1/2 animate-pulse rounded bg-slate-200 max-sm:hidden" />
            <div class="h-4 sm:h-5 w-20 sm:w-28 animate-pulse rounded bg-slate-200" />
            <div class="h-8 sm:h-10 w-full animate-pulse rounded-xl bg-slate-200" />
          </div>
        </article>
      </div>

      <!-- Error -->
      <div
        v-else-if="error"
        class="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-16 text-center"
      >
        <div
          class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-100"
        >
          <span class="text-2xl font-bold text-rose-500">!</span>
        </div>
        <h2 class="mt-4 text-lg font-bold text-rose-700">
          Không thể tải sản phẩm
        </h2>
        <p class="mx-auto mt-1 max-w-md text-sm text-rose-500">
          {{ error.message }}
        </p>
        <button
          type="button"
          class="mt-5 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
          @click="refresh()"
        >
          Thử lại
        </button>
      </div>

      <!-- Product grid -->
      <div
        v-else-if="filteredProducts.length > 0"
        class="grid gap-3 sm:gap-6 grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @add-to-cart="handleAddToCart"
        />
      </div>

      <!-- Empty -->
      <div
        v-else
        class="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center"
      >
        <div
          class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100"
        >
          <Search
            :size="24"
            class="text-slate-400"
          />
        </div>
        <h2 class="mt-4 text-lg font-bold text-slate-900">
          Không tìm thấy sản phẩm
        </h2>
        <p class="mx-auto mt-1 max-w-md text-sm text-slate-500">
          Không có sản phẩm phù hợp với từ khóa hoặc bộ lọc hiện tại.
        </p>
        <button
          type="button"
          class="mt-5 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          @click="clearFilters"
        >
          Xem tất cả sản phẩm
        </button>
      </div>
    </section>
  </main>
</template>