<template>
  <div class="page-section">
    <!-- Link Kembali -->
    <div>
      <button type="button" class="back-link" @click="kembali">
        &larr; {{ isEdit ? 'Kembali ke Detail Aset' : 'Kembali ke Daftar Aset' }}
      </button>
    </div>

    <!-- Kartu Form Tambah / Edit Aset (1 Komponen untuk 2 Mode) -->
    <DsCard variant="elevated" class="form-aset-card">
      <div class="form-aset-head">
        <div>
          <h2 class="form-aset-title">
            {{ isEdit ? 'Edit Data Aset' : 'Tambah Aset Baru' }}
          </h2>
          <p class="form-aset-subtitle">
            {{
              isEdit
                ? 'Perbarui informasi detail inventaris dan status ketersediaan aset'
                : 'Lengkapi informasi detail inventaris aset di bawah ini'
            }}
          </p>
        </div>
        <button type="button" class="form-aset-close" @click="kembali" title="Tutup Form">
          X
        </button>
      </div>

      <!-- State jika ID Edit tidak ditemukan -->
      <div v-if="isEdit && !asetDitemukan" class="loading-state">
        <p class="font-semibold" style="color:#0f172a; margin-bottom:6px;">
          Data aset tidak ditemukan
        </p>
        <p style="margin-bottom:16px;">
          Aset dengan kode "{{ route.params.id }}" tidak tersedia di inventaris.
        </p>
        <DsButton variant="primary" size="medium" @click="router.push('/aset')">
          Kembali ke Daftar Aset
        </DsButton>
      </div>

      <!-- Form Utama -->
      <form v-else class="form-aset-body form-stack" @submit.prevent="simpanForm">
        <div v-if="pesanError" class="alert-error">{{ pesanError }}</div>

        <DsInput
          v-model="form.nama"
          label="Nama Aset"
          placeholder="Contoh: MacBook Pro M3 14&quot;"
        />

        <div class="form-row-2">
          <DsInput
            v-model="form.id"
            label="Kode Aset"
            placeholder="AST-007"
          />
          <DsSelect
            v-model="pilihanKategori"
            label="Kategori"
            :options="opsiKategori"
          />
        </div>

        <DsInput
          v-if="pilihanKategori === '__BARU__'"
          v-model="kategoriBaru"
          label="Nama Kategori Baru"
          placeholder="Contoh: Jaringan / Networking"
        />

        <div class="form-row-2">
          <DsInput
            v-model="form.nomorSeri"
            label="Nomor Seri (Serial Number)"
            placeholder="Contoh: SN-MBP-202607"
          />
          <DsInput
            v-model="form.lokasi"
            label="Lokasi Penyimpanan"
            placeholder="Contoh: Ruang IT, Lantai 2"
          />
        </div>

        <div class="form-row-2">
          <DsInput
            v-model="form.tanggalBeli"
            label="Tanggal Pembelian"
            type="date"
          />
          <DsSelect
            v-model="form.kondisi"
            label="Kondisi Fisik"
            :options="opsiKondisi"
          />
        </div>

        <DsSelect
          v-if="isEdit"
          v-model="form.status"
          label="Status Ketersediaan Aset"
          :options="opsiStatus"
        />

        <div class="form-field">
          <label class="form-label">Catatan / Spesifikasi</label>
          <textarea
            v-model="form.keterangan"
            rows="3"
            class="form-textarea"
            placeholder="Tuliskan spesifikasi singkat / kelengkapan aset . . ."
          ></textarea>
        </div>

        <div class="form-aset-footer">
          <div>
            <DsButton
              v-if="isEdit"
              type="button"
              variant="danger"
              size="medium"
              @click="konfirmasiHapus"
            >
              Hapus Aset
            </DsButton>
          </div>

          <div style="display:flex; gap:10px;">
            <DsButton type="button" variant="secondary" size="medium" @click="kembali">
              Batal
            </DsButton>
            <DsButton type="submit" variant="primary" size="medium">
              {{ isEdit ? 'Simpan Perubahan' : 'Simpan Aset' }}
            </DsButton>
          </div>
        </div>
      </form>
    </DsCard>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAsetStore } from '../stores/asetStore'
import DsCard from '../components/Ds/DsCard.vue'
import DsInput from '../components/Ds/DsInput.vue'
import DsSelect from '../components/Ds/DsSelect.vue'
import DsButton from '../components/Ds/DsButton.vue'

// 1. Inisialisasi route, router, dan Pinia store aset
const route = useRoute()
const router = useRouter()
const asetStore = useAsetStore()

// 2. Deteksi mode berdasarkan keberadaan parameter :id pada URL (/aset/tambah vs /aset/:id/edit)
const isEdit = computed(() => Boolean(route.params.id))
const asetDitemukan = ref(true)
const pesanError = ref('')
const pilihanKategori = ref('Laptop')
const kategoriBaru = ref('')

// 3. State form utama yang selalu di-reset bersih tiap kali mode/route berubah
const form = reactive({
  id: '',
  nama: '',
  kategori: 'Laptop',
  nomorSeri: '',
  lokasi: '',
  kondisi: 'Baik',
  status: 'Tersedia',
  tanggalBeli: '',
  keterangan: ''
})

// 4. Pilihan dropdown Kategori, Kondisi Fisik, dan Status Aset
const opsiKategori = computed(() => {
  const kategoriDasar = ['Laptop', 'Monitor', 'Elektronik', 'Multimedia', 'Furnitur']
  const gabungan = [...new Set([...kategoriDasar, ...asetStore.daftarKategoriUnik])]
  return [
    ...gabungan.map((k) => ({ value: k, label: k })),
    { value: '__BARU__', label: '+ Tambah Kategori Baru...' }
  ]
})

const opsiKondisi = [
  { value: 'Sangat Baik', label: 'Sangat Baik' },
  { value: 'Baik', label: 'Baik' },
  { value: 'Rusak Ringan', label: 'Rusak Ringan' }
]

const opsiStatus = [
  { value: 'Tersedia', label: 'Tersedia (Siap Dipinjam)' },
  { value: 'Dipinjam', label: 'Dipinjam' },
  { value: 'Perbaikan', label: 'Maintenance / Dalam Perbaikan' }
]

// 5. Fungsi reset & pengisian state form (mencegah state nyangkut antara mode Tambah dan Edit)
function muatForm() {
  asetStore.muatAset()
  pesanError.value = ''
  kategoriBaru.value = ''

  if (isEdit.value) {
    const dataLama = asetStore.ambilAsetById(route.params.id)
    if (!dataLama) {
      asetDitemukan.value = false
      return
    }
    asetDitemukan.value = true
    Object.assign(form, { ...dataLama })
    pilihanKategori.value = dataLama.kategori
  } else {
    asetDitemukan.value = true
    const hariIni = new Date().toISOString().slice(0, 10)
    Object.assign(form, {
      id: asetStore.buatIdOtomatis(),
      nama: '',
      kategori: 'Laptop',
      nomorSeri: '',
      lokasi: '',
      kondisi: 'Baik',
      status: 'Tersedia',
      tanggalBeli: hariIni,
      keterangan: ''
    })
    pilihanKategori.value = 'Laptop'
  }
}

// Jalankan muatForm saat pertama dibuka DAN setiap kali route.params.id berubah
watch(() => route.params.id, muatForm, { immediate: true })

// 6. Navigasi kembali ke halaman asal
function kembali() {
  if (isEdit.value && asetDitemukan.value) {
    router.push(`/aset/${route.params.id}`)
  } else {
    router.push('/aset')
  }
}

// 7. Validasi & simpan data aset ke Pinia Store
function simpanForm() {
  pesanError.value = ''

  if (!form.nama.trim()) {
    pesanError.value = 'Nama aset wajib diisi.'
    return
  }
  if (!form.id.trim()) {
    pesanError.value = 'Kode aset wajib diisi.'
    return
  }

  const kategoriFinal =
    pilihanKategori.value === '__BARU__' ? kategoriBaru.value.trim() : pilihanKategori.value
  if (!kategoriFinal) {
    pesanError.value = 'Kategori aset wajib dipilih atau diisi.'
    return
  }

  if (!form.lokasi.trim()) {
    pesanError.value = 'Lokasi penyimpanan aset wajib diisi.'
    return
  }

  // Cegah duplikat kode aset
  const idBersih = form.id.trim().toUpperCase()
  const idLama = isEdit.value ? String(route.params.id).toUpperCase() : ''
  const kodeSudahAda = asetStore.daftarAset.some(
    (a) => a.id.toUpperCase() === idBersih && a.id.toUpperCase() !== idLama
  )
  if (kodeSudahAda) {
    pesanError.value = `Kode aset "${idBersih}" sudah digunakan. Gunakan kode lain.`
    return
  }

  form.id = idBersih
  form.kategori = kategoriFinal

  if (isEdit.value) {
    asetStore.ubahAset(idLama, form)
    router.push(`/aset/${form.id}`)
  } else {
    asetStore.tambahAset(form)
    router.push('/aset')
  }
}

// 8. Hapus aset dari mode Edit dengan proteksi jika aset sedang dipinjam
function konfirmasiHapus() {
  if (form.status === 'Dipinjam') {
    pesanError.value = 'Aset yang sedang dipinjam tidak dapat dihapus sebelum dikembalikan.'
    return
  }
  if (!confirm(`Yakin ingin menghapus aset ${form.nama} (${form.id})?`)) return
  asetStore.hapusAset(form.id)
  router.push('/aset')
}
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

.form-aset-card {
  width: 100%;
  max-width: 620px;
  margin: 0 auto;
  padding: 0 !important;
  border-radius: 16px !important;
  overflow: hidden;
  background-color: #ffffff;
}

.form-aset-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: 20px 24px 16px 24px;
  border-bottom: 1px solid #f1f5f9;
}

.form-aset-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
}

.form-aset-subtitle {
  margin: 4px 0 0 0;
  font-size: 0.8rem;
  color: #64748b;
}

.form-aset-close {
  background: none;
  border: none;
  color: #ef4444;
  font-size: 1rem;
  font-weight: 700;
  cursor: pointer;
  padding: 4px 8px;
}

.form-aset-body {
  padding: 20px 24px 24px 24px;
}

.form-aset-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 8px;
}
</style>