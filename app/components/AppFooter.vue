<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <p>
      © {{ currentYear }} Nuxt Learning.
      Project thực hành Nuxt.
    </p>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 24px 16px;
  margin-top: auto;
  border-top: 1px solid #dddddd;
  background-color: #ffffff;
  color: #666666;
  text-align: center;
}

.site-footer p {
  margin: 0;
}
</style>