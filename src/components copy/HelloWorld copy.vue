<script setup>
import { computed, ref } from 'vue'
import Alert from './Alert.vue'
import CobaReactive from './CobaReactive.vue'

defineProps({
  msg: String,
})

const count = ref(-10)
const nama = ref('')

const tombol = (nama) => {
  alert('ini ' + nama)
}

const namaDepan = ref('')
const namaAkhir = ref('')

const namaLengkap = computed(() => {
  return namaDepan.value + ' ' + namaAkhir.value
})
</script>

<template>
  <h1>{{ msg }}</h1>

  <div class="card">
    <!-- <input v-model="nama" type="text">
    <p>Nama: {{ nama }}</p>
    <p></p>
    <button @click="tombol(nama)">ini aku</button>
    <br> -->

    <!-- <p>Nama depan: <input v-model="namaDepan" type="text"></p>
    <p>Nama Akhir: <input v-model="namaAkhir" type="text"></p>
    <p>Nama Lengkap : {{ namaLengkap }}</p>
    <br><br> -->

    <!-- <Alert type="success">Berhasil disimpan!</Alert> -->


    <!-- <CobaReactive /> -->
  </div>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edit
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>


  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
.read-the-docs {
  color: #888;
}
</style>
