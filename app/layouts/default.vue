<template>
  <div class="default-layout bg-slate-50 min-h-screen">
    <AppHeader />

    <main class="page-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <slot />
    </main>

    <AppFooter />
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