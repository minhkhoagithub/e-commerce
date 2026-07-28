<template>
  <div class="default-layout">
    <AppHeader class="sticky top-0 z-50"/>

    <main class="page-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <slot />
    </main>

    <AppFooter />
    <CartDrawer />
  </div>
</template>

<style scoped>
.default-layout {
  display: flex;
  flex-direction: column;
}

.page-content {
  flex: 1;
}
</style>
