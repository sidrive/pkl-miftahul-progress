<template>
  <div class="login-page">
    <!-- Ornamen Sudut Latar Belakang (Sesuai Figma Frame 0) -->
    <div class="bg-shape-tl"></div>
    <div class="bg-shape-tl-inner"></div>
    <div class="bg-shape-br"></div>
    <div class="bg-shape-br-inner"></div>

    <div class="login-container">
      <!-- Identitas Brand di Atas Kartu -->
      <div class="brand-header">
        <div class="brand-logo">S</div>
        <div class="brand-text">
          <h1 class="brand-title">SIMASET</h1>
          <span class="brand-subtitle">Sistem Manajemen Informasi Aset</span>
        </div>
      </div>

      <!-- Kartu Putih Form Login memakai DsCard -->
      <DsCard variant="elevated" class="login-card">
        <div class="card-header">
          <h2 class="card-title">Masuk ke Akun</h2>
          <p class="card-subtitle">Masukkan email / kode karyawan anda</p>
        </div>

        <form class="login-form" @submit.prevent="handleLogin">
          <DsInput
            v-model="identitas"
            label="Email atau kode Karyawan"
            placeholder="karyawan@simaset.id"
          />

          <DsInput
            v-model="password"
            label="Password"
            type="password"
            placeholder="******"
          />

          <div v-if="pesanError" class="error-box">
            {{ pesanError }}
          </div>

          <div class="form-action">
            <DsButton type="submit" variant="primary" size="medium">
              Masuk
            </DsButton>
          </div>
        </form>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsButton from '../components/Ds/DsButton.vue'

const router = useRouter()

const identitas = ref('')
const password = ref('')
const pesanError = ref('')

const daftarAkunDefault = [
  {
    kode: 'KRY-01',
    email: 'superadmin@simaset.id',
    password: '123',
    nama: 'Super Admin',
    role: 'superadmin',
    jabatan: 'Super Administrator'
  },
  {
    kode: 'KRY-02',
    email: 'admin@simaset.id',
    password: '123',
    nama: 'Admin Aset',
    role: 'admin',
    jabatan: 'Administrator'
  },
  {
    kode: 'KRY-03',
    email: 'staff@simaset.id',
    password: '123',
    nama: 'Alex Bobo Sari',
    role: 'staff',
    jabatan: 'Staff Operasional'
  }
]

function handleLogin() {
  const inputUser = identitas.value.trim().toLowerCase()

  // Gabungin akun default dengan data karyawan yang tersimpan di localStorage
  const dataKaryawanSimpan = localStorage.getItem('simaset_karyawan')
  let semuaAkun = [...daftarAkunDefault]

  if (dataKaryawanSimpan) {
    const listKaryawan = JSON.parse(dataKaryawanSimpan).map((k) => ({
      kode: k.kode,
      email: k.email || `${k.kode.toLowerCase()}@simaset.id`,
      password: k.password || '123',
      nama: k.nama,
      role: k.role.toLowerCase(),
      jabatan: `${k.role} - ${k.divisi}`
    }))
    semuaAkun = listKaryawan
  }

  const userCocok = semuaAkun.find(
    (akun) =>
      (akun.email.toLowerCase() === inputUser || akun.kode.toLowerCase() === inputUser) &&
      akun.password === password.value
  )

  if (!userCocok) {
    pesanError.value = 'Email / kode karyawan atau password salah!'
    return
  }

  localStorage.setItem('simaset_user', JSON.stringify(userCocok))
  pesanError.value = ''
  router.push('/')
}
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  width: 100%;
  background-color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overflow: hidden;
  text-align: left;
  box-sizing: border-box;
}

.bg-shape-tl {
  position: absolute;
  top: -40px;
  left: -40px;
  width: 340px;
  height: 360px;
  background-color: #131f38;
  border-radius: 28px;
  pointer-events: none;
}

.bg-shape-tl-inner {
  position: absolute;
  top: -20px;
  left: -20px;
  width: 210px;
  height: 210px;
  background-color: #172544;
  border-radius: 24px;
  pointer-events: none;
}

.bg-shape-br {
  position: absolute;
  bottom: -60px;
  right: -40px;
  width: 340px;
  height: 360px;
  background-color: #131f38;
  border-radius: 28px;
  pointer-events: none;
}

.bg-shape-br-inner {
  position: absolute;
  bottom: -40px;
  right: -20px;
  width: 210px;
  height: 210px;
  background-color: #172544;
  border-radius: 24px;
  pointer-events: none;
}

.login-container {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 440px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.brand-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 40px;
  height: 40px;
  background-color: #2563eb;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.2rem;
  color: #ffffff;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #ffffff;
}

.brand-subtitle {
  font-size: 0.78rem;
  color: #94a3b8;
}

.login-card {
  width: 100%;
  background-color: #ffffff;
  border-radius: 16px !important;
  padding: 0 !important;
  overflow: hidden;
  box-sizing: border-box;
}

.card-header {
  padding: 24px 28px 18px 28px;
  border-bottom: 1px solid #f1f5f9;
}

.card-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
}

.card-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.82rem;
  color: #64748b;
}

.login-form {
  padding: 22px 28px 28px 28px;
  display: flex;
  flex-direction: column;
}

.login-form :deep(input) {
  width: 100%;
  box-sizing: border-box;
}

.error-box {
  padding: 10px 12px;
  margin-bottom: 14px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
  color: #dc2626;
  font-size: 0.8rem;
  font-weight: 500;
}

.form-action {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}
</style>