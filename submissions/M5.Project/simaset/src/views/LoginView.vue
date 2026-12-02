<template>
  <div class="auth-page">
    <div class="auth-shape-tl"></div>
    <div class="auth-shape-br"></div>

    <div class="auth-box">
      <div class="auth-brand">
        <div class="auth-logo">S</div>
        <div>
          <h1 style="margin: 0; font-size: 1.15rem; color: #fff">SIMASET</h1>
          <span style="font-size: 0.78rem; color: #94a3b8"
            >Sistem Manajemen Informasi Aset</span
          >
        </div>
      </div>

      <DsCard variant="elevated" class="auth-card">
        <div class="auth-card-head">
          <h2 class="page-title" style="font-size: 1.25rem">Masuk ke Akun</h2>
          <p class="page-subtitle">Masukkan email / kode karyawan anda</p>
        </div>

        <form class="auth-card-body form-stack" @submit.prevent="handleLogin">
          <DsInput
            v-model="identitas"
            label="Email atau kode Karyawan"
            placeholder="karyawan@simaset.id"
            :error="errorIdentitas"
          />

          <!-- Input Password dengan tombol Lihat / Sembunyikan -->
          <div class="password-field-wrap">
            <DsInput
              v-model="password"
              label="Password"
              :type="tampilPassword ? 'text' : 'password'"
              placeholder="Minimal 6 karakter"
              :error="errorPassword"
            />
            <button
              type="button"
              class="btn-toggle-pass"
              @click="tampilPassword = !tampilPassword"
            >
              {{ tampilPassword ? "><" : "O O" }}
            </button>
          </div>

          <div v-if="pesanError" class="alert-error">{{ pesanError }}</div>

          <div style="display: flex; justify-content: center; margin-top: 6px">
            <DsButton type="submit" variant="primary" size="medium"
              >Masuk</DsButton
            >
          </div>
        </form>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useKaryawan } from "../composables/useKaryawan";
import DsCard from "../components/Ds/DsCard.vue";
import DsInput from "../components/Ds/DsInput.vue";
import DsButton from "../components/Ds/DsButton.vue";

// 1. Inisialisasi router & composable karyawan untuk cek akun login
const router = useRouter();
const { cekLoginKaryawan } = useKaryawan();

// 2. State input form, state toggle lihat password, dan pesan error
const identitas = ref("");
const password = ref("");
const tampilPassword = ref(false);
const errorIdentitas = ref("");
const errorPassword = ref("");
const pesanError = ref("");

// 3. Validasi form dan proses autentikasi saat tombol Masuk ditekan
function handleLogin() {
  // Reset semua pesan error terlebih dahulu
  errorIdentitas.value = "";
  errorPassword.value = "";
  pesanError.value = "";

  // Validasi input kosong & panjang minimal karakter secara spesifik per kolom
  if (!identitas.value.trim()) {
    errorIdentitas.value = "Email atau kode karyawan wajib diisi.";
  }

  if (!password.value.trim()) {
    errorPassword.value = "Password wajib diisi.";
  } else if (password.value.length < 6) {
    errorPassword.value = "Password minimal 6 karakter.";
  }

  if (errorIdentitas.value || errorPassword.value) {
    return;
  }

  // Cek kecocokan akun karyawan
  const userCocok = cekLoginKaryawan(identitas.value, password.value);
  if (!userCocok) {
    pesanError.value = "Akun tidak ditemukan atau password tidak sesuai.";
    return;
  }

  sessionStorage.setItem("simaset_user", JSON.stringify(userCocok));
  router.push("/");
}
</script>

<style scoped>
.password-field-wrap {
  position: relative;
}

.password-field-wrap :deep(input) {
  padding-right: 54px;
}

.btn-toggle-pass {
  position: absolute;
  right: 12px;
  top: 28px;
  height: 41px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: #2563eb;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  padding: 0 6px;
}

.btn-toggle-pass:hover {
  text-decoration: underline;
}
</style>
