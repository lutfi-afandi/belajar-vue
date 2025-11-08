<script setup>
import { RouterLink, RouterView } from 'vue-router';

</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-3">🌐 Navigasi Halaman Vue</h2>
    <nav class="nav nav-pills mb-4">
      <RouterLink to="/" class="nav-link">Home</RouterLink>
      <RouterLink to="/profil" class="nav-link">Profil</RouterLink>
      <RouterLink to="/galeri" class="nav-link">Galeri</RouterLink>
      <RouterLink to="/post" class="nav-link">Post</RouterLink>
      <RouterLink to="/guru" class="nav-link">Guru</RouterLink>
    </nav>

    <RouterView />
  </div>
  <!-- <HelloWorld /> -->



</template>

<style scoped>
.nav-link.router-link-active {
  background-color: #0d6efd;
  color: white;
}
</style>
