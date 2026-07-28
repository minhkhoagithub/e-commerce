<template>
  <div
    v-if="product"
    class="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
  >
    <!-- Container Hình ảnh -->
    <div class="relative w-full h-52 bg-slate-50 overflow-hidden flex-shrink-0">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
      />

      <!-- Gradient overlay luôn show từ dưới -->
      <div class="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      <!-- Badge danh mục (trên trái) -->
      <span class="absolute top-3 left-3 text-[11px] font-bold text-blue-700 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full shadow-sm border border-blue-100">
        {{ product.category }}
      </span>

      <!-- Badge tồn kho (trên phải) -->
      <span
        class="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm backdrop-blur-sm"
        :class="product.quantity > 0 ? 'bg-emerald-500/90 text-white' : 'bg-rose-500/90 text-white'"
      >
        {{ product.quantity > 0 ? `Còn ${product.quantity}` : 'Hết hàng' }}
      </span>

      <!-- HOVER OVERLAY: Slide up từ dưới khi hover -->
      <div class="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out p-3">
        <button
          class="w-full py-2.5 bg-[#203754] hover:bg-blue-600 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg transition-colors"
          :disabled="product.quantity === 0"
          :class="product.quantity === 0 ? 'opacity-60 cursor-not-allowed' : ''"
        >
          <ShoppingCart class="w-4 h-4" />
          <span>{{ product.quantity > 0 ? 'Thêm vào giỏ hàng' : 'Hết hàng' }}</span>
        </button>
      </div>
    </div>

    <!-- Nội dung phía dưới ảnh -->
    <div class="p-4 flex flex-col flex-1 justify-between">
      <div>
        <!-- Rating stars (static demo) -->
        <div class="flex items-center gap-1 mb-2">
          <Star v-for="i in 5" :key="i" class="w-3.5 h-3.5" :class="i <= 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200'" />
          <span class="text-[11px] text-slate-400 ml-1">(4.8)</span>
        </div>

        <!-- Tên sản phẩm -->
        <h3 class="font-bold text-slate-800 text-sm group-hover:text-blue-600 transition-colors line-clamp-1">
          {{ product.name }}
        </h3>

        <!-- Mô tả -->
        <p class="text-slate-400 text-xs line-clamp-2 mt-1 leading-relaxed">
          {{ product.description }}
        </p>
      </div>

      <!-- Giá & Nút chi tiết -->
      <div class="flex justify-between items-center mt-4 pt-3 border-t border-slate-100">
        <div>
          <span class="text-[10px] text-slate-400 uppercase tracking-wider font-medium block">Giá bán</span>
          <span class="text-base font-extrabold text-[#203754]">
            {{ product.price ? product.price.toLocaleString('vi-VN') : 0 }}đ
          </span>
        </div>

        <NuxtLink
          :to="`/products/${product.id}`"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-[#203754] text-slate-600 hover:text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-sm group/btn"
        >
          <span>Chi tiết</span>
          <ArrowRight class="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ArrowRight, Star, ShoppingCart } from '@lucide/vue'
import type { Product } from '~~/shared/types/product'

defineProps<{
  product: Product
}>()
</script>