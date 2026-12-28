<template>
  <div>
    <h2>Tes Koneksi Supabase</h2>

    <div>
      <input v-model="teksPesan" placeholder="Ketik pesan tes..." />
      <button type="button" :disabled="sedangProses" @click="kirimData">
        {{ sedangProses ? 'Mengirim...' : 'Kirim ke Supabase' }}
      </button>
    </div>

    <p v-if="infoStatus">{{ infoStatus }}</p>

    <h3>Data dari Tabel tes_koneksi:</h3>
    <button type="button" @click="ambilData">Muat Ulang Data</button>

    <ul>
      <li v-for="item in daftarPesan" :key="item.id">
        #{{ item.id }} - {{ item.pesan }} ({{ item.created_at }})
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

const teksPesan = ref('')
const daftarPesan = ref([])
const infoStatus = ref('')
const sedangProses = ref(false)

async function ambilData() {
  infoStatus.value = 'Mengambil data...'
  const { data, error } = await supabase
    .from('tes_koneksi')
    .select('*')
    .order('id', { ascending: false })

  if (error) {
    infoStatus.value = 'Gagal ambil data: ' + error.message
    return
  }

  daftarPesan.value = data
  infoStatus.value = 'Data berhasil dimuat.'
}

async function kirimData() {
  if (!teksPesan.value.trim()) return

  sedangProses.value = true
  infoStatus.value = ''

  const { error } = await supabase
    .from('tes_koneksi')
    .insert([{ pesan: teksPesan.value.trim() }])

  sedangProses.value = false

  if (error) {
    infoStatus.value = 'Gagal kirim: ' + error.message
    return
  }

  teksPesan.value = ''
  infoStatus.value = 'Berhasil tersimpan ke Supabase!'
  await ambilData()
}

onMounted(() => {
  ambilData()
})
</script>