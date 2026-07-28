<template>
  <div class="home-page space-y-12 pb-16">
    <!-- 1. FIGMA STYLE COLOR SCHEME HERO SECTION -->
    <section class="relative overflow-hidden rounded-3xl bg-[#D9EEFF] p-6 md:p-12 text-[#203754] border border-[#BDE0FE]/50 shadow-sm min-h-[480px] flex flex-col justify-between">
      <!-- Background Grid & Glow Accents -->
      <div class="absolute inset-0 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none"></div>
      <div class="absolute -top-32 -left-32 w-[600px] h-[600px] bg-gradient-to-tr from-[#529FF9] via-[#74D9EC] to-[#C0F7FF] rounded-full blur-[100px] opacity-60 pointer-events-none"></div>

      <!-- Content Grid -->
       <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
        <!-- Left Content -->
        <div class="lg:col-span-7 space-y-6">
          <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-white text-xs font-semibold text-[#203754] shadow-sm">
            <!-- <Sparkles class="w-4 h-4 text-blue-600" /> -->
            <span>Mùa Hè Công Nghệ 2026</span>
          </div>

          <h1 class="text-3xl md:text-5xl font-extrabold leading-[1.18] text-[#203754]">
            Trải Nghiệm Mua Sắm <br />
            Công Nghệ <span class="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">Thông Minh & Đột Phá</span>
          </h1>

          <p class="text-sm md:text-base text-[#25456F] max-w-lg leading-relaxed font-medium">
            Khám phá các dòng iPhone, MacBook, Tai nghe và Phụ kiện cao cấp với chính sách bảo hành chính hãng và nhiều quà tặng hấp dẫn.
          </p>

          <!-- Action Buttons -->
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <NuxtLink to="/products" class="inline-flex items-center gap-2 px-6 py-3 bg-[#203754] text-white text-xs font-bold rounded-full hover:bg-[#18293F] transition-all shadow-md">
              <ShoppingBag class="w-4 h-4" />
              <span>Khám phá sản phẩm</span>
            </NuxtLink>
            <a href="#categories" class="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-md text-[#203754] text-xs font-bold rounded-full hover:bg-white transition-all shadow-sm">
              <span>Xem danh mục</span>
              <ArrowRight class="w-4 h-4" />
            </a>
          </div>

          <!-- Feature badges -->
          <div class="flex flex-wrap gap-6 pt-4 text-xs font-medium text-[#25456F]">
            <div class="flex items-center gap-1.5">
              <ShieldCheck class="w-4 h-4 text-blue-600" />
              <span>100% Chính hãng</span>
            </div>
            <div class="flex items-center gap-1.5">
              <Truck class="w-4 h-4 text-blue-600" />
              <span>Giao hàng miễn phí</span>
            </div>
            <div class="flex items-center gap-1.5">
              <CreditCard class="w-4 h-4 text-blue-600" />
              <span>Bảo hành 12 tháng</span>
            </div>
          </div>
        </div>

        <!-- ── Right Visual Banner Showcase — Redesigned ── -->
        <div class="lg:col-span-5 relative min-h-[420px]">
        <!-- Glow blob nền -->
          <div class="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-blue-400/25 via-cyan-300/20 to-transparent rounded-full blur-3xl pointer-events-none z-0" />
        
            <div class="hero-bento relative z-10 w-full h-full">
              <!-- Chi tiết tràn viền duy nhất — glass pill, giống phong cách floating bên trái -->
              <div class="absolute -top-3 -right-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white text-[11px] font-bold text-[#203754] shadow-lg">
                <Truck class="w-3.5 h-3.5 text-blue-600" />
                <span>Freeship toàn quốc</span>
              </div>
          
              <!-- Ô CHÍNH: iPhone -->
              <div class="cell-main group relative rounded-3xl overflow-hidden bg-white shadow-2xl border border-slate-100/80">
                <img
                  src="https://fdn.gsmarena.com/imgroot/news/23/09/apple-iphone-15-series-camera-detail/-1039/gsmarena_001.jpg"
                  alt="iPhone 15 Pro Max"
                  class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
          
                <!-- Sale badge -->
                <div class="absolute top-3 left-3 z-10 flex items-center gap-1 bg-rose-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                  <Zap class="w-3 h-3 fill-white" />
                  <span>Giảm 15%</span>
                </div>
          
                <!-- Fav button -->
                <button class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm shadow-md flex items-center justify-center hover:scale-110 transition-transform">
                  <Heart class="w-4 h-4 text-rose-400" />
                </button>
          
                <!-- Overlay info đáy ảnh -->
                <div class="absolute inset-x-0 bottom-0 z-10 p-4 bg-gradient-to-t from-black/75 via-black/40 to-transparent">
                  <div class="text-[10px] text-cyan-300 font-bold uppercase tracking-wider">Điện thoại • Apple</div>
                  <div class="font-extrabold text-white text-lg leading-tight mt-0.5">iPhone 15 Pro Max</div>
          
                  <!-- Specs strip — mono font, thay cho badge trust rời rạc -->
                  <div class="flex flex-wrap gap-1.5 mt-2 font-mono text-[9px] tracking-tight">
                    <span class="px-1.5 py-0.5 bg-white/15 text-white rounded">256GB</span>
                    <span class="px-1.5 py-0.5 bg-white/15 text-white rounded">A17 PRO</span>
                    <span class="px-1.5 py-0.5 bg-white/15 text-white rounded">48MP</span>
                    <span class="px-1.5 py-0.5 bg-white/15 text-white rounded">TITAN</span>
                  </div>
          
                  <div class="flex items-center justify-between mt-3">
                    <div>
                      <div class="text-[10px] text-white/50 line-through">28.990.000đ</div>
                      <div class="text-base font-black text-white">24.990.000đ</div>
                    </div>
                    <button class="flex items-center gap-1 px-3 py-1.5 bg-cyan-400 hover:bg-cyan-300 text-[#0F1C2E] text-[11px] font-bold rounded-xl transition-colors">
                      <ShoppingCart class="w-3.5 h-3.5" />
                      <span>Mua ngay</span>
                    </button>
                  </div>
                </div>
              </div>
          
              <!-- Ô: MacBook -->
              <div class="cell-macbook group relative rounded-2xl overflow-hidden bg-slate-50 shadow-lg border border-slate-100 cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&auto=format&fit=crop"
                  alt="MacBook Air M3"
                  class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                  <div class="text-[9px] text-white/70 font-semibold">Laptop</div>
                  <div class="text-xs font-bold text-white leading-tight">MacBook Air M3</div>
                </div>
              </div>
          
              <!-- Ô: Tai nghe -->
              <div class="cell-tainghe group relative rounded-2xl overflow-hidden bg-slate-50 shadow-lg border border-slate-100 cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400&auto=format&fit=crop"
                  alt="Tai nghe AirPods"
                  class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                  <div class="text-[9px] text-white/70 font-semibold">Phụ kiện</div>
                  <div class="text-xs font-bold text-white leading-tight">AirPods Pro 2</div>
                </div>
              </div>
          
              <!-- Ô: Đồng hồ + trust signal (thay cho 3 badge nổi cũ) -->
              <div class="cell-dongho relative rounded-2xl overflow-hidden bg-[#0F1C2E] shadow-lg border border-slate-700/40 p-3.5 flex flex-col justify-between">
                <div class="flex items-center gap-1.5">
                  <Watch class="w-3.5 h-3.5 text-cyan-400" />
                  <span class="text-[10px] text-slate-300 font-semibold">Đồng hồ</span>
                </div>
          
                <div>
                  <div class="flex -space-x-1.5 mb-1.5">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop" class="w-5 h-5 rounded-full border-2 border-[#0F1C2E] object-cover" />
                    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" class="w-5 h-5 rounded-full border-2 border-[#0F1C2E] object-cover" />
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop" class="w-5 h-5 rounded-full border-2 border-[#0F1C2E] object-cover" />
                    <div class="w-5 h-5 rounded-full border-2 border-[#0F1C2E] bg-cyan-500 flex items-center justify-center text-white text-[7px] font-bold">+99</div>
                  </div>
                  <div class="text-sm font-black text-white leading-none">50.000+</div>
                  <div class="text-[8px] text-slate-400 font-medium mt-0.5">Khách tin dùng</div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>

    <!-- 2. DANH MỤC NỔI BẬT -->
    <section id="categories" class="space-y-6">
      <div class="flex justify-between items-end">
        <div>
          <h2 class="text-2xl font-bold text-slate-800">Danh Mục Nổi Bật</h2>
          <p class="text-slate-500 text-sm">Tìm kiếm sản phẩm theo nhu cầu của bạn</p>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div
          v-for="{ id, title, iconComponent, count } in categories"
          :key="id"
          class="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer group flex items-center space-x-4"
        >
          <div class="p-3 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
            <component :is="iconComponent" class="w-6 h-6" />
          </div>
          <div>
            <h3 v-text="title" class="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors"></h3>
            <p v-text="count" class="text-xs text-slate-400 mt-0.5"></p>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. SẢN PHẨM NỔI BẬT -->
    <section class="space-y-6">
      <div class="flex justify-between items-end">
        <div>
          <h2 class="text-2xl font-bold text-slate-800">Sản Phẩm Nổi Bật</h2>
          <!-- <p class="text-slate-500 text-sm">Dữ liệu lấy từ Server API — /api/products</p> -->
        </div>
        <NuxtLink to="/products" class="text-sm font-semibold text-blue-600 hover:text-blue-500 flex items-center gap-1">
          <span>Xem tất cả</span>
          <ArrowRight class="w-4 h-4" />
        </NuxtLink>
      </div>

      <div v-if="pending" class="text-center py-8 text-slate-400">Đang tải sản phẩm...</div>
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <ProductsProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
        />
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { Sparkles, ShoppingBag, ArrowRight, ShieldCheck, Truck, CreditCard, Smartphone, Laptop, Headphones, Watch, Star, Trophy, TrendingUp, ShoppingCart, Zap, Heart } from '@lucide/vue'

// 1. Danh mục nổi bật — dùng `title` thay `name`/`label` (Tailwind v4 parse lỗi nếu dùng dot notation)
const categories = [
  { id: 1, title: 'Điện thoại', iconComponent: Smartphone, count: '2 sản phẩm' },
  { id: 2, title: 'Laptop', iconComponent: Laptop, count: '2 sản phẩm' },
  { id: 3, title: 'Phụ kiện', iconComponent: Headphones, count: '1 sản phẩm' },
  { id: 4, title: 'Đồng hồ', iconComponent: Watch, count: '1 sản phẩm' },
]

// 2. Fetch sản phẩm từ Server API
const { data: products, pending } = await useFetch('/api/products')
</script>

<style scoped>
.hero-bento {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  grid-template-rows: repeat(3, minmax(120px, 1fr));
  gap: 1rem;
  grid-template-areas:
    "main macbook"
    "main tainghe"
    "main dongho";
}
.cell-main { grid-area: main; }
.cell-macbook { grid-area: macbook; }
.cell-tainghe { grid-area: tainghe; }
.cell-dongho { grid-area: dongho; }
 
@media (max-width: 767px) {
  .hero-bento {
    grid-template-columns: 1fr;
    grid-template-rows: 260px repeat(3, 100px);
    grid-template-areas:
      "main"
      "macbook"
      "tainghe"
      "dongho";
  }
}
</style>