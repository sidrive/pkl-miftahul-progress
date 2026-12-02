<template>
  <div class="dashboard-page">
    <!-- Header Baris Judul & Tombol Tambah Aset -->
    <div class="dash-header">
      <div>
        <h2 class="dash-title">Dashboard Ringkasan</h2>
        <p class="dash-subtitle">Pantau kondisi dan ketersediaan aset organisasi</p>
      </div>
      <DsButton
        v-if="bisaKelolaAset"
        variant="primary"
        size="medium"
        @click="router.push('/aset/tambah')"
      >
        + Tambah Aset
      </DsButton>
    </div>

    <!-- 4 Kartu Statistik Real-Time dari Pinia Store -->
    <div class="stats-grid">
      <DsCard variant="outlined" class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Total Aset</span>
          <span class="stat-icon stat-icon--blue"></span>
        </div>
        <div class="stat-value">{{ asetStore.totalAset }}</div>
        <span class="stat-desc">Seluruh aset terdaftar</span>
      </DsCard>

      <DsCard variant="outlined" class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Tersedia</span>
          <span class="stat-icon stat-icon--green"></span>
        </div>
        <div class="stat-value">{{ asetStore.jumlahTersedia }}</div>
        <span class="stat-desc">Siap dipinjamkan</span>
      </DsCard>

      <DsCard variant="outlined" class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Dipinjamkan</span>
          <span class="stat-icon stat-icon--yellow"></span>
        </div>
        <div class="stat-value">{{ asetStore.jumlahDipinjam }}</div>
        <span class="stat-desc">Sedang digunakan</span>
      </DsCard>

      <DsCard variant="outlined" class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Maintenance</span>
          <span class="stat-icon stat-icon--red"></span>
        </div>
        <div class="stat-value">{{ asetStore.jumlahPerbaikan }}</div>
        <span class="stat-desc">Dalam Perbaikan</span>
      </DsCard>
    </div>

    <!-- Grid Bawah 2 Kolom: Daftar Status Aset Terkini (Kiri) & Komposisi Status Aset (Kanan) -->
    <div class="dash-bottom-grid">
      <!-- Kolom Kiri: Langsung Membaca Data Aset dari Pinia Store -->
      <DsCard variant="outlined" class="panel-card">
        <div class="panel-header">
          <h3 class="panel-title">Status Inventaris Aset</h3>
          <button type="button" class="action-link" @click="router.push('/aset')">
            Lihat Semua -&gt;
          </button>
        </div>

        <div class="table-responsive">
          <table class="data-table dash-table">
            <thead>
              <tr>
                <th>ASET</th>
                <th>KATEGORI</th>
                <th>LOKASI</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="item in asetRingkas"
                :key="item.id"
                class="clickable-row"
                @click="router.push(`/aset/${item.id}`)"
              >
                <td>
                  <div class="aset-cell">
                    <div class="aset-thumb"></div>
                    <div>
                      <div class="font-semibold" style="color:#0f172a;">{{ item.nama }}</div>
                      <div style="font-size:0.74rem; color:#94a3b8;">{{ item.id }}</div>
                    </div>
                  </div>
                </td>
                <td class="text-nowrap">{{ item.kategori }}</td>
                <td style="color:#64748b;">{{ item.lokasi }}</td>
                <td class="text-nowrap">
                  <span :class="['status-pill', warnaStatus(item.status)]">
                    • {{ labelStatus(item.status) }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DsCard>

      <!-- Kolom Kanan: Komposisi Status Aset -->
      <DsCard variant="outlined" class="panel-card komposisi-card">
        <h3 class="panel-title" style="margin-bottom:18px;">Komposisi Status Aset</h3>

        <div class="progress-group">
          <div class="progress-row">
            <div class="progress-label-row">
              <span class="font-semibold" style="color:#0f172a;">Tersedia</span>
              <span class="font-semibold" style="color:#0f172a;">{{ asetStore.jumlahTersedia }} aset</span>
            </div>
            <div class="progress-track">
              <div
                class="progress-fill progress-fill--green"
                :style="{ width: persenStatus(asetStore.jumlahTersedia) + '%' }"
              ></div>
            </div>
          </div>

          <div class="progress-row">
            <div class="progress-label-row">
              <span class="font-semibold" style="color:#0f172a;">Dipinjam</span>
              <span class="font-semibold" style="color:#0f172a;">{{ asetStore.jumlahDipinjam }} aset</span>
            </div>
            <div class="progress-track">
              <div
                class="progress-fill progress-fill--orange"
                :style="{ width: persenStatus(asetStore.jumlahDipinjam) + '%' }"
              ></div>
            </div>
          </div>

          <div class="progress-row">
            <div class="progress-label-row">
              <span class="font-semibold" style="color:#0f172a;">Maintenance</span>
              <span class="font-semibold" style="color:#0f172a;">{{ asetStore.jumlahPerbaikan }} aset</span>
            </div>
            <div class="progress-track">
              <div
                class="progress-fill progress-fill--red"
                :style="{ width: persenStatus(asetStore.jumlahPerbaikan) + '%' }"
              ></div>
            </div>
          </div>
        </div>

        <div v-if="asetStore.jumlahPerbaikan > 0" class="maintenance-alert">
          {{ asetStore.jumlahPerbaikan }} aset sedang dalam perbaikan
        </div>
      </DsCard>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAsetStore } from '../stores/asetStore'
import DsCard from '../components/Ds/DsCard.vue'
import DsButton from '../components/Ds/DsButton.vue'

// 1. Inisialisasi router & Pinia store aset
const router = useRouter()
const asetStore = useAsetStore()

// 2. Muat data aset dari Pinia store saat halaman dibuka
onMounted(() => {
  asetStore.muatAset()
})

// 3. Cek role user untuk hak akses tombol "+ Tambah Aset" (Admin & Superadmin)
const bisaKelolaAset = computed(() => {
  const raw = sessionStorage.getItem('simaset_user')
  const user = raw ? JSON.parse(raw) : null
  return user && ['superadmin', 'admin'].includes(user.role)
})

// 4. Ambil maksimal 5 aset dari Pinia store agar selalu sinkron dengan kartu statistik
const asetRingkas = computed(() => asetStore.daftarAset.slice(0, 5))

// 5. Hitung persentase bar komposisi status aset secara dinamis
function persenStatus(jumlah) {
  if (!asetStore.totalAset) return 0
  return Math.round((jumlah / asetStore.totalAset) * 100)
}

// 6. Warna & label badge status aset
function warnaStatus(status) {
  if (status === 'Tersedia') return 'status-pill--green'
  if (status === 'Dipinjam') return 'status-pill--yellow'
  return 'status-pill--red'
}

function labelStatus(status) {
  return status === 'Perbaikan' ? 'Maintenance' : status
}
</script>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.dash-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.dash-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #334155;
}

.dash-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.85rem;
  color: #64748b;
}

/* 4 Kartu Statistik Sejajar */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

.stat-card {
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.stat-label {
  font-size: 0.85rem;
  font-weight: 500;
  color: #64748b;
}

.stat-icon {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: inline-block;
}

.stat-icon--blue {
  background-color: #eff6ff;
}

.stat-icon--green {
  background-color: #dcfce7;
}

.stat-icon--yellow {
  background-color: #fef3c7;
}

.stat-icon--red {
  background-color: #fee2e2;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.15;
}

.stat-desc {
  font-size: 0.76rem;
  color: #94a3b8;
}

/* Grid Bawah 2 Kolom */
.dash-bottom-grid {
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 20px;
  align-items: start;
}

.panel-card {
  padding: 0 !important;
  overflow: hidden;
  min-width: 0;
}

.panel-header {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.panel-title {
  margin: 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: #0f172a;
}

.dash-table th,
.dash-table td {
  padding: 12px 14px;
}

.clickable-row {
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.clickable-row:hover {
  background-color: #f8fafc;
}

.aset-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.aset-thumb {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background-color: #eff6ff;
  flex-shrink: 0;
}

/* Komposisi Status Aset (Kanan) */
.komposisi-card {
  padding: 20px !important;
}

.progress-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.progress-row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-label-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
}

.progress-track {
  width: 100%;
  height: 7px;
  background-color: #e2e8f0;
  border-radius: 999px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  transition: width 0.3s ease;
}

.progress-fill--green {
  background-color: #16a34a;
}

.progress-fill--orange {
  background-color: #d97706;
}

.progress-fill--red {
  background-color: #dc2626;
}

.maintenance-alert {
  margin-top: 20px;
  padding: 12px 14px;
  background-color: #fef2f2;
  color: #dc2626;
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 500;
}

@media (max-width: 1024px) {
  .stats-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dash-bottom-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>