<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-10 px-4 relative">
    <!-- Back to Home Button -->
    <NuxtLink to="/" class="fixed top-6 left-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white px-4 py-2.5 rounded-full border border-slate-200 shadow-sm transition-all z-30">
      <ArrowLeft class="w-4 h-4" />
      <span>Trở về trang chủ</span>
    </NuxtLink>
    <!-- Ambient Background -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Main Login Card -->
    <div class="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
      
      <!-- Left Visual Showcase (Desktop) -->
      <div class="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 p-8 text-white flex-col justify-between relative overflow-hidden">
        <div class="relative z-10">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-cyan-300 border border-white/10">
            <!-- <Sparkles class="w-3.5 h-3.5 text-cyan-400" /> -->
            <span>TechStore Member</span>
          </div>
        </div>

        <div class="relative z-10 my-auto py-6 space-y-3">
          <h2 class="text-2xl font-black leading-tight">
            Khám phá thế giới <br />
            <span class="text-cyan-300">Công Nghệ Đột Phá</span>
          </h2>
          <p class="text-xs text-slate-300 leading-relaxed">
            Đăng nhập để nhận các ưu đãi độc quyền, theo dõi đơn hàng và trải nghiệm mua sắm nhanh chóng.
          </p>
        </div>

        <div class="relative z-10 pt-4 border-t border-white/10 flex items-center gap-3">
          <div class="flex -space-x-2">
            <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" class="w-7 h-7 rounded-full border-2 border-slate-900 object-cover" />
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" class="w-7 h-7 rounded-full border-2 border-slate-900 object-cover" />
          </div>
          <div>
            <div class="text-xs font-bold text-white">50.000+ Thành viên</div>
            <div class="text-[10px] text-cyan-300">Tin dùng & Đánh giá 5★</div>
          </div>
        </div>
      </div>

      <!-- Right Form Area -->
      <div class="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
        <!-- Form Header -->
        <div class="mb-6">
          <h1 class="text-2xl font-extrabold text-slate-800">Đăng Nhập</h1>
          <p class="text-xs text-slate-500 mt-1">
            Chào mừng quay trở lại! Chưa có tài khoản?
            <NuxtLink to="/register" class="font-bold text-blue-600 hover:underline">
              Đăng ký ngay
            </NuxtLink>
          </p>
        </div>

        <!-- Login Form -->
        <form class="space-y-4" @submit.prevent="handleLogin">
          <!-- Email Input -->
          <div class="space-y-1">
            <label for="email" class="block text-xs font-bold uppercase text-slate-600">Email</label>
            <div class="relative flex items-center">
              <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="email"
                v-model="email"
                type="email"
                required
                class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                placeholder="admin@gmail.com"
              />
            </div>
          </div>

          <!-- Password Input -->
          <div class="space-y-1">
            <div class="flex items-center justify-between">
              <label for="password" class="block text-xs font-bold uppercase text-slate-600">Mật khẩu</label>
              <a href="#" class="text-xs font-semibold text-blue-600 hover:underline">Quên mật khẩu?</a>
            </div>
            <div class="relative flex items-center">
              <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                placeholder="••••••••"
              />
              <button
                type="button"
                class="absolute right-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                @click="showPassword = !showPassword"
              >
                <Eye v-if="!showPassword" class="w-4 h-4" />
                <EyeOff v-else class="w-4 h-4" />
              </button>
            </div>
          </div>

          <!-- Remember me -->
          <div class="flex items-center text-xs">
            <label class="flex items-center gap-2 cursor-pointer text-slate-600 font-medium">
              <input type="checkbox" class="w-4 h-4 text-blue-600 rounded border-slate-300" />
              <span>Ghi nhớ đăng nhập</span>
            </label>
          </div>

          <!-- Error Alert Banner -->
          <div v-if="errorMessage" class="p-3 bg-rose-50 border border-rose-200 rounded-xl flex items-center gap-2 text-xs text-rose-600 font-semibold">
            <AlertCircle class="w-4 h-4 flex-shrink-0" />
            <span>{{ errorMessage }}</span>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-3 px-6 rounded-xl text-white bg-slate-900 hover:bg-blue-600 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
          >
            <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
            <LogIn v-else class="w-4 h-4" />
            <span>{{ loading ? 'Đang xử lý...' : 'Đăng nhập' }}</span>
          </button>
        </form>

        <!-- Mock Demo Helper Info -->
        <div class="mt-5 p-3 bg-blue-50 border border-blue-100 rounded-xl text-[11px] text-slate-600 flex items-center justify-between">
          <span> <b>Tài khoản test:</b> email <code>admin@gmail.com</code> | pass <code>123</code></span>
          <button @click="fillMockData" class="text-blue-600 font-bold hover:underline cursor-pointer">Thử ngay</button>
        </div>

        <div class="mt-3 text-center">
          <NuxtLink to="/admin/login" class="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600 transition">
            <Shield :size="14" />
            Đăng nhập với quyền Admin
          </NuxtLink>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Mail, Lock, Eye, EyeOff, LogIn, Sparkles, AlertCircle, Loader2, ArrowLeft, Shield } from '@lucide/vue'
import { ref } from 'vue'

// Tắt Layout mặc định (ẩn Header & Footer)
definePageMeta({
  layout: false
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMessage = ref('')
const loading = ref(false)

const fillMockData = () => {
  email.value = 'admin@gmail.com'
  password.value = '123'
}

const handleLogin = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    const response = await $fetch('/api/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })

    const authCookie = useCookie('auth_token')
    authCookie.value = response.token

    await navigateTo('/')
  } catch (error: any) {
    console.error('Lỗi đăng nhập:', error)
    errorMessage.value = error.data?.statusMessage || error.data?.message || 'Đăng nhập thất bại!'
  } finally {
    loading.value = false
  }
}
</script>
