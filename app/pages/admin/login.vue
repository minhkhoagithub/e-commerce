<script setup lang="ts">
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle, Loader2, ArrowLeft, Shield } from 'lucide-vue-next'

definePageMeta({
  layout: false
})

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMessage = ref('')
const loading = ref(false)

function fillMockData() {
  email.value = 'admin@gmail.com'
  password.value = 'admin123'
}

async function handleLogin() {
  errorMessage.value = ''
  loading.value = true

  try {
    if (email.value === 'admin@gmail.com' && password.value === 'admin123') {
      const adminToken = useCookie('admin_token')
      adminToken.value = 'admin-' + Date.now()
      await navigateTo('/admin')
    } else {
      errorMessage.value = 'Email hoặc mật khẩu không đúng'
    }
  } catch (e: any) {
    errorMessage.value = 'Đăng nhập thất bại'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 flex flex-col justify-center items-center py-10 px-4 relative">
    <NuxtLink to="/" class="fixed top-6 left-6 inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white bg-slate-900 px-4 py-2.5 rounded-full border border-slate-700 transition-all z-30">
      <ArrowLeft class="w-4 h-4" />
      <span>Quay lại</span>
    </NuxtLink>

    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
      <div class="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />
    </div>

    <div class="w-full max-w-md relative z-10">
      <div class="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <div class="text-center mb-8">
          <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg mb-4">
            <Shield :size="28" class="text-white" />
          </div>
          <h1 class="text-xl font-bold text-white">Admin Panel</h1>
          <p class="mt-1 text-sm text-slate-400">Đăng nhập để quản lý cửa hàng</p>
        </div>

        <form class="space-y-4" @submit.prevent="handleLogin">
          <div class="space-y-1">
            <label for="email" class="block text-xs font-semibold uppercase tracking-wider text-slate-400">Email</label>
            <div class="relative flex items-center">
              <Mail class="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
              <input id="email" v-model="email" type="email" required
                class="w-full pl-10 pr-4 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                placeholder="admin@gmail.com" />
            </div>
          </div>

          <div class="space-y-1">
            <label for="password" class="block text-xs font-semibold uppercase tracking-wider text-slate-400">Mật khẩu</label>
            <div class="relative flex items-center">
              <Lock class="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
              <input id="password" v-model="password" :type="showPassword ? 'text' : 'password'" required
                class="w-full pl-10 pr-10 py-2.5 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20"
                placeholder="••••••••" />
              <button type="button" class="absolute right-3.5 text-slate-500 hover:text-slate-300" @click="showPassword = !showPassword">
                <Eye v-if="!showPassword" class="w-4 h-4" />
                <EyeOff v-else class="w-4 h-4" />
              </button>
            </div>
          </div>

          <div v-if="errorMessage" class="p-3 bg-rose-900/30 border border-rose-800/50 rounded-xl flex items-center gap-2 text-xs text-rose-400 font-semibold">
            <AlertCircle class="w-4 h-4 flex-shrink-0" />
            <span>{{ errorMessage }}</span>
          </div>

          <button type="submit" :disabled="loading"
            class="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70">
            <Loader2 v-if="loading" class="w-4 h-4 animate-spin" />
            <LogIn v-else class="w-4 h-4" />
            <span>{{ loading ? 'Đang xử lý...' : 'Đăng nhập' }}</span>
          </button>
        </form>

        <div class="mt-5 p-3 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-400 flex items-center justify-between">
          <span><b class="text-slate-300">Demo:</b> admin@gmail.com / admin123</span>
          <button @click="fillMockData" class="text-blue-400 font-semibold hover:underline">Điền</button>
        </div>
      </div>
    </div>
  </div>
</template>