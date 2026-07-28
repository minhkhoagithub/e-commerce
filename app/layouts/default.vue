<template>
  <div class="default-layout">
    <AppHeader />

    <main class="page-content">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>

<style scoped>
.default-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.page-content {
  flex: 1;
}
</style>