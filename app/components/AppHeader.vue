<script setup lang="ts">
import { ShoppingCart, Menu, X, LogOut, LayoutDashboard, Package, Shield } from 'lucide-vue-next'

const adminToken = useCookie('admin_token')
const token = useCookie('auth_token')

const isAdmin = computed(() => !!adminToken.value)

const handleLogout = () => {
  token.value = null
  navigateTo('/login')
}

const handleAdminLogout = () => {
  adminToken.value = null
  navigateTo('/admin/login')
}

const { cartCount, openCart } = useCart()

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-lg">
    <div class="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center gap-2 font-black text-xl text-[#203754] tracking-tight">
        <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-400 text-white flex items-center justify-center font-bold text-base shadow-sm">
          T
        </div>
        <span>TechStore</span>
      </NuxtLink>

      <!-- Desktop nav - Admin mode -->
      <template v-if="isAdmin">
        <nav class="hidden sm:flex items-center gap-1">
          <NuxtLink to="/admin" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
            <LayoutDashboard :size="16" class="inline mr-1.5 -mt-0.5" />
            Dashboard
          </NuxtLink>
          <NuxtLink to="/admin/products" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
            <Package :size="16" class="inline mr-1.5 -mt-0.5" />
            Sản phẩm
          </NuxtLink>
        </nav>
        <div class="hidden sm:flex items-center gap-2">
          <NuxtLink to="/" class="rounded-lg px-3.5 py-2 text-xs font-medium text-slate-400 transition hover:text-slate-600">
            Xem cửa hàng
          </NuxtLink>
          <button type="button" class="flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-700" @click="handleAdminLogout">
            <LogOut :size="15" />
            Đăng xuất
          </button>
        </div>
      </template>

      <!-- Desktop nav - User mode -->
      <template v-else>
        <nav class="hidden sm:flex items-center gap-1">
          <NuxtLink to="/" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Trang chủ</NuxtLink>
          <NuxtLink to="/products" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Sản phẩm</NuxtLink>
          <NuxtLink to="/about" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Giới thiệu</NuxtLink>
        </nav>
        <div class="hidden sm:flex items-center gap-2">
          <button type="button" class="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100" aria-label="Mở giỏ hàng" @click="openCart">
            <ShoppingCart :size="20" />
            <span v-if="cartCount > 0" class="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
              {{ cartCount > 99 ? '99+' : cartCount }}
            </span>
          </button>
          <div v-if="token" class="flex items-center gap-1">
            <NuxtLink to="/profile" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Tài khoản</NuxtLink>
            <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" title="Đăng xuất" @click="handleLogout">
              <LogOut :size="18" />
            </button>
          </div>
          <div v-else class="flex items-center gap-1">
            <NuxtLink to="/login" class="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">Đăng nhập</NuxtLink>
            <NuxtLink to="/register" class="rounded-lg bg-[#203754] px-3.5 py-2 text-sm font-medium text-white transition hover:bg-blue-600">Đăng ký</NuxtLink>
          </div>
        </div>
      </template>

      <!-- Mobile actions -->
      <div class="flex sm:hidden items-center gap-1">
        <template v-if="!isAdmin">
          <button type="button" class="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100" aria-label="Mở giỏ hàng" @click="openCart">
            <ShoppingCart :size="20" />
            <span v-if="cartCount > 0" class="absolute -right-0.5 -top-0.5 flex min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{{ cartCount > 99 ? '99+' : cartCount }}</span>
          </button>
        </template>
        <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-slate-100" aria-label="Mở menu" @click="isMenuOpen = true">
          <Menu :size="20" />
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile overlay + drawer -->
  <Teleport to="body">
    <Transition enter-active-class="transition-opacity duration-200" leave-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-to-class="opacity-0">
      <div v-if="isMenuOpen" class="fixed inset-0 z-50 bg-black/40 sm:hidden" @click="closeMenu" />
    </Transition>
    <Transition enter-active-class="transition-transform duration-300" leave-active-class="transition-transform duration-300" enter-from-class="translate-x-full" leave-to-class="translate-x-full">
      <div v-if="isMenuOpen" class="fixed inset-y-0 right-0 z-50 w-64 border-l border-slate-200 bg-white shadow-xl sm:hidden">
        <div class="flex items-center justify-between px-4 h-14 border-b border-slate-100">
          <span class="text-sm font-semibold text-slate-900">Menu</span>
          <button type="button" class="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100" aria-label="Đóng menu" @click="closeMenu">
            <X :size="18" />
          </button>
        </div>

        <!-- Admin mobile nav -->
        <template v-if="isAdmin">
          <nav class="flex flex-col gap-1 p-4">
            <NuxtLink to="/admin" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 flex items-center gap-3" @click="closeMenu">
              <LayoutDashboard :size="18" /> Dashboard
            </NuxtLink>
            <NuxtLink to="/admin/products" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 flex items-center gap-3" @click="closeMenu">
              <Package :size="18" /> Sản phẩm
            </NuxtLink>
            <hr class="my-2 border-slate-200">
            <NuxtLink to="/" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-100" @click="closeMenu">Xem cửa hàng</NuxtLink>
            <button type="button" class="w-full text-left rounded-xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50" @click="handleAdminLogout; closeMenu()">Đăng xuất</button>
          </nav>
        </template>

        <!-- User mobile nav -->
        <template v-else>
          <nav class="flex flex-col gap-1 p-4">
            <NuxtLink to="/" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100" @click="closeMenu">Trang chủ</NuxtLink>
            <NuxtLink to="/products" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100" @click="closeMenu">Sản phẩm</NuxtLink>
            <NuxtLink to="/about" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100" @click="closeMenu">Giới thiệu</NuxtLink>
            <hr class="my-2 border-slate-200">
            <div v-if="token">
              <NuxtLink to="/profile" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 block" @click="closeMenu">Tài khoản</NuxtLink>
              <button type="button" class="w-full text-left rounded-xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50" @click="handleLogout; closeMenu()">Đăng xuất</button>
            </div>
            <div v-else>
              <NuxtLink to="/login" class="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 block" @click="closeMenu">Đăng nhập</NuxtLink>
              <NuxtLink to="/register" class="rounded-xl px-4 py-3 text-sm font-medium text-blue-600 transition hover:bg-blue-50 block" @click="closeMenu">Đăng ký</NuxtLink>
            </div>
          </nav>
        </template>
      </div>
    </Transition>
  </Teleport>
</template>