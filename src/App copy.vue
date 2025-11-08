<script setup>
import { RouterLink, RouterView } from 'vue-router';
import HelloWorld from './components/HelloWorld.vue'
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-3">🌐 Navigasi Halaman Vue</h2>
    <nav class="nav nav-pills mb-4">
      <RouterLink to="/" class="nav-link">Home</RouterLink>
      <RouterLink to="/profil" class="nav-link">Profil</RouterLink>
      <RouterLink to="/galeri" class="nav-link">Galeri</RouterLink>
      <RouterLink to="/post" class="nav-link">Post</RouterLink>
    </nav>

    <RouterView />
  </div>
  <!-- <HelloWorld /> -->



</template>

<style scoped>
/* .logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
} */

.nav-link.router-link-active {
  background-color: #0d6efd;
  color: white;
}
</style>
