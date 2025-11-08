<script setup>
import { ref } from 'vue'

const nama = ref('')
const email = ref('')
const bio = ref('')

const simpanData = () => {
    alert(`Data disimpan!\nNama: ${nama.value}\nEmail: ${email.value}`)
}
</script>

<template>
    <div class="card p-4 shadow-sm">
        <h4 class="mb-3">Edit Profil</h4>

        <form @submit.prevent="simpanData">
            <div class="mb-3">
                <label class="form-label">Nama Lengkap</label>
                <input type="text" class="form-control" v-model="nama">
            </div>

            <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" v-model="email">
            </div>

            <div class="mb-3">
                <label class="form-label">Tentang Saya</label>
                <textarea class="form-control" rows="3" v-model="bio"></textarea>
            </div>

            <button class="btn btn-primary">Simpan</button>
        </form>

        <hr>
        <h6>Preview Data:</h6>
        <ul>
            <li>Nama: {{ nama }}</li>
            <li>Email: {{ email }}</li>
            <li>Bio: {{ bio }}</li>
        </ul>
    </div>
</template>

<style scoped></style>