<script setup lang="ts">
import { Plus, Pencil, Trash2, Search, X } from 'lucide-vue-next'
import type { Product } from '#shared/types/product'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Quản lý sản phẩm | Admin'
})

const searchKey = ref('')
const showModal = ref(false)
const editingProduct = ref<Partial<Product> | null>(null)
const isSubmitting = ref(false)

const {
  data: products,
  status,
  error,
  refresh
} = await useFetch<Product[]>('/api/products', {
  default: () => []
})

const filteredProducts = computed(() => {
  const keyword = searchKey.value.trim().toLowerCase()
  if (!keyword) return products.value
  return products.value.filter(p =>
    p.name.toLowerCase().includes(keyword) ||
    p.category.toLowerCase().includes(keyword)
  )
})

function openAdd() {
  editingProduct.value = {
    name: '', price: 0, quantity: 0, category: '', description: '', image: ''
  }
  showModal.value = true
}

function openEdit(product: Product) {
  editingProduct.value = { ...product }
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingProduct.value = null
}

async function saveProduct() {
  if (!editingProduct.value) return
  isSubmitting.value = true

  try {
    if (editingProduct.value.id) {
      await $fetch('/api/products', {
        method: 'PUT',
        body: editingProduct.value
      })
    } else {
      await $fetch('/api/products', {
        method: 'POST',
        body: editingProduct.value
      })
    }
    closeModal()
    refresh()
  } catch (e) {
    console.error(e)
  } finally {
    isSubmitting.value = false
  }
}

async function deleteProduct(id: number) {
  if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) return

  try {
    await $fetch('/api/products', {
      method: 'DELETE',
      body: { id }
    })
    refresh()
  } catch (e) {
    console.error(e)
  }
}
</script>

<template>
  <main class="min-h-screen bg-slate-50">
    <section class="bg-slate-950">
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 class="text-2xl font-bold text-white sm:text-3xl">
          Quản lý sản phẩm
        </h1>
        <p class="mt-1 text-slate-400">Thêm, sửa, xóa sản phẩm trong cửa hàng</p>
      </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <!-- Toolbar -->
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div class="relative flex-1 max-w-xs">
          <Search :size="17" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            v-model="searchKey"
            type="text"
            placeholder="Tìm kiếm..."
            class="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
          >
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          @click="openAdd"
        >
          <Plus :size="18" />
          Thêm sản phẩm
        </button>
      </div>

      <!-- Loading -->
      <div v-if="status === 'pending'" class="py-20 text-center text-slate-500">
        Đang tải...
      </div>

      <!-- Error -->
      <div v-else-if="error" class="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-12 text-center">
        <p class="text-rose-700 font-semibold">Không thể tải dữ liệu</p>
        <button type="button" class="mt-3 rounded-xl bg-rose-600 px-5 py-2 text-sm font-semibold text-white" @click="refresh()">
          Thử lại
        </button>
      </div>

      <!-- Table -->
      <div v-else class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th class="px-4 py-4 sm:px-6">ID</th>
                <th class="px-4 py-4 sm:px-6">Sản phẩm</th>
                <th class="px-4 py-4 sm:px-6 hidden sm:table-cell">Danh mục</th>
                <th class="px-4 py-4 sm:px-6">Giá</th>
                <th class="px-4 py-4 sm:px-6 text-center">SL</th>
                <th class="px-4 py-4 sm:px-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="p in filteredProducts" :key="p.id" class="transition hover:bg-slate-50">
                <td class="px-4 py-4 sm:px-6 text-slate-400 font-mono text-xs">#{{ p.id }}</td>
                <td class="px-4 py-4 sm:px-6">
                  <div class="flex items-center gap-3">
                    <img :src="p.image" :alt="p.name" class="h-10 w-10 rounded-lg bg-slate-100 object-cover shrink-0" />
                    <span class="font-medium text-slate-900 line-clamp-1">{{ p.name }}</span>
                  </div>
                </td>
                <td class="px-4 py-4 sm:px-6 hidden sm:table-cell text-slate-500">{{ p.category }}</td>
                <td class="px-4 py-4 sm:px-6 font-semibold text-slate-900">{{ p.price.toLocaleString('vi-VN') }}đ</td>
                <td class="px-4 py-4 sm:px-6 text-center">
                  <span
                    class="inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold"
                    :class="p.quantity > 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'"
                  >
                    {{ p.quantity }}
                  </span>
                </td>
                <td class="px-4 py-4 sm:px-6 text-right">
                  <div class="flex items-center justify-end gap-1">
                    <button type="button" class="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-600" title="Sửa" @click="openEdit(p)">
                      <Pencil :size="16" />
                    </button>
                    <button type="button" class="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600" title="Xóa" @click="deleteProduct(p.id)">
                      <Trash2 :size="16" />
                    </button>
                  </div>
                </td>
              </tr>
              <tr v-if="filteredProducts.length === 0">
                <td colspan="6" class="px-6 py-16 text-center text-slate-400">
                  Không tìm thấy sản phẩm nào
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Modal -->
    <Teleport to="body">
      <Transition enter-active-class="transition-opacity duration-200" leave-active-class="transition-opacity duration-200" enter-from-class="opacity-0" leave-to-class="opacity-0">
        <div v-if="showModal" class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" @click.self="closeModal">
          <Transition enter-active-class="transition-all duration-200" leave-active-class="transition-all duration-200" enter-from-class="scale-95 opacity-0" leave-to-class="scale-95 opacity-0">
            <div v-if="showModal" class="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
              <!-- Modal header -->
              <div class="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h2 class="text-lg font-bold text-slate-900">
                  {{ editingProduct?.id ? 'Sửa sản phẩm' : 'Thêm sản phẩm' }}
                </h2>
                <button type="button" class="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600" @click="closeModal">
                  <X :size="20" />
                </button>
              </div>

              <!-- Modal body -->
              <form @submit.prevent="saveProduct" class="px-6 py-5 space-y-4">
                <div>
                  <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Tên sản phẩm</label>
                  <input
                    v-model="editingProduct!.name"
                    type="text"
                    required
                    class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Giá (VNĐ)</label>
                    <input
                      v-model.number="editingProduct!.price"
                      type="number"
                      min="0"
                      required
                      class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Số lượng</label>
                    <input
                      v-model.number="editingProduct!.quantity"
                      type="number"
                      min="0"
                      class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />
                  </div>
                </div>
                <div>
                  <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Danh mục</label>
                  <select
                    v-model="editingProduct!.category"
                    required
                    class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  >
                    <option value="" disabled>Chọn danh mục</option>
                    <option value="Điện thoại">Điện thoại</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Phụ kiện">Phụ kiện</option>
                    <option value="Đồng hồ thông minh">Đồng hồ thông minh</option>
                  </select>
                </div>
                <div>
                  <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Mô tả</label>
                  <textarea
                    v-model="editingProduct!.description"
                    rows="3"
                    class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100 resize-none"
                  />
                </div>
                <div>
                  <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">URL hình ảnh</label>
                  <input
                    v-model="editingProduct!.image"
                    type="url"
                    class="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />
                </div>

                <!-- Actions -->
                <div class="flex items-center justify-end gap-3 pt-2">
                  <button type="button" class="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50" @click="closeModal">
                    Hủy
                  </button>
                  <button
                    type="submit"
                    :disabled="isSubmitting"
                    class="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                  >
                    {{ isSubmitting ? 'Đang lưu...' : editingProduct?.id ? 'Cập nhật' : 'Thêm mới' }}
                  </button>
                </div>
              </form>
            </div>
          </Transition>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>