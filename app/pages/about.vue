<script setup lang="ts">
import { ShieldCheck, Truck, RotateCcw, HeadphonesIcon } from 'lucide-vue-next'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Giới thiệu | E-Commerce',
  description: 'Tìm hiểu về cửa hàng công nghệ E-Commerce - cam kết chính hãng, giá tốt, bảo hành uy tín.'
})

const values = [
  {
    icon: ShieldCheck,
    title: 'Chính hãng 100%',
    description: 'Cam kết sản phẩm chính hãng từ các thương hiệu uy tín, có đầy đủ hóa đơn và bảo hành.'
  },
  {
    icon: Truck,
    title: 'Giao hàng toàn quốc',
    description: 'Miễn phí giao hàng cho đơn trên 5 triệu. Giao nhanh trong 2-4 giờ tại nội thành.'
  },
  {
    icon: RotateCcw,
    title: 'Đổi trả 30 ngày',
    description: 'Đổi trả miễn phí trong 30 ngày nếu sản phẩm lỗi hoặc không đúng mô tả.'
  },
  {
    icon: HeadphonesIcon,
    title: 'Hỗ trợ 24/7',
    description: 'Đội ngũ tư vấn viên giàu kinh nghiệm sẵn sàng hỗ trợ bạn mọi lúc.'
  }
]
</script>

<template>
  <main class="min-h-screen bg-slate-50">
    <!-- Hero -->
    <section class="relative overflow-hidden bg-slate-950">
      <svg
        class="absolute inset-0 h-full w-full opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="grid-about"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" stroke-width="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-about)" />
      </svg>

      <div class="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      <div class="absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-purple-500/15 blur-3xl" />

      <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <p class="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-800/50 px-3 py-1 text-xs font-medium text-slate-300">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Về chúng tôi
          </p>

          <h1 class="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Câu chuyện về
            <span class="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              E-Commerce
            </span>
          </h1>

          <p class="mt-4 text-sm leading-6 text-slate-400 sm:text-base">
            Nền tảng mua sắm công nghệ hàng đầu Việt Nam.
            Mang đến những sản phẩm chất lượng nhất cho khách hàng.
          </p>
        </div>
      </div>
    </section>

    <!-- Story -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl">
            Chúng tôi là ai?
          </h2>
          <p class="mt-4 leading-7 text-slate-600">
            E-Commerce được thành lập với sứ mệnh mang công nghệ đến gần hơn với
            mọi người. Chúng tôi tin rằng ai cũng xứng đáng sở hữu những thiết bị
            công nghệ tốt nhất với mức giá hợp lý.
          </p>
          <p class="mt-4 leading-7 text-slate-600">
            Với đội ngũ nhân sự giàu kinh nghiệm trong lĩnh vực thương mại điện tử,
            chúng tôi cam kết mang đến trải nghiệm mua sắm tốt nhất, từ khâu tư vấn
            đến giao hàng và bảo hành sản phẩm.
          </p>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 gap-4">
          <div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p class="text-3xl font-bold text-blue-600">10K+</p>
            <p class="mt-1 text-sm text-slate-500">Khách hàng</p>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p class="text-3xl font-bold text-blue-600">500+</p>
            <p class="mt-1 text-sm text-slate-500">Sản phẩm</p>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p class="text-3xl font-bold text-blue-600">98%</p>
            <p class="mt-1 text-sm text-slate-500">Hài lòng</p>
          </div>
          <div class="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <p class="text-3xl font-bold text-blue-600">63</p>
            <p class="mt-1 text-sm text-slate-500">Tỉnh thành</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl">
            Tại sao chọn chúng tôi?
          </h2>
          <p class="mt-3 text-slate-500">
            Những giá trị cốt lõi giúp E-Commerce trở thành điểm đến tin cậy
            cho các sản phẩm công nghệ.
          </p>
        </div>

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="item in values"
            :key="item.title"
            class="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
              <component :is="item.icon" :size="22" />
            </div>
            <h3 class="mt-4 font-semibold text-slate-900">
              {{ item.title }}
            </h3>
            <p class="mt-2 text-sm leading-6 text-slate-500">
              {{ item.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-12">
        <div class="mx-auto max-w-2xl text-center">
          <h2 class="text-2xl font-bold text-slate-900 sm:text-3xl">
            Liên hệ với chúng tôi
          </h2>
          <p class="mt-3 text-slate-500">
            Bạn có thắc mắc hoặc cần hỗ trợ? Đừng ngần ngại liên hệ với chúng tôi.
          </p>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-3">
          <div class="rounded-xl border border-slate-200 p-5 text-center">
            <p class="text-sm font-semibold text-slate-900">Email</p>
            <p class="mt-1 text-sm text-slate-500">support@ecommerce.vn</p>
          </div>
          <div class="rounded-xl border border-slate-200 p-5 text-center">
            <p class="text-sm font-semibold text-slate-900">Hotline</p>
            <p class="mt-1 text-sm text-slate-500">1900 xxxx</p>
          </div>
          <div class="rounded-xl border border-slate-200 p-5 text-center">
            <p class="text-sm font-semibold text-slate-900">Địa chỉ</p>
            <p class="mt-1 text-sm text-slate-500">Hồ Chí Minh, Việt Nam</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>