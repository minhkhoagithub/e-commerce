<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-slate-200 bg-slate-950">
    <div
      class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div
        class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
      >
        <!-- Brand -->
        <div class="sm:col-span-2 lg:col-span-1">
          <NuxtLink
            to="/"
            class="text-lg font-bold text-white"
          >
            E-COMMERCE
          </NuxtLink>
          <p class="mt-2 text-sm leading-6 text-slate-400">
            Nền tảng mua sắm công nghệ hàng đầu.
            Cam kết chính hãng, giá tốt, giao hàng toàn quốc.
          </p>
        </div>

        <!-- Links -->
        <div>
          <h3
            class="text-xs font-semibold uppercase tracking-wider text-slate-400"
          >
            Danh mục
          </h3>
          <ul class="mt-4 space-y-2">
            <li>
              <NuxtLink
                to="/products"
                class="text-sm text-slate-400 transition hover:text-white"
              >
                Điện thoại
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/products"
                class="text-sm text-slate-400 transition hover:text-white"
              >
                Laptop
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/products"
                class="text-sm text-slate-400 transition hover:text-white"
              >
                Phụ kiện
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/products"
                class="text-sm text-slate-400 transition hover:text-white"
              >
                Đồng hồ thông minh
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Support -->
        <div>
          <h3
            class="text-xs font-semibold uppercase tracking-wider text-slate-400"
          >
            Hỗ trợ
          </h3>
          <ul class="mt-4 space-y-2">
            <li>
              <NuxtLink
                to="/about"
                class="text-sm text-slate-400 transition hover:text-white"
              >
                Giới thiệu
              </NuxtLink>
            </li>
            <li>
              <span
                class="text-sm text-slate-400"
              >
                Chính sách đổi trả
              </span>
            </li>
            <li>
              <span
                class="text-sm text-slate-400"
              >
                Chính sách bảo hành
              </span>
            </li>
            <li>
              <span
                class="text-sm text-slate-400"
              >
                Liên hệ
              </span>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3
            class="text-xs font-semibold uppercase tracking-wider text-slate-400"
          >
            Kết nối
          </h3>
          <ul class="mt-4 space-y-2">
            <li>
              <span class="text-sm text-slate-400">
                Email: support@ecommerce.vn
              </span>
            </li>
            <li>
              <span class="text-sm text-slate-400">
                Hotline: 1900 xxxx
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div
        class="mt-10 border-t border-slate-800 pt-6 text-center"
      >
        <p class="text-xs text-slate-500">
          © {{ currentYear }} E-Commerce. Project thực hành Nuxt.
        </p>
      </div>
    </div>
  </footer>
</template>