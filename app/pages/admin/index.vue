<script setup lang="ts">
import { Package, ShoppingBag, Users, TrendingUp } from 'lucide-vue-next'
import type { Product } from '#shared/types/product'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Dashboard | Admin'
})

const adminToken = useCookie('admin_token')

if (!adminToken.value) {
  await navigateTo('/admin/login')
}

const { data: products } = await useFetch<Product[]>('/api/products', {
  default: () => []
})

const totalProducts = computed(() => products.value.length)
const totalStock = computed(() => products.value.reduce((sum, p) => sum + p.quantity, 0))
const avgPrice = computed(() => {
  if (!products.value.length) return 0
  return Math.round(products.value.reduce((sum, p) => sum + p.price, 0) / products.value.length)
})

const stats = computed(() => [
  { icon: Package, label: 'Tổng sản phẩm', value: totalProducts.value, color: 'bg-blue-600' },
  { icon: ShoppingBag, label: 'Tồn kho', value: totalStock.value, color: 'bg-emerald-600' },
  { icon: TrendingUp, label: 'Giá trung bình', value: avgPrice.value.toLocaleString('vi-VN') + 'đ', color: 'bg-purple-600' },
  { icon: Users, label: 'Số danh mục', value: new Set(products.value.map(p => p.category)).size, color: 'bg-amber-600' }
])
</script>

<template>
  <main class="min-h-screen bg-slate-50">
    <section class="bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold text-white sm:text-3xl">Dashboard</h1>
        <p class="mt-1 text-slate-400">Tổng quan cửa hàng</p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- Stats -->
      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <div v-for="s in stats" :key="s.label" class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div class="flex items-center gap-4">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl text-white" :class="s.color">
              <component :is="s.icon" :size="22" />
            </div>
            <div>
              <p class="text-2xl font-bold text-slate-900">{{ s.value }}</p>
              <p class="text-xs text-slate-500">{{ s.label }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick actions -->
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 class="text-lg font-bold text-slate-900 mb-4">Truy cập nhanh</h2>
        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <NuxtLink to="/admin/products" class="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-blue-300 hover:bg-blue-50">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Package :size="20" />
            </div>
            <div>
              <p class="font-semibold text-slate-900">Quản lý sản phẩm</p>
              <p class="text-xs text-slate-500">Thêm, sửa, xóa sản phẩm</p>
            </div>
          </NuxtLink>
          <NuxtLink to="/" class="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-emerald-300 hover:bg-emerald-50">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
              <ShoppingBag :size="20" />
            </div>
            <div>
              <p class="font-semibold text-slate-900">Xem cửa hàng</p>
              <p class="text-xs text-slate-500">Giao diện người dùng</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>