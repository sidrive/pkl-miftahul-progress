<template>
  <!-- Jika halaman saat ini butuh layar penuh (misal: /login), tampilkan langsung tanpa AppLayout -->
  <router-view v-if="route.meta.tanpaLayout" />

  <!-- Selain itu, bungkus pakai AppLayout (sidebar + topbar) -->
  <AppLayout v-else />
</template>

<script setup>
import { useRoute } from 'vue-router'
import AppLayout from './layouts/AppLayout.vue'

const route = useRoute()
</script>