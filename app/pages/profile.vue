<template>
  <div class="py-8 space-y-8">
    <!-- Top Account Banner -->
    <div class="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
      <div class="flex items-center gap-4">
        <!-- Avatar with Badge -->
        <div class="relative">
          <div class="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl font-bold shadow-md">
            NV
          </div>
          <div class="absolute -bottom-1 -right-1 bg-amber-400 text-slate-950 p-1 rounded-full text-[10px] font-black border-2 border-white" title="Thành viên VIP">
            ★
          </div>
        </div>

        <div>
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-bold text-slate-900">Nguyễn Văn A</h1>
            <span class="px-2 py-0.5 bg-amber-50 text-amber-700 text-[11px] font-bold rounded-md border border-amber-200">VIP Gold</span>
          </div>
          <p class="text-xs text-slate-500 mt-0.5">nguyenvana@gmail.com • 0901 234 567</p>
        </div>
      </div>

      <!-- Quick Action Buttons -->
      <div class="flex items-center gap-3 w-full md:w-auto justify-end">
        <button
          class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer"
          @click="activeTab = 'settings'"
        >
          <Settings class="w-3.5 h-3.5" />
          <span>Cài đặt tài khoản</span>
        </button>
        <button
          class="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold rounded-xl transition-all flex items-center gap-2 cursor-pointer"
          @click="handleLogout"
        >
          <LogOut class="w-3.5 h-3.5" />
          <span>Đăng xuất</span>
        </button>
      </div>
    </div>

    <!-- Main Content Area: Sidebar + Content -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      <!-- Left Sidebar Navigation Tabs -->
      <div class="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 p-3 shadow-sm space-y-1">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
          :class="activeTab === tab.id ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'"
          @click="activeTab = tab.id"
        >
          <div class="flex items-center gap-2.5">
            <component :is="tab.icon" class="w-4 h-4" />
            <span>{{ tab.name }}</span>
          </div>
          <span v-if="tab.badge" class="px-2 py-0.5 text-[10px] rounded-full font-extrabold" :class="activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-blue-100 text-blue-700'">
            {{ tab.badge }}
          </span>
        </button>
      </div>

      <!-- Right Main Content Panel -->
      <div class="lg:col-span-9 space-y-6">

        <!-- TAB 1: ĐƠN HÀNG CỦA TÔI -->
        <div v-if="activeTab === 'orders'" class="space-y-4">
          <!-- Filter status bar -->
          <div class="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-semibold text-slate-500">
            <button
              v-for="filter in orderFilters"
              :key="filter"
              class="px-3.5 py-2 rounded-xl transition-all cursor-pointer whitespace-nowrap"
              :class="activeOrderFilter === filter ? 'bg-slate-900 text-white font-bold' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'"
              @click="activeOrderFilter = filter"
            >
              {{ filter }}
            </button>
          </div>

          <!-- Orders List -->
          <div class="space-y-4">
            <div
              v-for="order in filteredOrders"
              :key="order.id"
              class="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden hover:border-slate-300 transition-all"
            >
              <!-- Order Header -->
              <div class="p-4 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div class="flex items-center gap-3">
                  <span class="font-bold text-slate-900">#{{ order.id }}</span>
                  <span class="text-slate-400">•</span>
                  <span class="text-slate-500">{{ order.date }}</span>
                </div>
                <div class="flex items-center gap-2">
                  <span
                    class="px-2.5 py-1 rounded-md text-[11px] font-bold"
                    :class="getStatusStyle(order.status)"
                  >
                    {{ order.status }}
                  </span>
                </div>
              </div>

              <!-- Order Items Preview -->
              <div class="p-4 space-y-3">
                <div v-for="item in order.items" :key="item.name" class="flex items-center justify-between gap-4 text-xs">
                  <div class="flex items-center gap-3">
                    <img :src="item.image" :alt="item.name" class="w-12 h-12 rounded-xl object-cover border border-slate-100 bg-slate-50" />
                    <div>
                      <div class="font-bold text-slate-800">{{ item.name }}</div>
                      <div class="text-slate-400 mt-0.5">Số lượng: x{{ item.quantity }}</div>
                    </div>
                  </div>
                  <div class="font-bold text-slate-900">{{ item.price.toLocaleString('vi-VN') }}đ</div>
                </div>
              </div>

              <!-- Order Footer Total & Actions -->
              <div class="p-4 bg-slate-50/30 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <span class="text-slate-500">Tổng thanh toán: </span>
                  <span class="text-sm font-black text-blue-600 ml-1">{{ order.total.toLocaleString('vi-VN') }}đ</span>
                </div>
                <div class="flex items-center gap-2">
                  <button class="px-3.5 py-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold rounded-xl transition-all cursor-pointer">
                    Chi tiết đơn hàng
                  </button>
                  <button v-if="order.status === 'Đang giao'" class="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-sm cursor-pointer">
                    Theo dõi vạn chuyển
                  </button>
                  <button v-else-if="order.status === 'Đã giao'" class="px-3.5 py-2 bg-slate-900 hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-sm cursor-pointer">
                    Mua lại
                  </button>
                </div>
              </div>
            </div>

            <!-- Empty State -->
            <div v-if="filteredOrders.length === 0" class="bg-white rounded-2xl border border-slate-200/80 p-12 text-center">
              <Package class="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <div class="text-sm font-bold text-slate-700">Không có đơn hàng nào</div>
              <p class="text-xs text-slate-400 mt-1">Bạn chưa có đơn hàng nào trong trạng thái này.</p>
            </div>
          </div>
        </div>

        <!-- TAB 2: THÔNG TIN HỒ SƠ -->
        <div v-else-if="activeTab === 'profile'" class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <h2 class="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Thông Tin Cá Nhân</h2>
          <form class="space-y-4 max-w-lg" @submit.prevent="saveProfile">
            <div class="space-y-1">
              <label class="block text-xs font-bold text-slate-700">Họ và tên</label>
              <input v-model="profileForm.name" type="text" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <div class="space-y-1">
              <label class="block text-xs font-bold text-slate-700">Email</label>
              <input v-model="profileForm.email" type="email" disabled class="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-500 cursor-not-allowed" />
            </div>

            <div class="space-y-1">
              <label class="block text-xs font-bold text-slate-700">Số điện thoại</label>
              <input v-model="profileForm.phone" type="text" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>

            <button type="submit" class="px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer">
              Lưu thay đổi
            </button>
          </form>
        </div>

        <!-- TAB 3: ĐỊA CHỈ -->
        <div v-else-if="activeTab === 'addresses'" class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 class="text-base font-bold text-slate-900">Sổ Địa Chỉ</h2>
            <button class="px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 font-bold text-xs rounded-xl transition-all cursor-pointer">
              + Thêm địa chỉ mới
            </button>
          </div>
          <div class="p-4 border border-slate-200 rounded-xl bg-slate-50/50 space-y-1 text-xs">
            <div class="flex items-center gap-2">
              <span class="font-bold text-slate-900">Nguyễn Văn A</span>
              <span class="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded">Mặc định</span>
            </div>
            <div class="text-slate-500">0901 234 567</div>
            <div class="text-slate-600 pt-1">Số 123 Đường Lê Lợi, Phường Bến Thành, Quận 1, TP. Hồ Chí Minh</div>
          </div>
        </div>

        <!-- TAB 4: ĐỔI MẬT KHẨU / CÀI ĐẶT -->
        <div v-else-if="activeTab === 'settings'" class="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-sm space-y-6">
          <h2 class="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Đổi Mật Khẩu</h2>
          <form class="space-y-4 max-w-lg" @submit.prevent>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-slate-700">Mật khẩu hiện tại</label>
              <input type="password" placeholder="••••••••" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <div class="space-y-1">
              <label class="block text-xs font-bold text-slate-700">Mật khẩu mới</label>
              <input type="password" placeholder="••••••••" class="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button type="submit" class="px-5 py-2.5 bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer">
              Cập nhật mật khẩu
            </button>
          </form>
        </div>

      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Package, User, MapPin, Settings, LogOut } from '@lucide/vue'
import { ref, computed } from 'vue'

const activeTab = ref('orders')
const activeOrderFilter = ref('Tất cả')

const tabs = [
  { id: 'orders', name: 'Đơn hàng của tôi', icon: Package, badge: '2' },
  { id: 'profile', name: 'Thông tin cá nhân', icon: User },
  { id: 'addresses', name: 'Sổ địa chỉ', icon: MapPin },
  { id: 'settings', name: 'Đổi mật khẩu', icon: Settings },
]

const orderFilters = ['Tất cả', 'Đang giao', 'Đã giao', 'Đã hủy']

const profileForm = ref({
  name: 'Nguyễn Văn A',
  email: 'nguyenvana@gmail.com',
  phone: '0901234567',
})

const orders = ref([
  {
    id: 'ORD-2026-882',
    date: '28/07/2026',
    status: 'Đang giao',
    total: 24990000,
    items: [
      {
        name: 'iPhone 15 Pro Max 256GB - Titan Tự Nhiên',
        price: 24990000,
        quantity: 1,
        image: 'https://fdn.gsmarena.com/imgroot/news/23/09/apple-iphone-15-series-camera-detail/-1039/gsmarena_001.jpg'
      }
    ]
  },
  {
    id: 'ORD-2026-761',
    date: '15/06/2026',
    status: 'Đã giao',
    total: 5490000,
    items: [
      {
        name: 'Tai nghe Apple AirPods Pro 2 MagSafe',
        price: 5490000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop'
      }
    ]
  }
])

const filteredOrders = computed(() => {
  if (activeOrderFilter.value === 'Tất cả') return orders.value
  return orders.value.filter(o => o.status === activeOrderFilter.value)
})

const getStatusStyle = (status: string) => {
  switch (status) {
    case 'Đang giao': return 'bg-blue-50 text-blue-700 border border-blue-200'
    case 'Đã giao': return 'bg-emerald-50 text-emerald-700 border border-emerald-200'
    case 'Đã hủy': return 'bg-rose-50 text-rose-700 border border-rose-200'
    default: return 'bg-slate-100 text-slate-700'
  }
}

const saveProfile = () => {
  alert('Đã cập nhật thông tin cá nhân!')
}

const handleLogout = () => {
  const token = useCookie('auth_token')
  token.value = null
  navigateTo('/login')
}
</script>
