<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';
import router from '../router';


const gurus = ref([])
const loading = ref(true)
const error = ref(null)

// url api
const API_URL = 'http://127.0.0.1:8000/api/guru'
const token = 'Bearer 2|o1SdtXKT14Azp9VeEN3BCamdhtiFtD6t93J7YPmT0b988af7'
const axiosConfig = { headers: { Authorization: token } }
onMounted(async () => {
    try {
        const response = await axios.get(API_URL, {
            headers: {
                // kalau API kamu butuh token auth, nanti bisa ditambah di sini
                // Authorization: `Bearer ${token}`
                Authorization: `Bearer 2|o1SdtXKT14Azp9VeEN3BCamdhtiFtD6t93J7YPmT0b988af7`
            }
        })
        // API kamu return { success, message, data }, jadi ambil data-nya
        gurus.value = response.data.data
    } catch (err) {
        error.value = 'Gagal memuat data guru: ' + err.message
    } finally {
        loading.value = false
    }
})

const editGuru = (id) => {
    router.push(`/guru/${id}/edit`)
}

const hapusGuru = async (id) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return

    try {
        await axios.delete(`${API_URL}/${id}`, axiosConfig)
        alert('Data berhasil dihapus!')
        gurus.value = gurus.value.filter(g => g.id !== id) // hapus langsung dari list
    } catch (e) {
        console.error(e)
        alert('Gagal menghapus data')
    }
}
</script>

<template>
    <div class="container mt-4">
        <h3 class="mb-4">📘 Daftar Guru</h3>

        <!-- Tombol Tambah -->
        <router-link to="/guru/create" class="btn btn-primary mb-3">
            Tambah Guru
        </router-link>

        <div v-if="loading" class="text-center">
            <div class="spinner-border text-primary" role="status"></div>
            <p>Memuat data...</p>
        </div>

        <div v-else>
            <table class="table table-bordered table-striped">
                <thead class="table-primary">
                    <tr>
                        <th>#</th>
                        <th>Foto</th>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>NIP</th>
                        <th>Mata Pelajaran</th>
                        <th>Alamat</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(g, index) in gurus" :key="g.id">
                        <td>{{ index + 1 }}</td>
                        <td>
                            <img v-if="g.foto" :src="`http://127.0.0.1:8000/storage/${g.foto}`" alt="Foto Guru"
                                class="rounded" width="60" height="60" />
                            <span v-else class="text-muted">-</span>
                        </td>
                        <td>{{ g.user.name }}</td>
                        <td>{{ g.user.email }}</td>
                        <td>{{ g.nip }}</td>
                        <td>{{ g.mata_pelajaran }}</td>
                        <td>{{ g.alamat }}</td>

                        <!-- AKSI -->
                        <td>
                            <button class="btn btn-sm btn-warning me-1" @click="editGuru(g.id)">
                                Edit
                            </button>
                            <button class="btn btn-sm btn-danger" @click="hapusGuru(g.id)">
                                Hapus
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-if="error" class="alert alert-danger mt-3">
            {{ error }}
        </div>
    </div>
</template>



<style scoped></style>