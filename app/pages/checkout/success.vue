<script setup lang="ts">
import {
  Check,
  PackageCheck,
  ShoppingBag
} from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Đặt hàng thành công | E-Commerce Shop'
})

const route = useRoute()

const orderCode = computed(() => {
  const code = route.query.order

  return typeof code === 'string'
    ? code
    : 'Không xác định'
})
</script>

<template>
  <main
    class="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-12"
  >
    <section
      class="w-full max-w-xl rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm sm:px-10"
    >
      <div
        class="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100"
      >
        <div
          class="flex h-16 w-16 items-center justify-center rounded-full bg-green-600 text-white"
        >
          <Check :size="34" stroke-width="3" />
        </div>
      </div>

      <h1
        class="mt-7 text-3xl font-bold text-slate-900"
      >
        Đặt hàng thành công
      </h1>

      <p class="mt-3 leading-7 text-slate-600">
        Cảm ơn bạn đã mua hàng. Đơn hàng đã được ghi nhận
        và đang chờ xử lý.
      </p>

      <div
        class="mt-7 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5"
      >
        <p class="text-sm text-slate-500">
          Mã đơn hàng
        </p>

        <p
          class="mt-2 text-2xl font-bold tracking-wide text-blue-600"
        >
          {{ orderCode }}
        </p>
      </div>

      <div
        class="mt-7 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-left"
      >
        <PackageCheck
          :size="22"
          class="mt-0.5 shrink-0 text-blue-600"
        />

        <p class="text-sm leading-6 text-blue-800">
          Cửa hàng sẽ liên hệ với bạn để xác nhận thông tin
          trước khi giao hàng.
        </p>
      </div>

      <div
        class="mt-8 grid gap-3 sm:grid-cols-2"
      >
        <NuxtLink
          to="/products"
          class="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          <ShoppingBag :size="19" />
          Tiếp tục mua sắm
        </NuxtLink>

        <NuxtLink
          to="/"
          class="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Về trang chủ
        </NuxtLink>
      </div>
    </section>
  </main>
</template>