<script setup>
import axios from 'axios'
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const isEdit = computed(() => !!route.params.id)

const form = ref({
    user: {
        name: '',
        email: ''
    },
    nip: '',
    mata_pelajaran: '',
    alamat: '',
    foto: null,
})

const errors = ref({})
const previewUrl = ref(null)

function handleFileUpload(e) {
    const file = e.target.files[0]
    if (file) {
        form.value.foto = file
        if (errors.value.foto) delete errors.value.foto
        previewUrl.value = URL.createObjectURL(file)
    }
}

const API_URL = 'http://127.0.0.1:8000/api/guru'
const token = 'Bearer 2|o1SdtXKT14Azp9VeEN3BCamdhtiFtD6t93J7YPmT0b988af7'
const axiosConfig = { headers: { Authorization: token } }

onMounted(async () => {

    if (isEdit.value) {
        try {
            const res = await axios.get(`${API_URL}/${route.params.id}`, axiosConfig)
            form.value = res.data.data

            // ✅ kalau ada foto lama, tampilkan
            if (form.value.foto) {
                previewUrl.value = `http://127.0.0.1:8000/storage/${form.value.foto}`
            }

            console.log(res.data.data);

        } catch (e) {
            console.error('Gagal load data guru:', e)
        }
    }
})

const handleSubmit = async () => {

    // const formData = new FormData()



    try {
        const formData = new FormData()
        // Object.keys(form.value).forEach((key) => {
        //     formData.append(key, form.value[key])
        // })

        // isi user data manual
        formData.append('name', form.value.user.name)
        formData.append('email', form.value.user.email)

        // isi field lain
        formData.append('nip', form.value.nip)
        formData.append('mata_pelajaran', form.value.mata_pelajaran)
        formData.append('alamat', form.value.alamat)

        if (form.value.foto instanceof File) {
            formData.append('foto', form.value.foto)
        }

        console.log(formData);

        let response
        if (isEdit.value) {
            response = await axios.post(
                `${API_URL}/${route.params.id}?_method=PUT`,
                formData,
                axiosConfig
            )
            alert('Data berhasil diupdate!')
        } else {
            response = await axios.post(API_URL, formData, axiosConfig)
            alert('Data berhasil ditambahkan!')
        }

        router.push('/guru')
    } catch (e) {
        if (e.response?.data?.errors) {
            errors.value = e.response.data.errors
        }
    }
}
</script>

<template>
    <div class="container mt-4">
        <h2>{{ isEdit ? 'Edit Guru' : 'Tambah Guru' }}</h2>
        <router-link to="/guru" class="btn btn-warning">Kembali</router-link>

        <form @submit.prevent="handleSubmit">
            <div class="mb-3">
                <label>Nama</label>
                <input v-model="form.user.name" class="form-control" :class="{ 'is-invalid': errors.name }"
                    @input="delete errors.name" required />
                <div v-if="errors.name" class="invalid-feedback">
                    {{ errors.name[0] }}
                </div>
            </div>

            <div class="mb-3">
                <label>Email</label>
                <input v-model="form.user.email" type="email" class="form-control"
                    :class="{ 'is-invalid': errors.email }" @input="delete errors.email" :disabled="isEdit" required />
                <div v-if="errors.email" class="invalid-feedback">
                    {{ errors.email[0] }}
                </div>
            </div>

            <div class="mb-3">
                <label>NIP</label>
                <input v-model="form.nip" class="form-control" :class="{ 'is-invalid': errors.nip }"
                    @input="delete errors.nip" :disabled="isEdit" required />
                <div v-if="errors.nip" class="invalid-feedback">
                    {{ errors.nip[0] }}
                </div>
            </div>

            <div class="mb-3">
                <label>Mata Pelajaran</label>
                <input v-model="form.mata_pelajaran" class="form-control"
                    :class="{ 'is-invalid': errors.mata_pelajaran }" @input="delete errors.mata_pelajaran" required />
                <div v-if="errors.mata_pelajaran" class="invalid-feedback">
                    {{ errors.mata_pelajaran[0] }}
                </div>
            </div>

            <div class="mb-3">
                <label>Alamat</label>
                <textarea v-model="form.alamat" class="form-control" :class="{ 'is-invalid': errors.alamat }"
                    @input="delete errors.alamat" required></textarea>
                <div v-if="errors.alamat" class="invalid-feedback">
                    {{ errors.alamat[0] }}
                </div>
            </div>

            <div class="mb-3">
                <label for="foto" class="form-label">Foto</label>
                <input type="file" class="form-control" :class="{ 'is-invalid': errors.foto }" id="foto"
                    @change="handleFileUpload" accept="image/*" />
                <div v-if="errors.foto" class="invalid-feedback">
                    {{ errors.foto[0] }}
                </div>

                <div v-if="previewUrl" class="mt-2">
                    <img :src="previewUrl" alt="Preview Foto" class="img-thumbnail" width="120" />
                </div>
            </div>

            <button type="submit" class="btn btn-success">
                {{ isEdit ? 'Simpan Perubahan' : 'Simpan Data' }}
            </button>
        </form>
    </div>
</template>
