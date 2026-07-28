<template>
  <header class="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 transition-all">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <!-- Logo Brand -->
      <NuxtLink to="/" class="flex items-center gap-2 font-black text-xl text-[#203754] tracking-tight">
        <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center font-bold text-base shadow-sm">
          T
        </div>
        <span>TechStore</span>
      </NuxtLink>

      <!-- Navigation Links -->
      <nav class="hidden md:flex items-center gap-1 font-semibold text-xs text-slate-600">
        <NuxtLink to="/" class="px-3.5 py-2 rounded-xl hover:text-blue-600 hover:bg-slate-100 transition-all" active-class="bg-blue-50 text-blue-600 font-bold">
          Trang chủ
        </NuxtLink>
        <NuxtLink to="/products" class="px-3.5 py-2 rounded-xl hover:text-blue-600 hover:bg-slate-100 transition-all" active-class="bg-blue-50 text-blue-600 font-bold">
          Sản phẩm
        </NuxtLink>
        <NuxtLink to="/about" class="px-3.5 py-2 rounded-xl hover:text-blue-600 hover:bg-slate-100 transition-all" active-class="bg-blue-50 text-blue-600 font-bold">
          Giới thiệu
        </NuxtLink>
      </nav>

      <!-- Right Auth Section -->
      <div class="flex items-center gap-2">
        <!-- 🟢 KHI ĐÃ ĐĂNG NHẬP (AUTHENTICATED) -->
        <div v-if="token" class="flex items-center gap-2">
          <NuxtLink to="/profile" class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-800 hover:text-blue-600 font-bold text-xs transition-colors">
            <div class="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black">
              A
            </div>
            <span>Tài khoản</span>
          </NuxtLink>

          <button
            title="Đăng xuất"
            class="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
            @click="handleLogout"
          >
            <LogOut class="w-4 h-4" />
          </button>
        </div>

        <!-- ⚪ KHI CHƯA ĐĂNG NHẬP (UNAUTHENTICATED) -->
        <div v-else class="flex items-center gap-2">
          <NuxtLink
            to="/login"
            class="px-4 py-2 text-xs font-bold text-slate-700 hover:text-blue-600 hover:bg-slate-100 rounded-xl transition-all"
            active-class="bg-slate-100 text-blue-600"
          >
            Đăng nhập
          </NuxtLink>
          
          <NuxtLink
            to="/register"
            class="px-4 py-2 text-xs font-bold text-white bg-[#203754] hover:bg-blue-600 rounded-xl shadow-sm hover:shadow-md transition-all"
            active-class="bg-blue-600"
          >
            Đăng ký
          </NuxtLink>
        </div>
      </div>

    </div>
  </header>
</template>

<script lang="ts" setup>
import { LogOut } from '@lucide/vue'

// Lấy auth token từ Cookie của Nuxt
const token = useCookie('auth_token')

const handleLogout = () => {
  token.value = null // Xóa token
  navigateTo('/login') // Đẩy về trang đăng nhập
}
</script>