<template>
  <div class="page-section">
    <!-- Header Judul & Tombol Aksi (Khusus Admin 1 & Superadmin) -->
    <div class="page-header">
      <div>
        <h2 class="page-title">Daftar Aset ({{ asetStore.daftarAset.length }})</h2>
        <p class="page-subtitle">Kelola seluruh aset beserta status ketersediaannya</p>
      </div>
      <div v-if="bisaKelolaAset" class="page-header-actions">
        <DsButton
          variant="secondary"
          size="medium"
          :disabled="asetStore.daftarAset.length === 0"
          @click="modalUnduhQrMassalTerbuka = true"
        >
          Unduh QR Massal
        </DsButton>
        <DsButton
          variant="primary"
          size="medium"
          @click="bukaModalTambahAset"
        >
          + Tambah Aset
        </DsButton>
      </div>
    </div>

    <!-- Notifikasi Sukses Tambah Aset -->
    <div
      v-if="pesanSukses"
      class="status-pill status-pill--green"
      style="border-radius:8px; padding:10px 14px;"
    >
      {{ pesanSukses }}
    </div>

    <!-- Bar Pencarian & Filter Status -->
    <div class="filter-bar">
      <div class="filter-search">
        <DsInput v-model="kataKunci" placeholder="Cari nama aset . . ." />
      </div>
      <div class="filter-select-row">
        <div class="filter-select">
          <DsSelect v-model="filterStatus" :options="opsiFilterStatus" />
        </div>
        <button
          v-if="adaFilterAktif"
          type="button"
          class="btn-reset-hp"
          @click="resetFilter"
        >
          Reset
        </button>
      </div>
    </div>

    <!-- Kartu Tabel Data Aset -->
    <DsCard variant="outlined" class="table-card">
      <!-- State 1: Skeleton Loading saat pertama buka atau saat menyaring -->
      <div v-if="isLoading || isFiltering" class="table-responsive" aria-busy="true">
        <table class="data-table">
          <thead>
            <tr>
              <th>KODE</th>
              <th>NAMA ASET</th>
              <th>KATEGORI</th>
              <th>STATUS</th>
              <th>AKSI</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="n in itemPerHalaman" :key="`skel-aset-${n}`">
              <td class="text-nowrap">
                <span class="skeleton-box skeleton-kode"></span>
              </td>
              <td>
                <div class="aset-item-cell">
                  <div class="skeleton-box skeleton-thumb"></div>
                  <div class="skeleton-text-group">
                    <span class="skeleton-box skeleton-title"></span>
                    <span class="skeleton-box skeleton-sub"></span>
                  </div>
                </div>
              </td>
              <td class="text-nowrap">
                <span class="skeleton-box skeleton-kategori"></span>
              </td>
              <td class="text-nowrap">
                <span class="skeleton-box skeleton-pill"></span>
              </td>
              <td class="text-nowrap">
                <span class="skeleton-box skeleton-aksi"></span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- State 2: Empty State Informatif jika hasil kosong -->
      <div v-else-if="asetTersaring.length === 0" class="loading-state">
        <p class="font-semibold" style="color:#0f172a; margin-bottom:6px;">
          {{ asetStore.daftarAset.length === 0 ? 'Belum ada data aset terdaftar' : 'Aset tidak ditemukan' }}
        </p>
        <p style="margin-bottom:14px;">
          {{
            asetStore.daftarAset.length === 0
              ? 'Tambahkan aset pertama perusahaan untuk mulai mengelola inventaris.'
              : `Tidak ada aset yang cocok dengan kata kunci "${kataKunci}" atau filter "${labelFilterAktif}".`
          }}
        </p>
        <div style="display:flex; justify-content:center; gap:8px;">
          <DsButton
            v-if="asetStore.daftarAset.length > 0"
            variant="secondary"
            size="small"
            @click="resetFilter"
          >
            Reset Filter
          </DsButton>
          <DsButton
            v-if="bisaKelolaAset"
            variant="primary"
            size="small"
            @click="bukaModalTambahAset"
          >
            + Tambah Aset
          </DsButton>
        </div>
      </div>

      <!-- State 3: Tabel Aset + Paginasi -->
      <div v-else>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>KODE</th>
                <th>NAMA ASET</th>
                <th>KATEGORI</th>
                <th>STATUS</th>
                <th>AKSI</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in asetPerHalaman" :key="item.id">
                <td class="font-semibold text-nowrap">
                  <span class="kode-aset-wrap">
                    <span>{{ item.id }}</span>
                    <span
                      v-if="item.kondisi === 'Rusak Ringan' && item.status !== 'Perbaikan'"
                      class="kode-warning-badge"
                      title="Kondisi fisik: Rusak Ringan"
                      aria-label="Kondisi fisik: Rusak Ringan"
                    >
                      !
                    </span>
                  </span>
                </td>
                <td>
                  <div class="aset-item-cell">
                    <div class="aset-thumb-box"></div>
                    <div>
                      <div class="font-semibold" style="color:#0f172a;">{{ item.nama }}</div>
                      <div style="font-size:0.76rem; color:#94a3b8;">{{ item.lokasi }}</div>
                      <div
                        v-if="item.status === 'Dipinjam' && infoPinjamAktif(item.id)"
                        class="aset-pinjam-meta"
                      >
                        <span
                          v-if="infoPinjamAktif(item.id).terlambat"
                          class="estimasi-late-chip"
                        >
                          • Melewati Estimasi (Batas: {{ formatTanggal(infoPinjamAktif(item.id).estimasiKembali) }})
                        </span>
                        <span v-else class="estimasi-normal-text">
                          Dipinjam {{ infoPinjamAktif(item.id).namaPeminjam }}
                          <template v-if="infoPinjamAktif(item.id).punyaEstimasi">
                            &bull; Est: {{ formatTanggal(infoPinjamAktif(item.id).estimasiKembali) }}
                          </template>
                        </span>
                      </div>
                      <div
                        v-else-if="isSedangDiperbaiki(item) && infoPerbaikanAktif(item.id)?.punyaEstimasi"
                        class="aset-pinjam-meta"
                      >
                        <span class="estimasi-info-text">
                          Est. Selesai: {{ formatTanggal(infoPerbaikanAktif(item.id).estimasiKembali) }}
                        </span>
                      </div>
                    </div>
                  </div>
                </td>
                <td class="text-nowrap">{{ item.kategori }}</td>
                <td class="text-nowrap">
                  <div class="status-cell-stack">
                    <span :class="['status-pill', warnaStatusItem(item)]">
                      • {{ labelStatusItem(item) }}
                    </span>
                    <span
                      v-if="item.kondisi === 'Rusak Ringan' && item.status !== 'Perbaikan'"
                      class="kondisi-ringan-chip"
                    >
                      Kondisi: Rusak Ringan
                    </span>
                  </div>
                </td>
                <td class="text-nowrap">
                  <button
                    type="button"
                    class="action-link"
                    @click="bukaDetailAset(item.id)"
                  >
                    Detail -&gt;
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <DsPagination
          v-model:currentPage="halamanAktif"
          :totalItems="asetTersaring.length"
          :perPage="itemPerHalaman"
          labelItem="aset"
        />
      </div>
    </DsCard>

    <!-- Modal Popup Tambah Aset -->
    <FormAsetModal
      v-model="modalTambahAsetTerbuka"
      @saved="setelahTambahAset"
    />

    <!-- Modal Popup Unduh QR Code Massal (ZIP / PDF) -->
    <QrBatchDownloadModal
      v-if="bisaKelolaAset"
      v-model="modalUnduhQrMassalTerbuka"
      title="Unduh QR Code Aset"
      subtitle="Pilih satu, beberapa, atau seluruh aset untuk diunduh sebagai ZIP (PNG) atau PDF siap cetak"
      :items="daftarItemQrAset"
      label-item="aset"
      nama-file-dasar="QR-Aset-SIMASET"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAsetStore } from '../stores/asetStore'
import { usePeminjamanStore, ambilTanggalHariIniLokal } from '../stores/peminjamanStore'
import { useFormat } from '../composables/useFormat'
import { useAuth } from '../composables/useAuth'
import DsButton from '../components/Ds/DsButton.vue'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsSelect from '../components/Ds/DsSelect.vue'
import DsPagination from '../components/Ds/DsPagination.vue'
import FormAsetModal from '../components/FormAsetModal.vue'
import QrBatchDownloadModal from '../components/QrBatchDownloadModal.vue'

// 1. Inisialisasi route, router, Pinia store aset & peminjaman, formatter, & hak akses
const route = useRoute()
const router = useRouter()
const asetStore = useAsetStore()
const peminjamanStore = usePeminjamanStore()
const { formatTanggal } = useFormat()
const { bisaKelolaAset } = useAuth()

// 2. State untuk loading, pencarian, filter status/kondisi, paginasi, & modal
const isLoading = ref(true)
const isFiltering = ref(false)
const kataKunci = ref(typeof route.query.q === 'string' ? route.query.q : '')
const filterStatus = ref(typeof route.query.status === 'string' ? route.query.status : 'Semua')
const asetTersaring = ref([])
const halamanAwalQuery = Number(route.query.page)
const halamanAktif = ref(Number.isInteger(halamanAwalQuery) && halamanAwalQuery > 0 ? halamanAwalQuery : 1)
const itemPerHalaman = 5
const modalTambahAsetTerbuka = ref(false)
const modalUnduhQrMassalTerbuka = ref(false)
const pesanSukses = ref('')

// 3. Helper status filter aktif & pengecekan log perbaikan / peminjaman aktif
const adaFilterAktif = computed(
  () => Boolean(kataKunci.value.trim()) || filterStatus.value !== 'Semua'
)

const labelFilterAktif = computed(() => {
  if (filterStatus.value === 'PerluTindakLanjut') return 'Perlu Tindak Lanjut'
  if (filterStatus.value === 'Perbaikan') return 'Maintenance'
  return filterStatus.value
})

function infoPerbaikanAktif(idAset) {
  const log = peminjamanStore.daftarPeminjaman.find(
    (p) =>
      String(p.kodeAset || '').toLowerCase() === String(idAset || '').toLowerCase() &&
      p.status === 'Maintenance' &&
      !p.tglKembali
  )
  if (!log) return null
  const estimasi = String(log.estimasiKembali || '').trim()
  return {
    namaPeminjam: log.namaPeminjam,
    estimasiKembali: estimasi,
    punyaEstimasi: Boolean(estimasi && estimasi !== '-')
  }
}

function isMenungguPerbaikan(item) {
  if (item?.status !== 'Perbaikan') return false
  const info = infoPerbaikanAktif(item.id)
  return info?.namaPeminjam === 'Admin Peminjaman'
}

function isSedangDiperbaiki(item) {
  return item?.status === 'Perbaikan' && !isMenungguPerbaikan(item)
}

function infoPinjamAktif(idAset) {
  const aktif = peminjamanStore.peminjamanAktifByAset(idAset)
  if (!aktif) return null
  const estimasi = String(aktif.estimasiKembali || '').trim()
  const punyaEstimasi = Boolean(estimasi && estimasi !== '-')
  const hariIni = ambilTanggalHariIniLokal()
  return {
    namaPeminjam: aktif.namaPeminjam,
    estimasiKembali: estimasi,
    punyaEstimasi,
    terlambat: punyaEstimasi && estimasi < hariIni
  }
}

// 4. Pilihan dropdown status & kondisi rusak ringan
const opsiFilterStatus = computed(() => {
  const daftar = asetStore.daftarAset
  const totalSemua = daftar.length
  const totalTersedia = daftar.filter((item) => item.status === 'Tersedia').length
  const totalDipinjam = daftar.filter((item) => item.status === 'Dipinjam').length
  const totalMaintenance = daftar.filter((item) => item.status === 'Perbaikan').length
  const totalRusakRingan = daftar.filter(
    (item) => item.status !== 'Perbaikan' && item.kondisi === 'Rusak Ringan'
  ).length
  const totalTindakLanjut = daftar.filter(
    (item) => isMenungguPerbaikan(item) || (item.status !== 'Perbaikan' && item.kondisi === 'Rusak Ringan')
  ).length

  return [
    { value: 'Semua', label: `Status: Semua (${totalSemua})` },
    { value: 'Tersedia', label: `Status: Tersedia (${totalTersedia})` },
    { value: 'Dipinjam', label: `Status: Dipinjam (${totalDipinjam})` },
    { value: 'Perbaikan', label: `Status: Maintenance (${totalMaintenance})` },
    { value: 'Rusak Ringan', label: `Kondisi: Rusak Ringan (${totalRusakRingan})` },
    { value: 'PerluTindakLanjut', label: `Perlu Tindak Lanjut (${totalTindakLanjut})` }
  ]
})

function ambilNomorKode(id) {
  const match = String(id || '').match(/(\d+)/)
  return match ? parseInt(match[1], 10) : 0
}

// 5. Susun daftar item & isi teks QR Aset untuk modal Unduh QR Massal (ZIP / PDF)
const daftarItemQrAset = computed(() => {
  const urutKode = [...asetStore.daftarAset].sort((a, b) => {
    const selisihNomor = ambilNomorKode(a.id) - ambilNomorKode(b.id)
    if (selisihNomor !== 0) return selisihNomor
    return String(a.id).localeCompare(String(b.id))
  })

  return urutKode.map((item) => {
    const tglBeli = item.tanggalBeli ? formatTanggal(item.tanggalBeli) : '-'
    const isiQr = [
      `Kode Aset: ${item.id}`,
      `Nama Aset: ${item.nama}`,
      `Kategori: ${item.kategori || '-'}`,
      `Nomor Seri: ${item.nomorSeri || '-'}`,
      `Lokasi: ${item.lokasi || '-'}`,
      `Tanggal Pembelian: ${tglBeli}`,
      `Spesifikasi: ${item.keterangan || '-'}`
    ].join('\n')

    return {
      kode: item.id,
      nama: item.nama,
      grup: item.kategori || 'Lainnya',
      keterangan: `${item.kategori || '-'}${item.lokasi ? ' • ' + item.lokasi : ''}`,
      isiQr
    }
  })
})

// 6. Fungsi penyaring & pengurutan daftar aset pada tabel utama
function jalankanFilter(pertahankanHalaman = false) {
  const query = kataKunci.value.trim().toLowerCase()
  const hasil = asetStore.daftarAset.filter((item) => {
    const cocokCari =
      item.nama.toLowerCase().includes(query) ||
      item.id.toLowerCase().includes(query) ||
      item.kategori.toLowerCase().includes(query) ||
      item.lokasi.toLowerCase().includes(query)

    const cocokFilter =
      filterStatus.value === 'Semua'
        ? true
        : filterStatus.value === 'PerluTindakLanjut'
          ? isMenungguPerbaikan(item) || (item.status !== 'Perbaikan' && item.kondisi === 'Rusak Ringan')
          : filterStatus.value === 'Rusak Ringan'
            ? item.status !== 'Perbaikan' && item.kondisi === 'Rusak Ringan'
            : item.status === filterStatus.value

    return cocokCari && cocokFilter
  })

  asetTersaring.value = [...hasil].sort((a, b) => {
    const selisihNomor = ambilNomorKode(b.id) - ambilNomorKode(a.id)
    if (selisihNomor !== 0) return selisihNomor
    return String(b.id).localeCompare(String(a.id))
  })

  if (pertahankanHalaman) {
    const totalHalaman = Math.max(1, Math.ceil(asetTersaring.value.length / itemPerHalaman))
    if (halamanAktif.value > totalHalaman) {
      halamanAktif.value = totalHalaman
    }
  } else {
    halamanAktif.value = 1
  }
}

// 7. Handler tombol reset filter, tambah aset, & buka halaman detail
function resetFilter() {
  kataKunci.value = ''
  filterStatus.value = 'Semua'
}

function bukaModalTambahAset() {
  pesanSukses.value = ''
  modalTambahAsetTerbuka.value = true
}

function setelahTambahAset({ aset: asetBaru }) {
  jalankanFilter(false)
  pesanSukses.value = `Aset ${asetBaru.nama} (${asetBaru.id}) berhasil ditambahkan ke inventaris.`
}

function bukaDetailAset(idAset) {
  const query = {}
  if (halamanAktif.value > 1) query.page = String(halamanAktif.value)
  if (kataKunci.value.trim()) query.q = kataKunci.value.trim()
  if (filterStatus.value !== 'Semua') query.status = filterStatus.value

  router.push({
    path: `/aset/${idAset}`,
    query
  })
}

// 8. Muat data awal & aktifkan watcher sinkronisasi realtime serta debounce pencarian
onMounted(() => {
  setTimeout(() => {
    asetStore.muatAset()
    peminjamanStore.muatPeminjaman()
    jalankanFilter(true)
    isLoading.value = false
  }, 300)
})

watch(
  () => [asetStore.daftarAset, peminjamanStore.daftarPeminjaman],
  () => {
    jalankanFilter(true)
  },
  { deep: true }
)

let timerFilter = null
watch([kataKunci, filterStatus], () => {
  isFiltering.value = true
  clearTimeout(timerFilter)
  timerFilter = setTimeout(() => {
    jalankanFilter(false)
    isFiltering.value = false
  }, 250)
})

// 9. Potong daftar aset tersaring sesuai halaman aktif (5 data per halaman)
const asetPerHalaman = computed(() => {
  const mulai = (halamanAktif.value - 1) * itemPerHalaman
  return asetTersaring.value.slice(mulai, mulai + itemPerHalaman)
})

// 10. Mapping warna & label badge status aset
function warnaStatusItem(item) {
  if (item.status === 'Tersedia') return 'status-pill--green'
  if (item.status === 'Dipinjam') return 'status-pill--yellow'
  if (isSedangDiperbaiki(item)) return 'status-pill--blue'
  return 'status-pill--red'
}

function labelStatusItem(item) {
  if (isSedangDiperbaiki(item)) return 'Sedang Diperbaiki'
  if (isMenungguPerbaikan(item)) return 'Menunggu Perbaikan'
  return item.status === 'Perbaikan' ? 'Maintenance' : item.status
}
</script>

<style scoped>
.page-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.kode-aset-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.kode-warning-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border-radius: 999px;
  background-color: #fef3c7;
  color: #d97706;
  border: 1px solid #fcd34d;
  font-size: 0.7rem;
  font-weight: 800;
  line-height: 1;
  cursor: help;
}

.aset-item-cell {
  display: flex;
  align-items: center;
  gap: 12px;
}

.aset-thumb-box {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  background-color: #eff6ff;
  flex-shrink: 0;
}

/* Skeleton Loading Animation */
.skeleton-box {
  display: inline-block;
  border-radius: 6px;
  background: linear-gradient(90deg, #f1f5f9 25%, #e2e8f0 50%, #f1f5f9 75%);
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.35s ease-in-out infinite;
}

.skeleton-kode {
  width: 68px;
  height: 14px;
}

.skeleton-thumb {
  width: 36px;
  height: 36px;
  border-radius: 6px;
  flex-shrink: 0;
}

.skeleton-text-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 140px;
}

.skeleton-title {
  width: 155px;
  height: 14px;
}

.skeleton-sub {
  width: 105px;
  height: 11px;
}

.skeleton-kategori {
  width: 82px;
  height: 14px;
}

.skeleton-pill {
  width: 96px;
  height: 22px;
  border-radius: 999px;
}

.skeleton-aksi {
  width: 58px;
  height: 14px;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}

.aset-pinjam-meta {
  margin-top: 4px;
}

.estimasi-late-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: 999px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  color: #b91c1c;
  font-size: 0.7rem;
  font-weight: 700;
}

.estimasi-normal-text {
  font-size: 0.72rem;
  color: #b45309;
  font-weight: 500;
}

.estimasi-info-text {
  font-size: 0.72rem;
  color: #1d4ed8;
  font-weight: 600;
}

.status-cell-stack {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.status-pill--blue {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.kondisi-ringan-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 7px;
  border-radius: 999px;
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  color: #b45309;
  font-size: 0.68rem;
  font-weight: 700;
}

.filter-select-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-reset-hp {
  display: none;
}

@media (max-width: 640px) {
  .btn-reset-hp {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 7px 10px;
    font-size: 0.78rem;
    font-weight: 600;
    color: #334155;
    background-color: #f1f5f9;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    cursor: pointer;
    flex-shrink: 0;
  }

  .btn-reset-hp:hover {
    background-color: #e2e8f0;
    color: #0f172a;
  }

  .skeleton-text-group {
    min-width: 115px;
  }

  .skeleton-title {
    width: 125px;
  }

  .skeleton-sub {
    width: 85px;
  }
}
</style>