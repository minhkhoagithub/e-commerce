<template>
  <div class="min-h-screen bg-slate-50 flex flex-col justify-center items-center py-10 px-4 relative">
    <!-- Back to Home Button -->
    <NuxtLink to="/" class="fixed top-6 left-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white px-4 py-2.5 rounded-full border border-slate-200 shadow-sm transition-all z-30">
      <ArrowLeft class="w-4 h-4" />
      <span>Trở về trang chủ</span>
    </NuxtLink>
    <!-- Ambient Background -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none"></div>

    <!-- Main Register Card -->
    <div class="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
      
      <!-- Left Visual Showcase (Desktop) -->
      <div class="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 p-8 text-white flex-col justify-between relative overflow-hidden">
        <div class="relative z-10">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-indigo-300 border border-white/10">
            <!-- <Sparkles class="w-3.5 h-3.5 text-indigo-400" /> -->
            <span>Tạo Tài Khoản Mới</span>
          </div>
        </div>

        <div class="relative z-10 my-auto py-6 space-y-3">
          <h2 class="text-2xl font-black leading-tight">
            Gia nhập cộng đồng <br />
            <span class="text-indigo-300">TechStore VIP</span>
          </h2>
          <p class="text-xs text-slate-300 leading-relaxed">
            Tạo tài khoản chỉ trong 1 phút để nhận voucher giảm giá 15% cho đơn hàng đầu tiên.
          </p>
        </div>

        <div class="relative z-10 pt-4 border-t border-white/10 flex items-center gap-3">
          <div class="w-7 h-7 rounded-lg bg-indigo-500/30 flex items-center justify-center text-indigo-300">
            <ShieldCheck class="w-4 h-4" />
          </div>
          <div>
            <div class="text-xs font-bold text-white">Bảo mật thông tin 100%</div>
            <div class="text-[10px] text-indigo-300">Cam kết bảo vệ dữ liệu cá nhân</div>
          </div>
        </div>
      </div>

      <!-- Right Form Area -->
      <div class="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
        <!-- Form Header -->
        <div class="mb-6">
          <h1 class="text-2xl font-extrabold text-slate-800">Đăng Ký</h1>
          <p class="text-xs text-slate-500 mt-1">
            Đã có tài khoản?
            <NuxtLink to="/login" class="font-bold text-blue-600 hover:underline">
              Đăng nhập ngay
            </NuxtLink>
          </p>
        </div>

        <!-- Register Form -->
        <form class="space-y-3.5" @submit.prevent="handleRegister">
          <!-- Full Name -->
          <div class="space-y-1">
            <label for="name" class="block text-xs font-bold uppercase text-slate-600">Họ và tên</label>
            <div class="relative flex items-center">
              <User class="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="name"
                v-model="name"
                type="text"
                required
                class="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                placeholder="Nguyễn Văn A"
              />
            </div>
          </div>

          <!-- Email -->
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
                placeholder="nguyenvana@gmail.com"
              />
            </div>
          </div>

          <!-- Password -->
          <div class="space-y-1">
            <label for="password" class="block text-xs font-bold uppercase text-slate-600">Mật khẩu</label>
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

          <!-- Password Confirm -->
          <div class="space-y-1">
            <label for="passwordConfirm" class="block text-xs font-bold uppercase text-slate-600">Xác nhận mật khẩu</label>
            <div class="relative flex items-center">
              <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                id="passwordConfirm"
                v-model="passwordConfirm"
                :type="showPassword ? 'text' : 'password'"
                required
                class="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                placeholder="••••••••"
              />
            </div>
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
            class="w-full py-3 px-6 rounded-xl text-white bg-slate-900 hover:bg-blue-600 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer mt-2"
          >
            <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
            <UserPlus v-else class="w-4 h-4" />
            <span>{{ loading ? 'Đang tạo tài khoản...' : 'Đăng ký ngay' }}</span>
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { User, Mail, Lock, Eye, EyeOff, UserPlus, Sparkles, ShieldCheck, AlertCircle, Loader2, ArrowLeft } from '@lucide/vue'
import { ref } from 'vue'

// Tắt Layout mặc định (ẩn Header & Footer)
definePageMeta({
  layout: false
})

const name = ref('')
const email = ref('')
const password = ref('')
const passwordConfirm = ref('')
const showPassword = ref(false)
const errorMessage = ref('')
const loading = ref(false)

const handleRegister = async () => {
  errorMessage.value = ''

  if (password.value !== passwordConfirm.value) {
    errorMessage.value = 'Mật khẩu xác nhận không trùng khớp!'
    return
  }

  loading.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1000))
    await navigateTo('/login')
  } catch (error: any) {
    errorMessage.value = error.data?.message || 'Đăng ký thất bại!'
  } finally {
    loading.value = false
  }
}
</script>
