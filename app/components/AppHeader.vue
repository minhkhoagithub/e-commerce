<template>
  <header class="site-header">
    <div class="navigation-container">
      <NuxtLink class="brand" to="/">
        E-COMMERCE - SHOP
      </NuxtLink>

      <nav class="navigation">
        <NuxtLink class="nav-link" to="/">
          Trang chủ
        </NuxtLink>

        <NuxtLink class="nav-link" to="/products">
          Sản phẩm
        </NuxtLink>

        <NuxtLink class="nav-link" to="/about">
          Giới thiệu
        </NuxtLink>

      </nav>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  background-color: #ffffff;
  border-bottom: 1px solid #dddddd;
}

.navigation-container {
  width: 1100px;
  max-width: calc(100% - 32px);
  min-height: 64px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.brand {
  font-size: 20px;
  font-weight: bold;
  color: #111111;
  text-decoration: none;
}

.navigation {
  display: flex;
  gap: 8px;
}

.nav-link {
  padding: 10px 14px;
  border-radius: 6px;
  color: #333333;
  text-decoration: none;
}

.nav-link:hover {
  background-color: #eeeeee;
}

.nav-link.router-link-active {
  background-color: #222222;
  color: #ffffff;
}

@media (max-width: 700px) {
  .navigation-container {
    padding: 12px 0;
    flex-direction: column;
    gap: 12px;
  }

  .navigation {
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>