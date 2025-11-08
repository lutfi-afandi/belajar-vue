<template>
    <div class="p-4">
        <h3>Data Siswa</h3>
        <p>Nama: {{ siswa.nama }}</p>
        <p>Umur: {{ siswa.umur }}</p>

        <input v-model="siswa.nama" placeholder="Ubah Nama">
        <input type="number" v-model="siswa.umur" placeholder="Ubah Umur">
    </div>
</template>
<script setup>
import { reactive } from 'vue';

// bikin state berupa objek
const siswa = reactive({
    nama: 'Luthfi',
    umur: 25
})
</script>
<style scoped></style>