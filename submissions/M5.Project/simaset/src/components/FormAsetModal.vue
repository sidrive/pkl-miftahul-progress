<template>
  <DsModal
    :modelValue="modelValue"
    :title="isEdit ? 'Edit Data Aset' : 'Tambah Aset Baru'"
    :subtitle="
      isEdit
        ? 'Perbarui informasi detail inventaris dan status ketersediaan aset'
        : 'Lengkapi informasi detail inventaris aset di bawah ini'
    "
    @update:modelValue="$emit('update:modelValue', $event)"
  >
    <!-- State jika ID Edit tidak ditemukan -->
    <div v-if="isEdit && !asetDitemukan" class="loading-state">
      <p class="font-semibold" style="color: #0f172a; margin-bottom: 6px">
        Data aset tidak ditemukan
      </p>
      <p style="margin-bottom: 16px">
        Aset dengan kode "{{ asetId }}" tidak tersedia di inventaris.
      </p>
      <DsButton
        type="button"
        variant="primary"
        size="medium"
        @click="$emit('update:modelValue', false)"
      >
        Tutup
      </DsButton>
    </div>

    <!-- Form Utama -->
    <div v-else class="form-stack">
      <form class="form-stack" @submit.prevent="simpanForm">
        <div v-if="pesanError" class="alert-error">{{ pesanError }}</div>

        <DsInput
          v-model="form.nama"
          label="Nama Aset"
          placeholder='Contoh: MacBook Pro M3 14"'
        />

        <div class="form-row-2 form-aset-row">
          <div>
            <DsInput
              v-model="form.id"
              label="Kode Aset"
              placeholder="AST-007"
              disabled
            />
            <p v-if="!isEdit && kodeDuplikatRealTime" class="kode-error-hint">
              Kode aset "{{ form.id.trim().toUpperCase() }}" sudah terdaftar.
              Gunakan kode lain.
            </p>
          </div>

          <!-- Input + Autofill Kategori menggunakan DsCombobox -->
          <DsCombobox
            v-model="form.kategori"
            label="Kategori"
            placeholder="Pilih / ketik kategori . . ."
            aria-label="Tampilkan daftar kategori"
            :items="kategoriTersaring"
            @select="pilihKategori"
          >
            <template #empty>
              Simpan kategori baru:
              <strong>"{{ form.kategori.trim() }}"</strong>
            </template>
          </DsCombobox>
        </div>

        <div class="form-row-2 form-aset-row">
          <div>
            <DsInput
              v-model="form.nomorSeri"
              label="Nomor Seri (Serial Number)"
              placeholder="Contoh: SN-MBP-202607"
            />
            <p v-if="nomorSeriTidakValid" class="kode-error-hint">
              Nomor seri minimal 5 karakter ({{ panjangNomorSeriBersih }}/5).
            </p>
            <p v-else-if="nomorSeriDuplikatRealTime" class="kode-error-hint">
              Nomor seri "{{ form.nomorSeri.trim() }}" sudah terdaftar pada aset
              <strong>{{ asetPemilikNomorSeri.nama }} ({{ asetPemilikNomorSeri.id }})</strong>.
            </p>
          </div>

          <!-- Input + Autofill Lokasi Penyimpanan menggunakan DsCombobox -->
          <DsCombobox
            v-model="form.lokasi"
            label="Lokasi Penyimpanan"
            placeholder="Pilih / ketik lokasi penyimpanan . . ."
            aria-label="Tampilkan daftar lokasi penyimpanan"
            :items="lokasiTersaring"
            @select="pilihLokasi"
          >
            <template #empty>
              Simpan lokasi baru: <strong>"{{ form.lokasi.trim() }}"</strong>
            </template>
          </DsCombobox>
        </div>

        <div class="form-row-2 form-aset-row">
          <DsInput
            v-model="form.tanggalBeli"
            label="Tanggal Pembelian"
            type="date"
            :max="hariIni"
          />
          <DsSelect
            v-model="form.kondisi"
            label="Kondisi Fisik"
            :options="opsiKondisi"
            :disabled="dalamPerbaikan"
          />
        </div>

        <!-- Status Ketersediaan Aset (Khusus Mode Edit) -->
        <div v-if="isEdit">
          <DsSelect
            v-model="form.status"
            label="Status Ketersediaan Aset"
            :options="opsiStatus"
            :disabled="sedangDipinjam || dalamPerbaikan"
          />
          <p v-if="sedangDipinjam" class="status-lock-hint">
            Status terkunci karena aset sedang dipinjam. Gunakan tombol
            <strong>Tandai Dikembalikan</strong> agar tanggal pengembalian
            tercatat otomatis.
          </p>
          <p v-else-if="dalamPerbaikan" class="status-lock-hint">
            Kondisi fisik dan status terkunci karena aset sedang dalam siklus
            perbaikan (Maintenance). Gunakan tombol <strong>Perbaiki</strong>
            atau <strong>Selesai Perbaikan</strong> di halaman Detail Aset
            agar riwayat perbaikan tercatat lengkap.
          </p>
          <p v-else-if="kondisiBaikSangatBaik" class="status-info-hint">
            Kondisi fisik <strong>{{ form.kondisi }}</strong> otomatis
            mengarahkan status ke <strong>Tersedia</strong>.
          </p>
          <p
            v-else-if="form.kondisi === 'Rusak Berat'"
            class="status-lock-hint"
          >
            Kondisi fisik <strong>Rusak Berat</strong> otomatis mengarahkan
            status ke <strong>Maintenance / Dalam Perbaikan</strong>.
          </p>
        </div>

        <div class="form-field">
          <label class="form-label">Catatan / Spesifikasi</label>
          <textarea
            v-model="form.keterangan"
            rows="2"
            class="form-textarea"
            placeholder="Tuliskan spesifikasi singkat / kelengkapan aset . . ."
          ></textarea>
        </div>
      </form>

      <!-- Footer diletakkan di luar <form> agar Hapus Aset & Batal tidak memicu submit -->
      <div class="form-aset-footer">
        <div>
          <DsButton
            v-if="isEdit"
            type="button"
            variant="danger"
            size="medium"
            :disabled="sedangMenyimpan || sedangMenghapus"
            @click="konfirmasiHapus"
          >
            Hapus Aset
          </DsButton>
        </div>

        <div class="form-aset-footer-right">
          <DsButton
            type="button"
            variant="secondary"
            size="medium"
            :disabled="sedangMenyimpan || sedangMenghapus"
            @click="$emit('update:modelValue', false)"
          >
            Batal
          </DsButton>
          <DsButton
            type="button"
            variant="primary"
            size="medium"
            :disabled="!formLengkap || sedangMenyimpan || sedangMenghapus"
            @click="simpanForm"
          >
            {{
              sedangMenyimpan
                ? 'Menyimpan...'
                : isEdit
                  ? 'Simpan Perubahan'
                  : 'Simpan Aset'
            }}
          </DsButton>
        </div>
      </div>
    </div>
  </DsModal>

  <!-- Modal Konfirmasi Hapus Aset -->
  <Teleport to="body">
    <DsModal
      v-model="modalHapusTerbuka"
      title="Hapus Aset?"
      subtitle="Data aset yang dihapus tidak dapat dikembalikan lagi."
    >
      <div class="hapus-confirm-box">
        <p class="hapus-confirm-text">
          Yakin ingin menghapus aset <strong>{{ form.nama }}</strong> ({{
            form.id
          }})?
        </p>
      </div>

      <div class="form-actions">
        <DsButton
          type="button"
          variant="secondary"
          size="medium"
          :disabled="sedangMenghapus"
          @click="modalHapusTerbuka = false"
        >
          Batal
        </DsButton>
        <DsButton
          type="button"
          variant="danger"
          size="medium"
          :disabled="sedangMenghapus"
          @click="eksekusiHapusAset"
        >
          {{ sedangMenghapus ? 'Menghapus...' : 'Ya, Hapus Aset' }}
        </DsButton>
      </div>
    </DsModal>
  </Teleport>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import {
  useAsetStore,
  rapikanNamaKategori,
  rapikanNamaLokasi
} from '../stores/asetStore'
import {
  usePeminjamanStore,
  ambilTanggalHariIniLokal
} from '../stores/peminjamanStore'
import DsInput from './Ds/DsInput.vue'
import DsSelect from './Ds/DsSelect.vue'
import DsCombobox from './Ds/DsCombobox.vue'
import DsButton from './Ds/DsButton.vue'
import DsModal from './Ds/DsModal.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  asetId: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue', 'saved', 'deleted'])

const asetStore = useAsetStore()
const peminjamanStore = usePeminjamanStore()

const isEdit = computed(() => Boolean(String(props.asetId || '').trim()))
const asetDitemukan = ref(true)
const statusAwal = ref('Tersedia')
const kondisiAwal = ref('Baik')
const namaAwal = ref('')
const pesanError = ref('')
const modalHapusTerbuka = ref(false)
const sedangMenyimpan = ref(false)
const sedangMenghapus = ref(false)
const hariIni = ambilTanggalHariIniLokal()

const jedaSingkat = (ms = 350) =>
  new Promise((resolve) => setTimeout(resolve, ms))

const sedangDipinjam = computed(
  () => isEdit.value && statusAwal.value === 'Dipinjam'
)

const dalamPerbaikan = computed(
  () => isEdit.value && statusAwal.value === 'Perbaikan'
)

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

const kondisiBaikSangatBaik = computed(() =>
  ['Sangat Baik', 'Baik'].includes(form.kondisi)
)

const panjangNomorSeriBersih = computed(
  () => String(form.nomorSeri || '').trim().length
)

const nomorSeriTidakValid = computed(() => panjangNomorSeriBersih.value < 5)

// Cek real-time apakah Nomor Seri sudah terdaftar di aset lain
const asetPemilikNomorSeri = computed(() => {
  const seriCek = String(form.nomorSeri || '').trim().toLowerCase()
  if (seriCek.length < 5) return null
  const idSedangEdit = isEdit.value
    ? String(props.asetId || '').trim().toUpperCase()
    : ''

  return (
    asetStore.daftarAset.find((a) => {
      if (idSedangEdit && a.id.toUpperCase() === idSedangEdit) return false
      return String(a.nomorSeri || '').trim().toLowerCase() === seriCek
    }) || null
  )
})

const nomorSeriDuplikatRealTime = computed(() =>
  Boolean(asetPemilikNomorSeri.value)
)

const kodeDuplikatRealTime = computed(() => {
  if (isEdit.value) return false
  const kodeCek = String(form.id || '').trim().toUpperCase()
  if (!kodeCek) return false
  return asetStore.daftarAset.some((a) => a.id.toUpperCase() === kodeCek)
})

const formLengkap = computed(() => {
  const namaOk = Boolean(String(form.nama || '').trim())
  const kodeOk =
    Boolean(String(form.id || '').trim()) && !kodeDuplikatRealTime.value
  const seriOk =
    panjangNomorSeriBersih.value >= 5 && !nomorSeriDuplikatRealTime.value
  const kategoriOk = Boolean(String(form.kategori || '').trim())
  const lokasiOk = Boolean(String(form.lokasi || '').trim())
  const tanggalOk = !form.tanggalBeli || form.tanggalBeli <= hariIni
  const keteranganOk = Boolean(String(form.keterangan || '').trim())

  return (
    namaOk &&
    kodeOk &&
    seriOk &&
    kategoriOk &&
    lokasiOk &&
    tanggalOk &&
    keteranganOk
  )
})

// Daftar saran kategori dari asetStore (bebas duplikat tanda baca/spasi/kapital)
const kategoriTersaring = computed(() => {
  const daftarKategori = asetStore.daftarKategoriUnik
  const kata = String(form.kategori || '').trim().toLowerCase()
  if (!kata) return daftarKategori

  const cocok = daftarKategori.filter((kat) => kat.toLowerCase().includes(kata))
  const persisSama = daftarKategori.some((kat) => kat.toLowerCase() === kata)
  return persisSama ? daftarKategori : cocok
})

function pilihKategori(kat) {
  form.kategori = kat
}

// Daftar saran lokasi dari asetStore (bebas duplikat tanda baca/spasi/kapital)
const lokasiTersaring = computed(() => {
  const daftarLokasi = asetStore.daftarLokasiUnik
  const kata = String(form.lokasi || '').trim().toLowerCase()
  if (!kata) return daftarLokasi

  const cocok = daftarLokasi.filter((lok) => lok.toLowerCase().includes(kata))
  const persisSama = daftarLokasi.some((lok) => lok.toLowerCase() === kata)
  return persisSama ? daftarLokasi : cocok
})

function pilihLokasi(lok) {
  form.lokasi = lok
}

const opsiKondisi = [
  { value: 'Sangat Baik', label: 'Sangat Baik' },
  { value: 'Baik', label: 'Baik' },
  { value: 'Rusak Ringan', label: 'Rusak Ringan' },
  { value: 'Rusak Berat', label: 'Rusak Berat' }
]

const opsiStatus = computed(() => [
  {
    value: 'Tersedia',
    label: 'Tersedia (Siap Dipinjam)',
    disabled: form.kondisi === 'Rusak Berat'
  },
  {
    value: 'Dipinjam',
    label: 'Dipinjam (Otomatis via Transaksi)',
    disabled: true
  },
  {
    value: 'Perbaikan',
    label: 'Maintenance / Dalam Perbaikan',
    disabled: kondisiBaikSangatBaik.value
  }
])

watch(
  () => form.kondisi,
  (kondisiBaru) => {
    if (sedangDipinjam.value || dalamPerbaikan.value) return
    if (
      ['Sangat Baik', 'Baik'].includes(kondisiBaru) &&
      form.status === 'Perbaikan'
    ) {
      form.status = 'Tersedia'
    } else if (kondisiBaru === 'Rusak Berat' && form.status === 'Tersedia') {
      form.status = 'Perbaikan'
    }
  }
)

function muatForm() {
  asetStore.muatAset()
  peminjamanStore.muatPeminjaman()
  pesanError.value = ''
  modalHapusTerbuka.value = false
  sedangMenyimpan.value = false
  sedangMenghapus.value = false

  if (isEdit.value) {
    const dataLama = asetStore.ambilAsetById(props.asetId)
    if (!dataLama) {
      asetDitemukan.value = false
      namaAwal.value = ''
      return
    }
    asetDitemukan.value = true
    statusAwal.value = dataLama.status
    kondisiAwal.value = dataLama.kondisi
    namaAwal.value = dataLama.nama
    Object.assign(form, {
      ...dataLama,
      kategori: rapikanNamaKategori(
        dataLama.kategori,
        asetStore.daftarKategoriUnik
      ),
      lokasi: rapikanNamaLokasi(dataLama.lokasi, asetStore.daftarLokasiUnik)
    })
  } else {
    asetDitemukan.value = true
    statusAwal.value = 'Tersedia'
    kondisiAwal.value = 'Baik'
    namaAwal.value = ''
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
  }
}

watch(
  () => [props.modelValue, props.asetId],
  ([terbuka]) => {
    if (terbuka) muatForm()
  },
  { immediate: true }
)

function sinkronLogMaintenance(asetData, statusSebelumnya) {
  peminjamanStore.muatPeminjaman()
  const masukMaintenance =
    asetData.status === 'Perbaikan' &&
    (!isEdit.value || statusSebelumnya !== 'Perbaikan')
  const keluarMaintenance =
    isEdit.value &&
    statusSebelumnya === 'Perbaikan' &&
    asetData.status !== 'Perbaikan'

  if (masukMaintenance) {
    const detailKerusakan = asetData.keterangan
      ? `Barang rusak dan lagi diperbaiki (${asetData.keterangan})`
      : 'Barang rusak dan lagi diperbaiki'

    peminjamanStore.mulaiPerbaikanAset({
      kodeAset: asetData.id,
      tglMulai: hariIni,
      catatan: detailKerusakan
    })
  } else if (keluarMaintenance) {
    peminjamanStore.selesaiPerbaikanAset(
      asetData.id,
      'Perbaikan selesai, barang siap digunakan kembali',
      asetData.kondisi
    )
  }
}

async function simpanForm() {
  if (sedangMenyimpan.value || sedangMenghapus.value) return
  pesanError.value = ''

  if (!form.nama.trim()) {
    pesanError.value = 'Nama aset wajib diisi.'
    return
  }
  if (!form.id.trim()) {
    pesanError.value = 'Kode aset wajib diisi.'
    return
  }

  const nomorSeriTrim = String(form.nomorSeri || '').trim()
  if (!nomorSeriTrim) {
    pesanError.value =
      'Nomor seri (Serial Number) wajib diisi dan tidak boleh kosong.'
    return
  }
  if (nomorSeriTrim.length < 5) {
    pesanError.value = 'Nomor seri (Serial Number) minimal harus 5 karakter.'
    return
  }
  if (asetPemilikNomorSeri.value) {
    pesanError.value = `Nomor seri "${nomorSeriTrim}" sudah terdaftar pada aset ${asetPemilikNomorSeri.value.nama} (${asetPemilikNomorSeri.value.id}).`
    return
  }

  const keteranganTrim = String(form.keterangan || '').trim()
  if (!keteranganTrim) {
    pesanError.value =
      'Catatan / spesifikasi aset wajib diisi dan tidak boleh kosong.'
    return
  }

  const kategoriFinal = rapikanNamaKategori(
    form.kategori,
    asetStore.daftarKategoriUnik
  )
  if (!kategoriFinal) {
    pesanError.value = 'Kategori aset wajib dipilih atau diisi.'
    return
  }

  const lokasiFinal = rapikanNamaLokasi(
    form.lokasi,
    asetStore.daftarLokasiUnik
  )
  if (!lokasiFinal) {
    pesanError.value = 'Lokasi penyimpanan aset wajib diisi.'
    return
  }

  if (form.tanggalBeli && form.tanggalBeli > hariIni) {
    pesanError.value =
      'Tanggal pembelian tidak boleh melebihi tanggal hari ini.'
    return
  }

  const idLama = isEdit.value ? String(props.asetId).toUpperCase() : ''
  const idBersih = isEdit.value ? idLama : form.id.trim().toUpperCase()

  if (!isEdit.value) {
    const kodeSudahAda = asetStore.daftarAset.some(
      (a) => a.id.toUpperCase() === idBersih
    )
    if (kodeSudahAda) {
      pesanError.value = `Kode aset "${idBersih}" sudah digunakan. Gunakan kode lain.`
      return
    }
  }

  if (sedangDipinjam.value) {
    form.status = 'Dipinjam'
  } else if (dalamPerbaikan.value) {
    form.kondisi = kondisiAwal.value
    form.status = 'Perbaikan'
  } else if (kondisiBaikSangatBaik.value && form.status === 'Perbaikan') {
    form.status = 'Tersedia'
  } else if (form.kondisi === 'Rusak Berat' && form.status === 'Tersedia') {
    form.status = 'Perbaikan'
  } else if (!isEdit.value && form.kondisi === 'Rusak Berat') {
    form.status = 'Perbaikan'
  }

  form.id = idBersih
  form.nama = form.nama.trim()
  form.nomorSeri = nomorSeriTrim
  form.lokasi = lokasiFinal
  form.keterangan = keteranganTrim
  form.kategori = kategoriFinal

  sedangMenyimpan.value = true
  try {
    if (isEdit.value) {
      const namaSebelumnya = namaAwal.value
      await Promise.all([asetStore.ubahAset(idLama, form), jedaSingkat(350)])
      peminjamanStore.sinkronkanAset({
        id: form.id,
        namaLama: namaSebelumnya,
        nama: form.nama
      })
      peminjamanStore.muatPeminjaman()
      sinkronLogMaintenance({ ...form }, statusAwal.value)
      emit('update:modelValue', false)
      emit('saved', { mode: 'edit', aset: { ...form } })
    } else {
      await Promise.all([asetStore.tambahAset(form), jedaSingkat(350)])
      sinkronLogMaintenance({ ...form }, 'Tersedia')
      emit('update:modelValue', false)
      emit('saved', { mode: 'tambah', aset: { ...form } })
    }
  } finally {
    sedangMenyimpan.value = false
  }
}

function konfirmasiHapus() {
  pesanError.value = ''
  const statusCek = String(statusAwal.value || '').trim().toLowerCase()
  if (statusCek === 'dipinjam') {
    pesanError.value =
      'Aset yang sedang dipinjam tidak dapat dihapus sebelum dikembalikan.'
    return
  }
  if (statusCek === 'perbaikan') {
    pesanError.value =
      'Aset yang sedang dalam status perbaikan (Maintenance) tidak dapat dihapus sebelum perbaikan diselesaikan.'
    return
  }
  modalHapusTerbuka.value = true
}

async function eksekusiHapusAset() {
  if (sedangMenghapus.value) return
  sedangMenghapus.value = true
  try {
    const dataTerhapus = { id: form.id, nama: form.nama }
    await Promise.all([asetStore.hapusAset(form.id), jedaSingkat(350)])
    modalHapusTerbuka.value = false
    emit('update:modelValue', false)
    emit('deleted', dataTerhapus)
  } finally {
    sedangMenghapus.value = false
  }
}
</script>

<style scoped>
.form-aset-row {
  align-items: start;
}

.kode-error-hint {
  margin: 5px 0 0 0;
  font-size: 0.75rem;
  font-weight: 500;
  color: #dc2626;
  line-height: 1.35;
}

.status-info-hint {
  margin: 6px 0 0 0;
  font-size: 0.76rem;
  color: #1d4ed8;
  background-color: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 8px;
  padding: 7px 10px;
  line-height: 1.4;
}

.status-lock-hint {
  margin: 6px 0 0 0;
  font-size: 0.76rem;
  color: #b45309;
  background-color: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 8px;
  padding: 7px 10px;
  line-height: 1.4;
}

.form-aset-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 4px;
}

.form-aset-footer-right {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.hapus-confirm-box {
  padding: 12px 14px;
  margin-bottom: 16px;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 8px;
}

.hapus-confirm-text {
  margin: 0;
  font-size: 0.86rem;
  color: #991b1b;
  line-height: 1.5;
}

@media (max-width: 640px) {
  .form-aset-row {
    grid-template-columns: 1fr !important;
    gap: 12px;
  }

  .form-aset-footer {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .form-aset-footer > div:first-child :deep(button) {
    width: 100%;
  }

  .form-aset-footer-right {
    width: 100%;
    margin-left: 0;
  }

  .form-aset-footer-right :deep(button) {
    flex: 1;
  }
}
</style>