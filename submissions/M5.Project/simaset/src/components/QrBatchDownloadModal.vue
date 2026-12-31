<template>
  <DsModal
    :modelValue="modelValue"
    :title="title"
    :subtitle="subtitle"
    @update:modelValue="ubahStatusModal"
  >
    <div class="batch-qr-stack">
      <!-- Pesan Error jika gagal export -->
      <div v-if="pesanError" class="alert-error">
        {{ pesanError }}
      </div>

      <!-- Notifikasi Sukses setelah file berhasil diunduh -->
      <div v-if="pesanSukses" class="batch-success-banner">
        {{ pesanSukses }}
      </div>

      <!-- Bar Pencarian & Filter Grup (Kategori / Divisi) + Tombol Reset Khusus HP -->
      <div class="batch-filter-row">
        <div class="batch-search-box">
          <DsInput
            v-model="kataKunci"
            :placeholder="`Cari kode atau nama ${labelItem}...`"
          />
        </div>
        <div v-if="daftarGrupUnik.length > 1 || adaFilterAktif" class="batch-select-row">
          <div v-if="daftarGrupUnik.length > 1" class="batch-select-box">
            <select
              v-model="filterGrup"
              class="batch-group-select"
              :aria-label="`Filter grup ${labelItem}`"
            >
              <option value="Semua">Semua ({{ items.length }})</option>
              <option v-for="grup in daftarGrupUnik" :key="grup" :value="grup">
                {{ grup }}
              </option>
            </select>
          </div>
          <button
            v-if="adaFilterAktif"
            type="button"
            class="btn-reset-hp"
            :disabled="sedangExport"
            @click="resetFilter"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Bar Kontrol Pilih Semua & Info Jumlah Terpilih -->
      <div class="batch-toolbar">
        <span class="batch-count-text">
          Terpilih: <strong>{{ kodeTerpilih.length }}</strong> dari {{ items.length }} {{ labelItem }}
        </span>

        <div class="batch-toolbar-btns">
          <button
            type="button"
            class="batch-text-btn"
            :disabled="itemsTersaring.length === 0 || semuaHasilTerpilih || sedangExport"
            @click="pilihSemuaHasil"
          >
            Pilih Semua ({{ itemsTersaring.length }})
          </button>
          <button
            v-if="kodeTerpilih.length > 0"
            type="button"
            class="batch-text-btn batch-text-btn--danger"
            :disabled="sedangExport"
            @click="bersihkanPilihan"
          >
            Reset
          </button>
        </div>
      </div>

      <!-- Daftar Item dengan Checkbox, Kode, & Nama -->
      <div v-if="itemsTersaring.length === 0" class="batch-empty-box">
        <p style="margin: 0 0 10px 0;">
          Tidak ada data {{ labelItem }} yang cocok dengan pencarian.
        </p>
        <DsButton
          v-if="adaFilterAktif"
          type="button"
          variant="secondary"
          size="small"
          @click="resetFilter"
        >
          Reset Pencarian
        </DsButton>
      </div>

      <div v-else class="batch-checklist-box">
        <label
          v-for="item in itemsTersaring"
          :key="item.kode"
          :class="['batch-check-item', { 'batch-check-item--selected': isTerpilih(item.kode) }]"
        >
          <input
            type="checkbox"
            class="batch-checkbox"
            :checked="isTerpilih(item.kode)"
            :disabled="sedangExport"
            @change="togglePilihItem(item.kode)"
          />
          <span class="batch-kode-pill">{{ item.kode }}</span>
          <div class="batch-item-info">
            <div class="batch-item-name" :title="item.nama">{{ item.nama }}</div>
            <div v-if="item.keterangan" class="batch-item-sub" :title="item.keterangan">
              {{ item.keterangan }}
            </div>
          </div>
        </label>
      </div>

      <!-- Switch Format File: ZIP (PNG) vs PDF (Siap Cetak) -->
      <div class="batch-format-switch-box">
        <div class="batch-switch-tabs" role="tablist" aria-label="Pilih format file unduhan QR">
          <button
            type="button"
            role="tab"
            :aria-selected="formatUnduh === 'zip'"
            :class="['batch-switch-tab', { 'batch-switch-tab--active': formatUnduh === 'zip' }]"
            :disabled="sedangExport"
            @click="pilihFormatUnduh('zip')"
          >
            ZIP (PNG)
          </button>
          <button
            type="button"
            role="tab"
            :aria-selected="formatUnduh === 'pdf'"
            :class="['batch-switch-tab', { 'batch-switch-tab--active': formatUnduh === 'pdf' }]"
            :disabled="sedangExport"
            @click="pilihFormatUnduh('pdf')"
          >
            PDF (Siap Cetak)
          </button>
        </div>

        <!-- Dropdown Ukuran Cetak PDF A4 (Hanya muncul saat switch berada di PDF) -->
        <div v-if="formatUnduh === 'pdf'" class="batch-pdf-size-row">
          <label for="select-ukuran-pdf" class="batch-pdf-size-label">
            Ukuran Cetak (A4):
          </label>
          <select
            id="select-ukuran-pdf"
            v-model="ukuranPdfDipilih"
            class="batch-pdf-size-select"
            :disabled="sedangExport"
          >
            <option
              v-for="opsi in OPSI_UKURAN_PDF"
              :key="opsi.value"
              :value="opsi.value"
            >
              {{ opsi.label }}
            </option>
          </select>
        </div>
      </div>

      <!-- Footer Tombol Aksi: Tutup & 1 Tombol Unduh Sesuai Format Switch -->
      <div class="batch-footer-actions">
        <DsButton
          type="button"
          variant="secondary"
          size="medium"
          :disabled="sedangExport"
          @click="tutupModal"
        >
          Tutup
        </DsButton>

        <DsButton
          type="button"
          variant="primary"
          size="medium"
          :disabled="itemTerpilihLengkap.length === 0 || sedangExport"
          @click="prosesUnduh"
        >
          {{ labelTombolUnduh }}
        </DsButton>
      </div>
    </div>
  </DsModal>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import DsModal from './Ds/DsModal.vue'
import DsButton from './Ds/DsButton.vue'
import DsInput from './Ds/DsInput.vue'
import {
  OPSI_UKURAN_PDF,
  unduhQrSebagaiZip,
  unduhQrSebagaiPdf
} from '../utils/qrBatchExport'

// 1. Definisi props & emit modal reusable (dipakai di Daftar Aset & Data Karyawan)
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: 'Unduh QR Code Massal'
  },
  subtitle: {
    type: String,
    default: 'Pilih satu, beberapa, atau seluruh item untuk diunduh sebagai ZIP (PNG) atau PDF siap cetak'
  },
  items: {
    type: Array,
    default: () => []
  },
  labelItem: {
    type: String,
    default: 'item'
  },
  namaFileDasar: {
    type: String,
    default: 'QR-SIMASET'
  }
})

const emit = defineEmits(['update:modelValue'])

// 2. State pencarian, filter grup (kategori/divisi), pilihan checkbox, switch format, & progres export
const kataKunci = ref('')
const filterGrup = ref('Semua')
const kodeTerpilih = ref([])
const formatUnduh = ref('zip') // 'zip' | 'pdf' (default awal ZIP)
const ukuranPdfDipilih = ref('standar')
const pesanError = ref('')
const pesanSukses = ref('')
const sedangExport = ref(false)
const progresExport = reactive({
  selesai: 0,
  total: 0
})

// Deteksi apakah ada pencarian atau filter kategori/divisi yang sedang aktif
const adaFilterAktif = computed(
  () => Boolean(kataKunci.value.trim()) || filterGrup.value !== 'Semua'
)

function resetFilter() {
  kataKunci.value = ''
  filterGrup.value = 'Semua'
}

function pilihFormatUnduh(formatBaru) {
  if (sedangExport.value || formatUnduh.value === formatBaru) return
  pesanError.value = ''
  pesanSukses.value = ''
  formatUnduh.value = formatBaru
}

// Label dinamis tombol unduh sesuai switch aktif (ZIP atau PDF) & progres real-time
const labelTombolUnduh = computed(() => {
  const labelFormat = formatUnduh.value === 'pdf' ? 'PDF' : 'ZIP'
  if (sedangExport.value) {
    return progresExport.total > 0
      ? `Memproses ${progresExport.selesai}/${progresExport.total}...`
      : `Menyiapkan ${labelFormat}...`
  }
  return `Unduh ${labelFormat} (${itemTerpilihLengkap.value.length})`
})

// 3. Daftar grup unik (Kategori Aset / Divisi Karyawan) untuk dropdown filter
const daftarGrupUnik = computed(() => {
  const unik = [...new Set(props.items.map((item) => String(item.grup || '').trim()).filter(Boolean))]
  return unik
})

// 4. Penyaringan daftar item berdasarkan kata kunci dan grup terpilih
const itemsTersaring = computed(() => {
  const query = kataKunci.value.trim().toLowerCase()
  return props.items.filter((item) => {
    const cocokGrup = filterGrup.value === 'Semua' || item.grup === filterGrup.value
    if (!cocokGrup) return false
    if (!query) return true

    return (
      String(item.kode || '').toLowerCase().includes(query) ||
      String(item.nama || '').toLowerCase().includes(query) ||
      String(item.keterangan || '').toLowerCase().includes(query)
    )
  })
})

// 5. Data lengkap item yang sedang dicentang & helper kontrol checkbox
const itemTerpilihLengkap = computed(() => {
  const setKode = new Set(kodeTerpilih.value)
  return props.items.filter((item) => setKode.has(item.kode))
})

const semuaHasilTerpilih = computed(() => {
  if (itemsTersaring.value.length === 0) return false
  const setKode = new Set(kodeTerpilih.value)
  return itemsTersaring.value.every((item) => setKode.has(item.kode))
})

function isTerpilih(kode) {
  return kodeTerpilih.value.includes(kode)
}

function togglePilihItem(kode) {
  pesanSukses.value = ''
  if (isTerpilih(kode)) {
    kodeTerpilih.value = kodeTerpilih.value.filter((k) => k !== kode)
  } else {
    kodeTerpilih.value = [...kodeTerpilih.value, kode]
  }
}

function pilihSemuaHasil() {
  pesanSukses.value = ''
  const gabungan = new Set(kodeTerpilih.value)
  itemsTersaring.value.forEach((item) => gabungan.add(item.kode))
  kodeTerpilih.value = [...gabungan]
}

function bersihkanPilihan() {
  pesanSukses.value = ''
  kodeTerpilih.value = []
}

// 6. Eksekusi unduhan massal sesuai format yang dipilih pada switch (ZIP atau PDF)
async function prosesUnduh() {
  const daftarDipilih = itemTerpilihLengkap.value
  if (daftarDipilih.length === 0 || sedangExport.value) return

  const formatAktif = formatUnduh.value
  pesanError.value = ''
  pesanSukses.value = ''
  sedangExport.value = true
  progresExport.selesai = 0
  progresExport.total = daftarDipilih.length

  const perbaruiProgres = (selesai, total) => {
    progresExport.selesai = selesai
    progresExport.total = total
  }

  try {
    let namaFileHasil = ''
    if (formatAktif === 'zip') {
      namaFileHasil = await unduhQrSebagaiZip(
        daftarDipilih,
        `${props.namaFileDasar}.zip`,
        perbaruiProgres
      )
    } else {
      namaFileHasil = await unduhQrSebagaiPdf(
        daftarDipilih,
        `${props.title} (${daftarDipilih.length} ${props.labelItem})`,
        `${props.namaFileDasar}.pdf`,
        perbaruiProgres,
        ukuranPdfDipilih.value
      )
    }

    pesanSukses.value = `Berhasil mengunduh ${daftarDipilih.length} label QR (${namaFileHasil}).`
  } catch (err) {
    console.error('Gagal mengekspor QR massal:', err)
    pesanError.value = `Terjadi kendala saat menyiapkan file ${formatAktif.toUpperCase()}. Silakan coba lagi.`
  } finally {
    sedangExport.value = false
    progresExport.selesai = 0
    progresExport.total = 0
  }
}

// 7. Kontrol buka/tutup modal & reset state otomatis saat modal dibuka
function ubahStatusModal(nilaiBaru) {
  if (sedangExport.value) return
  emit('update:modelValue', nilaiBaru)
}

function tutupModal() {
  if (sedangExport.value) return
  emit('update:modelValue', false)
}

watch(
  () => props.modelValue,
  (terbuka) => {
    if (terbuka) {
      kataKunci.value = ''
      filterGrup.value = 'Semua'
      kodeTerpilih.value = []
      formatUnduh.value = 'zip'
      ukuranPdfDipilih.value = 'standar'
      pesanError.value = ''
      pesanSukses.value = ''
      sedangExport.value = false
      progresExport.selesai = 0
      progresExport.total = 0
    }
  }
)
</script>

<style scoped>
.batch-qr-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  min-width: 0;
}

.batch-success-banner {
  padding: 9px 12px;
  border-radius: 8px;
  background-color: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.4;
}

.batch-filter-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.batch-search-box {
  flex: 1;
  min-width: 0;
}

.batch-select-row {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.batch-select-box {
  width: 165px;
  flex-shrink: 0;
}

.batch-group-select {
  width: 100%;
  height: 40px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  font-size: 0.82rem;
  font-weight: 500;
  color: #1e293b;
  outline: none;
  cursor: pointer;
}

.batch-group-select:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}

.btn-reset-hp {
  display: none;
}

.batch-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 12px;
  border-radius: 8px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.batch-count-text {
  font-size: 0.8rem;
  color: #475569;
}

.batch-toolbar-btns {
  display: flex;
  align-items: center;
  gap: 10px;
}

.batch-text-btn {
  border: none;
  background: transparent;
  padding: 2px 4px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #2563eb;
  cursor: pointer;
}

.batch-text-btn:hover:not(:disabled) {
  text-decoration: underline;
}

.batch-text-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.batch-text-btn--danger {
  color: #dc2626;
}

.batch-empty-box {
  padding: 24px 16px;
  text-align: center;
  font-size: 0.84rem;
  color: #64748b;
  border: 1px dashed #cbd5e1;
  border-radius: 10px;
  background-color: #f8fafc;
}

.batch-checklist-box {
  max-height: 200px;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 6px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  background-color: #ffffff;
}

.batch-check-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.12s ease, border-color 0.12s ease;
}

.batch-check-item:hover {
  background-color: #f8fafc;
}

.batch-check-item--selected {
  background-color: #eff6ff;
  border-color: #bfdbfe;
}

/* Override aturan .ds-modal-body :deep(input) { width: 100% } pada DsModal.vue */
input.batch-checkbox {
  width: 16px !important;
  min-width: 16px !important;
  max-width: 16px !important;
  height: 16px !important;
  margin: 0 !important;
  padding: 0 !important;
  accent-color: #2563eb;
  cursor: pointer;
  flex: 0 0 16px;
}

.batch-kode-pill {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.74rem;
  font-weight: 700;
  text-align: center;
  min-width: 68px;
  padding: 3px 7px;
  border-radius: 6px;
  background-color: #f1f5f9;
  color: #0f172a;
  border: 1px solid #cbd5e1;
  flex-shrink: 0;
}

.batch-check-item--selected .batch-kode-pill {
  background-color: #dbeafe;
  border-color: #93c5fd;
  color: #1d4ed8;
}

.batch-item-info {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.batch-item-name {
  font-size: 0.84rem;
  font-weight: 600;
  color: #0f172a;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.batch-item-sub {
  font-size: 0.73rem;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Switch Format Unduhan & Opsi Ukuran PDF */
.batch-format-switch-box {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border-radius: 10px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
}

.batch-switch-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 3px;
  border-radius: 8px;
  background-color: #e2e8f0;
}

.batch-switch-tab {
  border: none;
  border-radius: 6px;
  padding: 7px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #475569;
  background-color: transparent;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.batch-switch-tab:hover:not(:disabled):not(.batch-switch-tab--active) {
  color: #0f172a;
}

.batch-switch-tab--active {
  background-color: #ffffff;
  color: #1d4ed8;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}

.batch-switch-tab:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.batch-pdf-size-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 2px;
}

.batch-pdf-size-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #334155;
  white-space: nowrap;
  flex-shrink: 0;
}

.batch-pdf-size-select {
  flex: 1;
  min-width: 0;
  height: 36px;
  padding: 0 8px;
  border-radius: 7px;
  border: 1px solid #cbd5e1;
  background-color: #ffffff;
  font-size: 0.78rem;
  font-weight: 500;
  color: #0f172a;
  outline: none;
  cursor: pointer;
}

.batch-pdf-size-select:focus {
  border-color: #2563eb;
}

.batch-footer-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 6px;
  border-top: 1px solid #f1f5f9;
}

@media (max-width: 520px) {
  .batch-filter-row {
    flex-direction: column;
    align-items: stretch;
  }

  .batch-select-row {
    width: 100%;
  }

  .batch-select-box {
    flex: 1;
    width: auto;
    min-width: 0;
  }

  .btn-reset-hp {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 40px;
    padding: 0 12px;
    font-size: 0.78rem;
    font-weight: 600;
    color: #334155;
    background-color: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .btn-reset-hp:hover:not(:disabled) {
    background-color: #e2e8f0;
    color: #0f172a;
  }

  .btn-reset-hp:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .batch-pdf-size-row {
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
  }

  .batch-footer-actions {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .batch-footer-actions :deep(button) {
    width: 100%;
    justify-content: center;
  }
}
</style>