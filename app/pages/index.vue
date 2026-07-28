<template>
  <main class="home-page">
    <section class="hero">
      <p class="badge">
        Học Nuxt 4
      </p>

      <h1>Ứng dụng quản lý sản phẩm</h1>

      <p class="description">
        Project thực hành Vue, Nuxt, routing,
        component, props và emits.
      </p>

      <NuxtLink class="primary-link" to="/products">
        Mở trang sản phẩm
      </NuxtLink>
    </section>
  </main>
</template>

<style scoped>
.home-page {
  width: 1000px;
  max-width: calc(100% - 32px);
  margin: 80px auto;
}

.hero {
  padding: 60px 32px;
  text-align: center;
  background-color: #ffffff;
  border: 1px solid #dddddd;
  border-radius: 12px;
}

.badge {
  display: inline-block;
  padding: 6px 12px;
  margin: 0;
  background-color: #eeeeee;
  border-radius: 999px;
  font-weight: bold;
}

h1 {
  margin: 20px 0 12px;
  font-size: 40px;
}

.description {
  max-width: 600px;
  margin: 0 auto 28px;
  color: #666666;
  line-height: 1.6;
}

.primary-link {
  display: inline-block;
  padding: 12px 20px;
  background-color: #222222;
  border-radius: 6px;
  color: #ffffff;
  text-decoration: none;
}
</style>