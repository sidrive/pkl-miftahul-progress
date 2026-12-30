<template>
  <DsModal
    :modelValue="modelValue"
    :title="judulModal"
    :subtitle="subjudulModal"
    @update:modelValue="ubahStatusModal"
  >
    <div class="scanner-stack">
      <!-- Switch Mode: Kamera Live vs Upload Gambar PNG/JPG -->
      <div class="scanner-mode-tabs">
        <button
          type="button"
          :class="['mode-tab-btn', modeScan === 'kamera' ? 'mode-tab-btn--active' : '']"
          @click="pilihMode('kamera')"
        >
          Scan Kamera
        </button>
        <button
          type="button"
          :class="['mode-tab-btn', modeScan === 'file' ? 'mode-tab-btn--active' : '']"
          @click="pilihMode('file')"
        >
          Upload Gambar QR
        </button>
      </div>

      <!-- Pesan Error / Peringatan Scan -->
      <div v-if="pesanError" class="alert-error">
        {{ pesanError }}
      </div>

      <!-- AREA 1: Scan via Kamera -->
      <div v-show="modeScan === 'kamera'" class="camera-section">
        <div class="camera-viewport-wrap">
          <!-- Elemen khusus milik html5-qrcode (jangan taruh child Vue di dalamnya) -->
          <div :id="cameraElementId" class="camera-reader-box"></div>

          <div v-if="sedangMemuatKamera" class="camera-overlay-msg">
            Menyiapkan kamera...
          </div>
          <div v-else-if="!kameraAktif" class="camera-overlay-msg">
            <span>Kamera belum aktif</span>
            <DsButton
              type="button"
              variant="primary"
              size="small"
              @click="mulaiKamera"
            >
              Aktifkan Kamera
            </DsButton>
          </div>
        </div>

        <p class="scanner-helper-text">
          Arahkan kamera ke stiker <strong>QR Aset (AST-xxx)</strong> atau <strong>QR Karyawan (KRY-xxx)</strong>.
        </p>
      </div>

      <!-- AREA 2: Scan via Upload File Gambar -->
      <div v-show="modeScan === 'file'" class="file-scan-section">
        <label class="file-drop-zone" :for="fileInputId">
          <span class="file-drop-title">
            {{ sedangProsesFile ? 'Membaca QR Code...' : 'Pilih Gambar QR Code (PNG / JPG)' }}
          </span>
          <span class="file-drop-sub">
            Bisa langsung pilih file <strong>QR-AST-xxx.png</strong> atau <strong>QR-KRY-xxx.png</strong> hasil unduhan
          </span>
        </label>
        <input
          :id="fileInputId"
          ref="inputFileRef"
          type="file"
          accept="image/*"
          class="hidden-file-input"
          :disabled="sedangProsesFile"
          @change="prosesUploadGambar"
        />
        <!-- Container tersembunyi khusus scanFile agar tidak bentrok dengan kamera -->
        <div :id="fileReaderElementId" style="display: none;"></div>
      </div>

      <!-- Tombol Tutup di Bawah -->
      <div class="scanner-footer-actions">
        <DsButton
          type="button"
          variant="secondary"
          size="medium"
          @click="tutupModal"
        >
          Tutup
        </DsButton>
      </div>
    </div>
  </DsModal>
</template>

<script setup>
import { ref, computed, watch, nextTick, onBeforeUnmount } from 'vue'
import { Html5Qrcode } from 'html5-qrcode'
import DsModal from './Ds/DsModal.vue'
import DsButton from './Ds/DsButton.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  // 'semua' | 'aset' | 'karyawan'
  targetJenis: {
    type: String,
    default: 'semua'
  },
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:modelValue', 'scanned'])

// ID unik per instance modal agar tidak bentrok jika dipakai di beberapa halaman
const uid = Math.random().toString(36).slice(2, 8)
const cameraElementId = `qr-cam-reader-${uid}`
const fileReaderElementId = `qr-file-reader-${uid}`
const fileInputId = `qr-file-input-${uid}`

const modeScan = ref('kamera')
const pesanError = ref('')
const sedangMemuatKamera = ref(false)
const kameraAktif = ref(false)
const sedangProsesFile = ref(false)
const inputFileRef = ref(null)

let html5QrInstance = null
let sedangTransisiKamera = false

const judulModal = computed(() => {
  if (props.title) return props.title
  if (props.targetJenis === 'aset') return 'Scan QR Code Aset'
  if (props.targetJenis === 'karyawan') return 'Scan QR Code Karyawan'
  return 'Scan QR Code SIMASET'
})

const subjudulModal = computed(() => {
  if (props.subtitle) return props.subtitle
  if (props.targetJenis === 'aset') return 'Arahkan kamera ke stiker QR aset atau unggah gambar QR'
  if (props.targetJenis === 'karyawan') return 'Arahkan kamera ke kartu QR karyawan atau unggah gambar QR'
  return 'Gunakan kamera atau unggah gambar QR aset / karyawan'
})

// Ekstrak jenis ('aset' | 'karyawan' | 'unknown') dan kode ('AST-xxx' / 'KRY-xxx') dari teks QR
function parseIsiQr(teksMentah) {
  const bersih = String(teksMentah || '').trim()

  const cocokAset = bersih.match(/\bAST-\d+\b/i)
  if (cocokAset) {
    return {
      rawText: bersih,
      jenis: 'aset',
      kode: cocokAset[0].toUpperCase()
    }
  }

  const cocokKaryawan = bersih.match(/\bKRY-\d+\b/i)
  if (cocokKaryawan) {
    return {
      rawText: bersih,
      jenis: 'karyawan',
      kode: cocokKaryawan[0].toUpperCase()
    }
  }

  return {
    rawText: bersih,
    jenis: 'unknown',
    kode: bersih
  }
}

function validasiDanKirimHasil(teksMentah) {
  const hasil = parseIsiQr(teksMentah)

  if (hasil.jenis === 'unknown') {
    pesanError.value = 'QR Code tidak dikenali sebagai QR Aset (AST-xxx) maupun QR Karyawan (KRY-xxx).'
    return false
  }

  if (props.targetJenis === 'aset' && hasil.jenis !== 'aset') {
    pesanError.value = `QR yang terbaca adalah QR Karyawan (${hasil.kode}). Silakan scan stiker QR Aset (AST-xxx).`
    return false
  }

  if (props.targetJenis === 'karyawan' && hasil.jenis !== 'karyawan') {
    pesanError.value = `QR yang terbaca adalah QR Aset (${hasil.kode}). Silakan scan kartu QR Karyawan (KRY-xxx).`
    return false
  }

  emit('scanned', hasil)
  tutupModal()
  return true
}

async function hentikanKamera() {
  if (sedangTransisiKamera) return
  sedangTransisiKamera = true
  try {
    if (html5QrInstance) {
      if (kameraAktif.value) {
        try {
          await html5QrInstance.stop()
        } catch {
          // Abaikan jika stream sudah berhenti
        }
      }
      try {
        html5QrInstance.clear()
      } catch {
        // Abaikan jika elemen sudah dibersihkan
      }
      html5QrInstance = null
    }
  } finally {
    kameraAktif.value = false
    sedangMemuatKamera.value = false
    sedangTransisiKamera = false
  }
}

async function mulaiKamera() {
  if (sedangTransisiKamera || kameraAktif.value || !props.modelValue) return
  pesanError.value = ''
  sedangMemuatKamera.value = true
  sedangTransisiKamera = true

  try {
    await nextTick()
    const wadah = document.getElementById(cameraElementId)
    if (!wadah) return

    html5QrInstance = new Html5Qrcode(cameraElementId)
    const config = {
      fps: 10,
      qrbox: { width: 220, height: 220 }
    }

    await html5QrInstance.start(
      { facingMode: 'environment' },
      config,
      async (decodedText) => {
        if (!kameraAktif.value) return
        // Jeda sejenak agar tidak menembak callback berkali-kali
        kameraAktif.value = false
        try {
          await html5QrInstance?.stop()
          html5QrInstance?.clear()
        } catch {
          // Abaikan error stop internal
        }
        html5QrInstance = null

        const valid = validasiDanKirimHasil(decodedText)
        if (!valid && props.modelValue && modeScan.value === 'kamera') {
          // Jika salah jenis QR, nyalakan ulang kamera agar user bisa langsung scan ulang
          setTimeout(() => {
            mulaiKamera()
          }, 400)
        }
      },
      () => {
        // Abaikan error frame kosong saat kamera mencari QR
      }
    )

    kameraAktif.value = true
  } catch (err) {
    console.warn('Kamera tidak dapat diakses:', err)
    kameraAktif.value = false
    html5QrInstance = null
    pesanError.value =
      'Kamera tidak terdeteksi atau izin kamera ditolak. Anda tetap bisa scan lewat tab "Upload Gambar QR".'
  } finally {
    sedangMemuatKamera.value = false
    sedangTransisiKamera = false
  }
}

async function pilihMode(modeBaru) {
  if (modeScan.value === modeBaru) return
  pesanError.value = ''
  modeScan.value = modeBaru

  if (modeBaru === 'kamera') {
    await mulaiKamera()
  } else {
    await hentikanKamera()
  }
}

async function prosesUploadGambar(event) {
  const file = event.target?.files?.[0]
  if (!file) return

  pesanError.value = ''
  sedangProsesFile.value = true

  try {
    await hentikanKamera()
    const fileScanner = new Html5Qrcode(fileReaderElementId)
    const decodedText = await fileScanner.scanFile(file, false)
    try {
      fileScanner.clear()
    } catch {
      // Abaikan
    }
    validasiDanKirimHasil(decodedText)
  } catch {
    pesanError.value =
      'QR Code tidak terbaca dari gambar tersebut. Pastikan gambar jelas dan tidak terpotong.'
  } finally {
    sedangProsesFile.value = false
    if (inputFileRef.value) {
      inputFileRef.value.value = ''
    }
  }
}

function ubahStatusModal(nilaiBaru) {
  emit('update:modelValue', nilaiBaru)
}

function tutupModal() {
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  async (terbuka) => {
    if (terbuka) {
      pesanError.value = ''
      modeScan.value = 'kamera'
      await mulaiKamera()
    } else {
      await hentikanKamera()
    }
  }
)

onBeforeUnmount(() => {
  hentikanKamera()
})
</script>

<style scoped>
.scanner-stack {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.scanner-mode-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 4px;
  background-color: #f1f5f9;
  border-radius: 8px;
}

.mode-tab-btn {
  border: none;
  background: transparent;
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: all 0.15s ease;
}

.mode-tab-btn--active {
  background-color: #ffffff;
  color: #0f172a;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.camera-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.camera-viewport-wrap {
  position: relative;
  width: 100%;
  min-height: 260px;
  border-radius: 10px;
  overflow: hidden;
  background-color: #0f172a;
  border: 1px solid #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.camera-reader-box {
  width: 100%;
}

.camera-overlay-msg {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  text-align: center;
  font-size: 0.84rem;
  color: #e2e8f0;
  background-color: rgba(15, 23, 42, 0.82);
}

.scanner-helper-text {
  margin: 0;
  font-size: 0.78rem;
  color: #64748b;
  text-align: center;
}

.file-scan-section {
  display: flex;
  flex-direction: column;
}

.file-drop-zone {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 190px;
  padding: 20px;
  border: 2px dashed #cbd5e1;
  border-radius: 10px;
  background-color: #f8fafc;
  text-align: center;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease;
}

.file-drop-zone:hover {
  border-color: #2563eb;
  background-color: #eff6ff;
}

.file-drop-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: #0f172a;
}

.file-drop-sub {
  font-size: 0.78rem;
  color: #64748b;
  line-height: 1.4;
}

.hidden-file-input {
  display: none;
}

.scanner-footer-actions {
  display: flex;
  justify-content: flex-end;
  padding-top: 4px;
}
</style>