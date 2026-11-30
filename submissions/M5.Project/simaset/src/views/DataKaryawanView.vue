<template>
  <div class="karyawan-page">
    <!-- Header Halaman & Tombol + Tambah Karyawan di Pojok Kanan -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Data Karyawan</h2>
        <p class="page-subtitle">Kelola data karyawan, divisi, hak dan akses sistem</p>
      </div>
      <DsButton variant="primary" size="medium" @click="bukaModalTambah">
        + Tambah Karyawan
      </DsButton>
    </div>

    <!-- Bar Pencarian & Filter Divisi Otomatis memakai DsInput & DsSelect -->
    <div class="filter-bar">
      <div class="filter-search">
        <DsInput
          v-model="kataKunci"
          placeholder="Cari nama / kode karyawan . . ."
        />
      </div>
      <div class="filter-select">
        <DsSelect
          v-model="filterDivisi"
          :options="opsiFilterDivisi"
        />
      </div>
    </div>

    <!-- Kotak Tabel Utama memakai DsCard -->
    <DsCard variant="outlined" class="table-card">
      <!-- Simulasi Loading Awal atau Loading saat Filter/Option Diubah -->
      <div v-if="isLoading || isFiltering" class="loading-state">
        <p>{{ isLoading ? 'Memuat data karyawan...' : 'Menyaring data karyawan...' }}</p>
      </div>

      <div v-else>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>KODE</th>
                <th>NAMA & ALAMAT</th>
                <th>DIVISI</th>
                <th>ROLE</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in karyawanTersaring" :key="item.kode">
                <td class="col-kode">{{ item.kode }}</td>
                <td>
                  <div class="cell-user">
                    <div class="cell-avatar">{{ item.nama.charAt(0).toUpperCase() }}</div>
                    <div>
                      <div class="cell-nama">{{ item.nama }}</div>
                      <div class="cell-alamat">{{ item.alamat }}</div>
                    </div>
                  </div>
                </td>
                <td class="col-divisi">{{ item.divisi }}</td>
                <td>
                  <span :class="['role-pill', `role-pill--${item.role.toLowerCase()}`]">
                    <span class="role-dot">•</span>
                    <span>{{ item.role }}</span>
                  </span>
                </td>
                <td class="col-aksi">
                  <button type="button" class="btn-edit-link" @click="bukaModalEdit(item)">
                    Edit -&gt;
                  </button>
                </td>
              </tr>
              <tr v-if="karyawanTersaring.length === 0">
                <td colspan="5" class="empty-row">Data karyawan tidak ditemukan.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="table-footer">
          <span>Menampilkan {{ karyawanTersaring.length }} dari {{ daftarKaryawan.length }} Karyawan</span>
        </div>
      </div>
    </DsCard>

    <!-- Overlay Popup Modal Tambah / Edit Karyawan (Sesuai Figma Frame 8) -->
    <div v-if="modalTerbuka" class="modal-backdrop" @click.self="tutupModal">
      <DsCard variant="elevated" class="modal-card">
        <div class="modal-header">
          <div>
            <h3 class="modal-title">
              {{ modeEdit ? 'Edit Data Karyawan' : 'Tambah Data Karyawan' }}
            </h3>
            <p class="modal-subtitle">
              Lengkapi data karyawan, divisi, dan hak akses sistem
            </p>
          </div>
          <button type="button" class="btn-close-modal" @click="tutupModal">X</button>
        </div>

        <form class="modal-form" @submit.prevent="simpanKaryawan">
          <DsInput
            v-model="form.nama"
            label="Nama Lengkap"
            placeholder="Contoh: Rudi Seganata"
          />

          <div class="form-row-2">
            <DsInput
              v-model="form.kode"
              label="Kode Karyawan"
              placeholder="KRY-06"
            />

            <DsSelect
              v-model="pilihanDivisiModal"
              label="Divisi"
              :options="opsiDivisiModal"
            />
          </div>

          <!-- Muncul jika memilih "+ Tambah Divisi Baru..." -->
          <DsInput
            v-if="pilihanDivisiModal === '__BARU__'"
            v-model="divisiBaru"
            label="Nama Divisi Baru"
            placeholder="Contoh: Divisi Masak"
          />

          <DsSelect
            v-model="form.role"
            label="Hak Akses (Role)"
            :options="opsiRole"
          />

          <div class="custom-field">
            <label class="field-label">Alamat Lengkap</label>
            <textarea
              v-model="form.alamat"
              rows="3"
              class="field-textarea"
              placeholder="Tuliskan alamat tempat tinggal karyawan . . ."
              required
            ></textarea>
          </div>

          <!-- Tombol Reset Password khusus saat Mode Edit -->
          <div v-if="modeEdit" class="reset-box">
            <DsButton type="button" variant="warning" size="small" @click="resetPasswordKaryawan">
              Reset Password ke Default (123)
            </DsButton>
          </div>

          <div class="modal-actions">
            <DsButton type="button" variant="secondary" size="medium" @click="tutupModal">
              Batal
            </DsButton>
            <DsButton type="submit" variant="primary" size="medium">
              Simpan Data
            </DsButton>
          </div>
        </form>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import DsButton from '../components/Ds/DsButton.vue'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsSelect from '../components/Ds/DsSelect.vue'

const isLoading = ref(true)
const isFiltering = ref(false)
const kataKunci = ref('')
const filterDivisi = ref('Semua')
const daftarKaryawan = ref([])
const karyawanTersaring = ref([])

const modalTerbuka = ref(false)
const modeEdit = ref(false)
const pilihanDivisiModal = ref('Divisi IT')
const divisiBaru = ref('')

const form = reactive({
  kode: '',
  nama: '',
  divisi: 'Divisi IT',
  role: 'Staff',
  alamat: '',
  email: '',
  password: '123'
})

const opsiRole = [
  { value: 'Staff', label: 'Staff (Karyawan Biasa)' },
  { value: 'Admin', label: 'Admin (Pengelola Aset)' },
  { value: 'Superadmin', label: 'Superadmin (Akses Penuh)' }
]

const dataAwalKaryawan = [
  {
    kode: 'KRY-01',
    nama: 'Agus Supriadidi',
    alamat: 'Jl. Raden Patah No. 11, Batam Center',
    divisi: 'Divisi IT',
    role: 'Superadmin',
    email: 'superadmin@simaset.id',
    password: '123'
  },
  {
    kode: 'KRY-02',
    nama: 'Bambang Yudi Sadeo',
    alamat: 'Bengkong Langit, blok B no 223',
    divisi: 'Divisi IT',
    role: 'Admin',
    email: 'admin@simaset.id',
    password: '123'
  },
  {
    kode: 'KRY-03',
    nama: 'Mariana Budy',
    alamat: 'Taman Raya thp 3, Batam Kota',
    divisi: 'Divisi Keuangan',
    role: 'Staff',
    email: 'staff@simaset.id',
    password: '123'
  },
  {
    kode: 'KRY-04',
    nama: 'Alex Santoso',
    alamat: 'Bengkong Harapan II Blok P no. 161',
    divisi: 'Divisi Operasional',
    role: 'Staff',
    email: 'alex@simaset.id',
    password: '123'
  },
  {
    kode: 'KRY-05',
    nama: 'Rina Kusuma',
    alamat: 'Komp. Orchid Blok D no. 2',
    divisi: 'Divisi Sales',
    role: 'Staff',
    email: 'rina@simaset.id',
    password: '123'
  }
]

function jalankanFilter() {
  karyawanTersaring.value = daftarKaryawan.value.filter((item) => {
    const cocokCari =
      item.nama.toLowerCase().includes(kataKunci.value.toLowerCase()) ||
      item.kode.toLowerCase().includes(kataKunci.value.toLowerCase())

    const cocokDivisi =
      filterDivisi.value === 'Semua' || item.divisi === filterDivisi.value

    return cocokCari && cocokDivisi
  })
}

onMounted(() => {
  setTimeout(() => {
    const tersimpan = localStorage.getItem('simaset_karyawan')
    if (tersimpan) {
      daftarKaryawan.value = JSON.parse(tersimpan)
    } else {
      daftarKaryawan.value = dataAwalKaryawan
      localStorage.setItem('simaset_karyawan', JSON.stringify(dataAwalKaryawan))
    }
    jalankanFilter()
    isLoading.value = false
  }, 600)
})

let timerFilter = null
watch([kataKunci, filterDivisi], () => {
  isFiltering.value = true
  clearTimeout(timerFilter)
  timerFilter = setTimeout(() => {
    jalankanFilter()
    isFiltering.value = false
  }, 500)
})

const daftarDivisiUnik = computed(() => {
  const semuaDivisi = daftarKaryawan.value.map((k) => k.divisi.trim()).filter(Boolean)
  return [...new Set(semuaDivisi)]
})

const opsiFilterDivisi = computed(() => {
  const awal = [{ value: 'Semua', label: 'Divisi: Semua' }]
  const dinamis = daftarDivisiUnik.value.map((div) => ({
    value: div,
    label: div
  }))
  return [...awal, ...dinamis]
})

const opsiDivisiModal = computed(() => {
  const dinamis = daftarDivisiUnik.value.map((div) => ({
    value: div,
    label: div
  }))
  return [
    ...dinamis,
    { value: '__BARU__', label: '+ Tambah Divisi Baru...' }
  ]
})

function buatKodeOtomatis() {
  const nomorBerikutnya = daftarKaryawan.value.length + 1
  return `KRY-${String(nomorBerikutnya).padStart(2, '0')}`
}

function bukaModalTambah() {
  modeEdit.value = false
  form.kode = buatKodeOtomatis()
  form.nama = ''
  pilihanDivisiModal.value = daftarDivisiUnik.value[0] || 'Divisi IT'
  divisiBaru.value = ''
  form.role = 'Staff'
  form.alamat = ''
  form.email = ''
  form.password = '123'
  modalTerbuka.value = true
}

function bukaModalEdit(item) {
  modeEdit.value = true
  form.kode = item.kode
  form.nama = item.nama
  pilihanDivisiModal.value = item.divisi
  divisiBaru.value = ''
  form.role = item.role
  form.alamat = item.alamat
  form.email = item.email || `${item.kode.toLowerCase()}@simaset.id`
  form.password = item.password || '123'
  modalTerbuka.value = true
}

function tutupModal() {
  modalTerbuka.value = false
}

function simpanKaryawan() {
  if (!form.nama.trim()) return

  const divisiFinal =
    pilihanDivisiModal.value === '__BARU__'
      ? divisiBaru.value.trim()
      : pilihanDivisiModal.value

  if (!divisiFinal) return
  form.divisi = divisiFinal

  if (modeEdit.value) {
    const index = daftarKaryawan.value.findIndex((k) => k.kode === form.kode)
    if (index !== -1) {
      daftarKaryawan.value[index] = { ...form }
    }
  } else {
    const emailOtomatis = `${form.kode.toLowerCase()}@simaset.id`
    daftarKaryawan.value.push({
      ...form,
      email: emailOtomatis,
      password: '123'
    })
  }

  localStorage.setItem('simaset_karyawan', JSON.stringify(daftarKaryawan.value))
  jalankanFilter()
  tutupModal()
}

function resetPasswordKaryawan() {
  form.password = '123'
  alert(`Password untuk ${form.nama} (${form.kode}) berhasil direset ke: 123`)
}
</script>

<style scoped>
.karyawan-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}

.page-title {
  margin: 0;
  font-size: 1.35rem;
  font-weight: 700;
  color: #0f172a;
}

.page-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.85rem;
  color: #64748b;
}

.filter-bar {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}

.filter-search {
  width: 280px;
  max-width: 100%;
}

.filter-select {
  width: 220px;
  max-width: 100%;
}

.filter-bar :deep(.ds-input-group),
.filter-bar :deep(.ds-select-group) {
  margin-bottom: 0;
}

.table-card {
  padding: 0 !important;
  overflow: hidden;
  background-color: #ffffff;
}

.loading-state {
  padding: 36px;
  text-align: center;
  color: #64748b;
  font-size: 0.9rem;
}

.table-responsive {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table th {
  background-color: #f8fafc;
  color: #64748b;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.5px;
  padding: 14px 18px;
  border-bottom: 1px solid #e2e8f0;
  white-space: nowrap;
}

.data-table td {
  padding: 14px 18px;
  border-bottom: 1px solid #f1f5f9;
  font-size: 0.88rem;
  color: #334155;
  vertical-align: middle;
}

.col-kode {
  font-weight: 600;
  color: #475569;
  white-space: nowrap;
}

.cell-user {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cell-avatar {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #2563eb;
  font-weight: 700;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cell-nama {
  font-weight: 600;
  color: #0f172a;
}

.cell-alamat {
  font-size: 0.78rem;
  color: #64748b;
  margin-top: 2px;
}

.col-divisi {
  color: #334155;
  font-weight: 500;
  white-space: nowrap;
}

/* Kapsul Role Sejajar 1 Baris (Sesuai Figma Frame 7) */
.role-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 600;
  white-space: nowrap;
}

.role-dot {
  font-size: 0.9rem;
  line-height: 1;
}

.role-pill--superadmin {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.role-pill--admin {
  background-color: #dcfce7;
  color: #15803d;
}

.role-pill--staff {
  background-color: #f1f5f9;
  color: #475569;
}

.col-aksi {
  white-space: nowrap;
}

.btn-edit-link {
  background: none;
  border: none;
  color: #2563eb;
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  padding: 4px 6px;
  white-space: nowrap;
}

.btn-edit-link:hover {
  text-decoration: underline;
}

.empty-row {
  text-align: center;
  padding: 28px !important;
  color: #64748b;
}

.table-footer {
  padding: 14px 20px;
  font-size: 0.8rem;
  color: #64748b;
  background-color: #ffffff;
}

/* Popup Modal Backdrop & Card (Sesuai Figma Frame 8) */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 50;
}

.modal-card {
  width: 100%;
  max-width: 500px;
  background-color: #ffffff;
  border-radius: 16px !important;
  padding: 0 !important;
  overflow: hidden;
  box-sizing: border-box;
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px 16px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.modal-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
}

.modal-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.8rem;
  color: #64748b;
}

.btn-close-modal {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 8px;
}

.modal-form {
  padding: 20px 24px 24px 24px;
  display: flex;
  flex-direction: column;
}

/* Memastikan input di dalam DsInput & DsSelect tidak melebar keluar modal */
.modal-form :deep(input),
.modal-form :deep(select) {
  width: 100%;
  box-sizing: border-box;
}

.form-row-2 {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 12px;
}

.custom-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 16px;
}

.field-label {
  color: var(--color-text, #212529);
  font-weight: 600;
  font-size: 0.9rem;
}

.field-textarea {
  width: 100%;
  box-sizing: border-box;
  background-color: var(--color-surface, #ffffff);
  color: var(--color-text, #212529);
  border: 1px solid var(--color-border, #6c757d);
  padding: 10px 14px;
  border-radius: 6px;
  outline: none;
  font-size: 0.95rem;
  font-family: inherit;
}

.field-textarea:focus {
  border-color: var(--color-navy-500, #007bff);
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.reset-box {
  margin-bottom: 16px;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}
</style>