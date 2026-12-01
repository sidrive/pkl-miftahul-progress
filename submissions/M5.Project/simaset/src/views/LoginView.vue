<template>
  <div class="auth-page">
    <div class="auth-shape-tl"></div>
    <div class="auth-shape-br"></div>

    <div class="auth-box">
      <div class="auth-brand">
        <div class="auth-logo">S</div>
        <div>
          <h1 style="margin:0; font-size:1.15rem; color:#fff;">SIMASET</h1>
          <span style="font-size:0.78rem; color:#94a3b8;">Sistem Manajemen Informasi Aset</span>
        </div>
      </div>

      <DsCard variant="elevated" class="auth-card">
        <div class="auth-card-head">
          <h2 class="page-title" style="font-size:1.25rem;">Masuk ke Akun</h2>
          <p class="page-subtitle">Masukkan email / kode karyawan anda</p>
        </div>

        <form class="auth-card-body form-stack" @submit.prevent="handleLogin">
          <DsInput
            v-model="identitas"
            label="Email atau kode Karyawan"
            placeholder="karyawan@simaset.id"
            :error="errorIdentitas"
          />
          <DsInput
            v-model="password"
            label="Password"
            type="password"
            placeholder="Minimal 6 karakter"
            :error="errorPassword"
          />

          <div v-if="pesanError" class="alert-error">{{ pesanError }}</div>

          <div style="display:flex; justify-content:center; margin-top:6px;">
            <DsButton type="submit" variant="primary" size="medium">Masuk</DsButton>
          </div>
        </form>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useKaryawan } from '../composables/useKaryawan'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsButton from '../components/Ds/DsButton.vue'

const router = useRouter()
const { cekLoginKaryawan } = useKaryawan()

const identitas = ref('')
const password = ref('')
const errorIdentitas = ref('')
const errorPassword = ref('')
const pesanError = ref('')

function handleLogin() {
  // 1. Reset semua pesan error setiap kali tombol Masuk ditekan
  errorIdentitas.value = ''
  errorPassword.value = ''
  pesanError.value = ''

  // 2. Validasi input kosong & panjang minimal karakter secara spesifik per field
  if (!identitas.value.trim()) {
    errorIdentitas.value = 'Email atau kode karyawan wajib diisi.'
  }

  if (!password.value.trim()) {
    errorPassword.value = 'Password wajib diisi.'
  } else if (password.value.length < 6) {
    errorPassword.value = 'Password minimal 6 karakter.'
  }

  if (errorIdentitas.value || errorPassword.value) {
    return
  }

  // 3. Cek kecocokan akun jika validasi lolos
  const userCocok = cekLoginKaryawan(identitas.value, password.value)
  if (!userCocok) {
    pesanError.value = 'Akun tidak ditemukan atau password tidak sesuai.'
    return
  }

  sessionStorage.setItem('simaset_user', JSON.stringify(userCocok))
  router.push('/')
}
</script>