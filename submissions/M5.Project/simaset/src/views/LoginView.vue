<template>
  <div class="login-page">
    <!-- Lapisan Animasi Gelembung Glassmorphism Interaktif -->
    <div class="bubble-stage" aria-hidden="true">
      <div
        v-for="bubble in daftarGelembung"
        :key="bubble.uid"
        :class="['bubble-riser', { 'bubble-riser--desktop-only': bubble.desktopOnly }]"
        :style="{
          left: `${bubble.left}%`,
          width: `${bubble.size}px`,
          height: `${bubble.size}px`,
          animationDuration: `${bubble.duration}s`,
          animationDelay: `${bubble.delay}s`
        }"
      >
        <button
          type="button"
          tabindex="-1"
          :class="['bubble-orb', { 'bubble-orb--popped': bubble.popped }]"
          @click="pecahkanGelembung(bubble)"
        ></button>
      </div>
    </div>

    <div class="login-container">
      <!-- Brand Header SIMASET -->
      <div class="login-brand">
        <div class="brand-logo">S</div>
        <div class="brand-text">
          <h1 class="brand-title">SIMASET</h1>
          <span class="brand-subtitle">Sistem Manajemen Informasi Aset</span>
        </div>
      </div>

      <!-- Kartu Form Login -->
      <DsCard variant="elevated" class="login-card">
        <div class="login-card-header">
          <h2 class="login-heading">Masuk ke Akun</h2>
          <p class="login-desc">Masukkan email / kode karyawan anda</p>
        </div>

        <form class="login-form form-stack" @submit.prevent="handleLogin">
          <!-- Kotak Peringatan Merah Saat Kosong / Salah -->
          <div v-if="pesanError" class="alert-error" role="alert">
            {{ pesanError }}
          </div>

          <DsInput
            v-model="identitas"
            label="Email atau kode Karyawan"
            placeholder="karyawan@simaset.id"
          />

          <div class="password-wrapper">
            <DsInput
              v-model="password"
              label="Password"
              :type="tampilPassword ? 'text' : 'password'"
              placeholder="Minimal 6 karakter"
            />
            <button
              type="button"
              class="toggle-pass-btn"
              :title="tampilPassword ? 'Sembunyikan password' : 'Lihat password'"
              @click="tampilPassword = !tampilPassword"
            >
              {{ tampilPassword ? 'Sembunyikan' : 'Lihat' }}
            </button>
          </div>

          <div class="login-action">
            <DsButton
              type="submit"
              variant="primary"
              size="medium"
              class="btn-masuk"
              :disabled="sedangLogin"
            >
              {{ sedangLogin ? 'Memeriksa...' : 'Masuk' }}
            </DsButton>
          </div>
        </form>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useKaryawan } from '../composables/useKaryawan'
import { labelRoleTampil } from '../composables/useAuth'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsButton from '../components/Ds/DsButton.vue'

const router = useRouter()
const { daftarKaryawan, muatKaryawan } = useKaryawan()

const identitas = ref('')
const password = ref('')
const pesanError = ref('')
const tampilPassword = ref(false)
const sedangLogin = ref(false)

// Konfigurasi gelembung air glassmorphism (sebagian besar menyebar di sisi kiri & kanan)
const daftarGelembung = ref([
  { id: 1, uid: 'b-1-0', left: 6, size: 54, duration: 15, delay: -2, popped: false, desktopOnly: false },
  { id: 2, uid: 'b-2-0', left: 14, size: 28, duration: 11, delay: -6, popped: false, desktopOnly: false },
  { id: 3, uid: 'b-3-0', left: 22, size: 72, duration: 19, delay: -9, popped: false, desktopOnly: true },
  { id: 4, uid: 'b-4-0', left: 30, size: 36, duration: 13, delay: -4, popped: false, desktopOnly: false },
  { id: 5, uid: 'b-5-0', left: 42, size: 24, duration: 12, delay: -8, popped: false, desktopOnly: true },
  { id: 6, uid: 'b-6-0', left: 58, size: 30, duration: 14, delay: -3, popped: false, desktopOnly: true },
  { id: 7, uid: 'b-7-0', left: 69, size: 64, duration: 18, delay: -11, popped: false, desktopOnly: false },
  { id: 8, uid: 'b-8-0', left: 78, size: 32, duration: 12, delay: -5, popped: false, desktopOnly: false },
  { id: 9, uid: 'b-9-0', left: 86, size: 78, duration: 21, delay: -14, popped: false, desktopOnly: true },
  { id: 10, uid: 'b-10-0', left: 92, size: 42, duration: 14, delay: -1, popped: false, desktopOnly: false },
  { id: 11, uid: 'b-11-0', left: 10, size: 22, duration: 10, delay: -7, popped: false, desktopOnly: false },
  { id: 12, uid: 'b-12-0', left: 82, size: 26, duration: 11, delay: -9, popped: false, desktopOnly: false }
])

const daftarTimerPop = new Set()

function pecahkanGelembung(bubble) {
  if (bubble.popped) return
  bubble.popped = true

  // Setelah animasi meletup selesai, munculkan kembali gelembung baru dari dasar layar
  const timer = setTimeout(() => {
    daftarTimerPop.delete(timer)
    const geserPosisi = Math.floor(Math.random() * 14) - 7
    const posisiBaru = Math.min(93, Math.max(4, bubble.left + geserPosisi))
    bubble.left = posisiBaru
    bubble.delay = 0
    bubble.popped = false
    bubble.uid = `b-${bubble.id}-${Date.now()}`
  }, 420)

  daftarTimerPop.add(timer)
}

onMounted(() => {
  muatKaryawan()
})

onUnmounted(() => {
  daftarTimerPop.forEach((timer) => clearTimeout(timer))
  daftarTimerPop.clear()
})

async function handleLogin() {
  if (sedangLogin.value) return
  pesanError.value = ''

  const inputUser = identitas.value.trim()
  const inputPass = password.value.trim()

  if (!inputUser && !inputPass) {
    pesanError.value = 'Email / kode karyawan dan password wajib diisi.'
    return
  }
  if (!inputUser) {
    pesanError.value = 'Email atau kode karyawan wajib diisi.'
    return
  }
  if (!inputPass) {
    pesanError.value = 'Password wajib diisi.'
    return
  }
  if (inputPass.length < 6) {
    pesanError.value = 'Password minimal 6 karakter.'
    return
  }

  sedangLogin.value = true
  try {
    await muatKaryawan()
    const cocok = daftarKaryawan.value.find((k) => {
      const emailKaryawan = (k.email || `${k.kode.toLowerCase()}@simaset.id`).toLowerCase()
      return (
        emailKaryawan === inputUser.toLowerCase() ||
        k.kode.toLowerCase() === inputUser.toLowerCase()
      )
    })

    if (!cocok || (cocok.password || '123456') !== inputPass) {
      pesanError.value = 'Email / kode karyawan atau password tidak sesuai.'
      return
    }

    const roleNormal = cocok.role.toLowerCase()
    sessionStorage.setItem(
      'simaset_user',
      JSON.stringify({
        kode: cocok.kode,
        email: cocok.email || `${cocok.kode.toLowerCase()}@simaset.id`,
        nama: cocok.nama,
        role: roleNormal,
        jabatan: `${labelRoleTampil(roleNormal)} - ${cocok.divisi}`
      })
    )

    router.push('/')
  } finally {
    sedangLogin.value = false
  }
}
</script>

<style scoped>
.login-page {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  background-color: #0b162c;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 16px;
  box-sizing: border-box;
  overflow: hidden;
}

/* Lapisan Gelembung Glassmorphism */
.bubble-stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: 1;
  pointer-events: none;
}

.bubble-riser {
  position: absolute;
  bottom: -110px;
  pointer-events: none;
  animation-name: bubbleRise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform;
}

.bubble-orb {
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border-radius: 50%;
  pointer-events: auto;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  background: radial-gradient(
    circle at 30% 28%,
    rgba(147, 197, 253, 0.32) 0%,
    rgba(59, 130, 246, 0.14) 48%,
    rgba(37, 99, 235, 0.06) 78%,
    rgba(191, 219, 254, 0.24) 100%
  );
  border: 1px solid rgba(147, 197, 253, 0.28);
  box-shadow:
    inset 0 0 14px rgba(191, 219, 254, 0.22),
    0 6px 18px rgba(15, 23, 42, 0.28);
  backdrop-filter: blur(5px);
  -webkit-backdrop-filter: blur(5px);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

/* Pantulan cahaya kecil khas gelembung air */
.bubble-orb::before {
  content: '';
  position: absolute;
  top: 17%;
  left: 21%;
  width: 24%;
  height: 16%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.48);
  transform: rotate(-32deg);
  pointer-events: none;
}

.bubble-orb:hover {
  border-color: rgba(191, 219, 254, 0.58);
  box-shadow:
    inset 0 0 18px rgba(191, 219, 254, 0.35),
    0 0 16px rgba(59, 130, 246, 0.28);
}

.bubble-orb--popped {
  pointer-events: none;
  animation: bubblePop 0.34s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes bubbleRise {
  0% {
    transform: translate3d(0, 0, 0) scale(0.92);
    opacity: 0;
  }
  10% {
    opacity: 0.95;
  }
  35% {
    transform: translate3d(14px, -38vh, 0) scale(1);
  }
  70% {
    transform: translate3d(-14px, -78vh, 0) scale(1.03);
    opacity: 0.9;
  }
  100% {
    transform: translate3d(8px, -118vh, 0) scale(1.05);
    opacity: 0;
  }
}

@keyframes bubblePop {
  0% {
    transform: scale(1);
    opacity: 0.95;
  }
  55% {
    transform: scale(1.42);
    opacity: 0.55;
    border-color: rgba(224, 242, 254, 0.85);
  }
  100% {
    transform: scale(1.75);
    opacity: 0;
  }
}

.login-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}

.login-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-logo {
  width: 38px;
  height: 38px;
  background-color: #2563eb;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.15rem;
  color: #ffffff;
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.brand-subtitle {
  font-size: 0.74rem;
  color: #94a3b8;
}

.login-card {
  width: 100%;
  padding: 0 !important;
  border-radius: 16px !important;
  overflow: hidden;
  background-color: #ffffff;
}

.login-card-header {
  padding: 24px 24px 16px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.login-heading {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
}

.login-desc {
  margin: 4px 0 0 0;
  font-size: 0.82rem;
  color: #64748b;
}

.login-form {
  padding: 20px 24px 24px 24px;
}

.password-wrapper {
  position: relative;
}

.password-wrapper :deep(input) {
  padding-right: 98px;
}

.toggle-pass-btn {
  position: absolute;
  right: 8px;
  bottom: 7px;
  z-index: 2;
  background-color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  color: #2563eb;
  cursor: pointer;
  padding: 4px 8px;
  line-height: 1.2;
}

.toggle-pass-btn:hover {
  text-decoration: underline;
  background-color: #eff6ff;
}

.login-action {
  display: flex;
  justify-content: center;
  margin-top: 4px;
}

.btn-masuk {
  min-width: 110px;
}

@media (max-width: 480px) {
  .bubble-riser--desktop-only {
    display: none;
  }

  .bubble-orb {
    transform: scale(0.8);
  }

  .login-card-header {
    padding: 20px 18px 14px 18px;
  }

  .login-form {
    padding: 16px 18px 20px 18px;
  }

  .btn-masuk {
    width: 100%;
  }
}
</style>