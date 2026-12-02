<template>
  <div class="page-section">
    <!-- Tombol Kembali ke Daftar Aset -->
    <div>
      <button type="button" class="back-link" @click="router.push('/aset')">
        &larr; Kembali ke Daftar Aset
      </button>
    </div>

    <!-- State Jika ID Aset Tidak Ditemukan di Store -->
    <DsCard v-if="!aset" variant="outlined" class="loading-state">
      <p class="font-semibold" style="color:#0f172a; margin-bottom:6px;">
        Data aset tidak ditemukan
      </p>
      <p style="margin-bottom:16px;">
        Aset dengan kode "{{ route.params.id }}" tidak tersedia atau sudah dihapus.
      </p>
      <DsButton variant="primary" size="medium" @click="router.push('/aset')">
        Kembali ke Daftar Aset
      </DsButton>
    </DsCard>

    <!-- Konten Utama Detail Aset (Sesuai Figma Frame 3) -->
    <template v-else>
      <!-- Kartu Header Aset -->
      <DsCard variant="outlined" class="detail-header-card">
        <div class="detail-header-left">
          <div class="detail-thumb"></div>
          <div>
            <div class="detail-title-row">
              <h2 class="detail-aset-name">{{ aset.nama }}</h2>
              <span :class="['status-pill', warnaStatus(aset.status)]">
                • {{ labelStatus(aset.status) }}
              </span>
            </div>
            <p class="detail-aset-meta">
              {{ aset.id }} &bull; {{ aset.kategori }}
            </p>
          </div>
        </div>

        <div class="detail-header-actions">
          <DsButton
            v-if="bisaKelolaAset"
            variant="secondary"
            size="medium"
            @click="router.push(`/aset/${aset.id}/edit`)"
          >
            Edit Aset
          </DsButton>
          <DsButton
            variant="primary"
            size="medium"
            :disabled="aset.status !== 'Tersedia'"
            @click="infoPinjamSementara"
          >
            Pinjamkan Aset
          </DsButton>
        </div>
      </DsCard>

      <!-- Info kecil sementara sebelum alur peminjaman M5.W3.T4 aktif -->
      <div v-if="pesanInfo" class="status-pill status-pill--blue" style="border-radius:8px; padding:10px 14px;">
        {{ pesanInfo }}
      </div>

      <!-- Grid 2 Kolom: Informasi & Spesifikasi (Kiri) + Riwayat Peminjaman (Kanan) -->
      <div class="detail-bottom-grid">
        <!-- Kolom Kiri: Informasi & Spesifikasi -->
        <DsCard variant="outlined" class="detail-panel">
          <h3 class="detail-panel-title">Informasi &amp; Spesifikasi</h3>

          <div class="spec-list">
            <div class="spec-row">
              <span class="spec-label">Kode Aset</span>
              <span class="spec-value">{{ aset.id }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Nomor Seri</span>
              <span class="spec-value">{{ aset.nomorSeri || '-' }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Kategori</span>
              <span class="spec-value">{{ aset.kategori }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Lokasi Penyimpanan</span>
              <span class="spec-value">{{ aset.lokasi }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Tanggal Pembelian</span>
              <span class="spec-value">{{ formatTanggal(aset.tanggalBeli) }}</span>
            </div>
            <div class="spec-row">
              <span class="spec-label">Kondisi Fisik</span>
              <span class="spec-value">{{ aset.kondisi || 'Baik' }}</span>
            </div>
          </div>

          <div class="catatan-box">
            <div class="catatan-title">Catatan Spesifik :</div>
            <p class="catatan-text">
              {{ aset.keterangan || 'Belum ada catatan spesifikasi tambahan untuk aset ini.' }}
            </p>
          </div>
        </DsCard>

        <!-- Kolom Kanan: Riwayat Peminjaman Aset Ini -->
        <DsCard variant="outlined" class="detail-panel" style="padding:0; overflow:hidden;">
          <div style="padding:20px 20px 14px 20px;">
            <h3 class="detail-panel-title" style="margin:0;">Riwayat Peminjaman Aset Ini</h3>
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>PEMINJAM</th>
                  <th>TGL PINJAM</th>
                  <th>TGL KEMBALI</th>
                  <th>STATUS</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="riwayat in riwayatAsetIni" :key="riwayat.id">
                  <td>
                    <div class="font-semibold" style="color:#0f172a;">{{ riwayat.peminjam }}</div>
                    <div style="font-size:0.74rem; color:#94a3b8;">{{ riwayat.divisi }}</div>
                  </td>
                  <td class="text-nowrap" style="color:#64748b;">{{ riwayat.tglPinjam }}</td>
                  <td class="text-nowrap" style="color:#64748b;">{{ riwayat.tglKembali }}</td>
                  <td class="text-nowrap">
                    <span
                      :class="[
                        'status-pill',
                        riwayat.status === 'Selesai' ? 'status-pill--green' : 'status-pill--yellow'
                      ]"
                    >
                      • {{ riwayat.status }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </DsCard>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAsetStore } from '../stores/asetStore'
import DsCard from '../components/Ds/DsCard.vue'
import DsButton from '../components/Ds/DsButton.vue'

// 1. Inisialisasi route, router, dan Pinia store aset
const route = useRoute()
const router = useRouter()
const asetStore = useAsetStore()
const pesanInfo = ref('')

// 2. Pastikan data store sudah dimuat saat halaman diakses langsung via URL
onMounted(() => {
  asetStore.muatAset()
})

// 3. Ambil 1 data aset yang cocok dengan parameter :id di URL
const aset = computed(() => asetStore.ambilAsetById(route.params.id))

// 4. Cek role user login (Admin & Superadmin bisa mengedit aset)
const bisaKelolaAset = computed(() => {
  const raw = sessionStorage.getItem('simaset_user')
  const user = raw ? JSON.parse(raw) : null
  return user && ['superadmin', 'admin'].includes(user.role)
})

// 5. Placeholder sementara untuk tombol Pinjamkan Aset (akan dihubungkan penuh di M5.W3.T4)
function infoPinjamSementara() {
  pesanInfo.value = `Aset ${aset.value.nama} (${aset.value.id}) berstatus Tersedia — fitur form peminjaman akan diaktifkan pada task M5.W3.T4.`
}

// 6. Format tanggal YYYY-MM-DD menjadi tampilan Indonesia (contoh: 15 Jan 2026)
function formatTanggal(tgl) {
  if (!tgl) return '-'
  const bulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  const bagian = tgl.split('-')
  if (bagian.length !== 3) return tgl
  const namaBulan = bulan[parseInt(bagian[1], 10) - 1] || bagian[1]
  return `${parseInt(bagian[2], 10)} ${namaBulan} ${bagian[0]}`
}

// 7. Warna & label badge status aset sesuai Figma
function warnaStatus(status) {
  if (status === 'Tersedia') return 'status-pill--green'
  if (status === 'Dipinjam') return 'status-pill--yellow'
  return 'status-pill--red'
}

function labelStatus(status) {
  return status === 'Perbaikan' ? 'Maintenance' : status
}

// 8. Data contoh riwayat peminjaman per aset (akan diganti data store transaksi di M5.W3.T4)
const riwayatAsetIni = ref([
  {
    id: 1,
    peminjam: 'Mariana Budy',
    divisi: 'Divisi Keuangan',
    tglPinjam: '04 Nov 2026',
    tglKembali: '11 Nov 2026',
    status: 'Selesai'
  },
  {
    id: 2,
    peminjam: 'Alex Santoso',
    divisi: 'Divisi Operasional',
    tglPinjam: '18 Okt 2026',
    tglKembali: '25 Okt 2026',
    status: 'Selesai'
  }
])
</script>

<style scoped>
.back-link {
  background: none;
  border: none;
  color: #64748b;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0;
}

.back-link:hover {
  color: #0f172a;
}

.detail-header-card {
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.detail-header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.detail-thumb {
  width: 56px;
  height: 56px;
  border-radius: 10px;
  background-color: #eff6ff;
  flex-shrink: 0;
}

.detail-title-row {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.detail-aset-name {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #0f172a;
}

.detail-aset-meta {
  margin: 4px 0 0 0;
  font-size: 0.85rem;
  color: #64748b;
}

.detail-header-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.detail-bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 20px;
  align-items: start;
}

.detail-panel {
  padding: 20px 24px;
}

.detail-panel-title {
  margin: 0 0 14px 0;
  font-size: 0.98rem;
  font-weight: 700;
  color: #0f172a;
}

.spec-list {
  display: flex;
  flex-direction: column;
}

.spec-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
  font-size: 0.86rem;
}

.spec-label {
  color: #64748b;
}

.spec-value {
  font-weight: 600;
  color: #0f172a;
  text-align: right;
}

.catatan-box {
  margin-top: 16px;
  padding: 14px 16px;
  background-color: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.catatan-title {
  font-size: 0.8rem;
  font-weight: 700;
  color: #334155;
  margin-bottom: 4px;
}

.catatan-text {
  margin: 0;
  font-size: 0.82rem;
  color: #64748b;
  line-height: 1.5;
}

@media (max-width: 900px) {
  .detail-bottom-grid {
    grid-template-columns: 1fr;
  }
}
</style>