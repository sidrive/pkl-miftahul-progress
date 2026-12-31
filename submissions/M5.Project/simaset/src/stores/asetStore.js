import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { supabase } from '../lib/supabase'

const KEY_COUNTER_ASET = 'simaset_last_aset_id'

// Daftar kategori & lokasi standar perusahaan sebagai acuan awal autofill
const KATEGORI_STANDAR_ASET = [
  'Laptop',
  'Monitor',
  'Elektronik',
  'Multimedia',
  'Furnitur'
]

const LOKASI_STANDAR_ASET = [
  'Ruang IT - Lantai 2',
  'Ruang Administrasi',
  'Ruang Operasional',
  'Ruang Marketing',
  'Ruang Meeting Utama',
  'Gudang'
]

// Helper format tanggal lokal YYYY-MM-DD (mengikuti jam lokal WIB)
function ambilTanggalHariIniLokal() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const tanggal = String(sekarang.getDate()).padStart(2, '0')
  return `${tahun}-${bulan}-${tanggal}`
}

// Helper format jam lokal HH:mm (WIB)
function ambilJamSekarangLokal() {
  const sekarang = new Date()
  const jam = String(sekarang.getHours()).padStart(2, '0')
  const menit = String(sekarang.getMinutes()).padStart(2, '0')
  return `${jam}:${menit}`
}

function ambilAngkaKodeAset(kode) {
  const angka = parseInt(String(kode || '').replace(/^AST-/i, ''), 10)
  return !isNaN(angka) && angka > 0 ? angka : 0
}

// Kunci pembanding teks agar beda koma/strip/spasi/kapital tidak dianggap ganda
function buatKunciTeks(teks) {
  return String(teks || '')
    .toLowerCase()
    .replace(/[,.\-_/]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Rapikan penulisan kategori agar konsisten dengan daftar kategori yang sudah ada
export function rapikanNamaKategori(nilaiInput, daftarAcuan = []) {
  const bersih = String(nilaiInput || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!bersih) return ''

  const kunciInput = buatKunciTeks(bersih)
  const semuaAcuan = [...KATEGORI_STANDAR_ASET, ...daftarAcuan]
  const cocok = semuaAcuan.find((item) => buatKunciTeks(item) === kunciInput)

  return cocok || bersih
}

// Rapikan penulisan lokasi agar konsisten dengan daftar lokasi yang sudah ada
export function rapikanNamaLokasi(nilaiInput, daftarAcuan = []) {
  const bersih = String(nilaiInput || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!bersih) return ''

  const kunciInput = buatKunciTeks(bersih)
  const semuaAcuan = [...LOKASI_STANDAR_ASET, ...daftarAcuan]
  const cocok = semuaAcuan.find((item) => buatKunciTeks(item) === kunciInput)

  return cocok || bersih
}

// Penerjemah format baris Supabase (snake_case) -> format objek Vue (camelCase)
function dariBarisSupabase(baris) {
  return {
    id: baris.id || '',
    nama: baris.nama || '',
    kategori: rapikanNamaKategori(baris.kategori || ''),
    nomorSeri: baris.nomor_seri || '',
    lokasi: rapikanNamaLokasi(baris.lokasi || ''),
    kondisi: baris.kondisi || 'Baik',
    status: baris.status || 'Tersedia',
    tanggalBeli: baris.tanggal_beli || '',
    keterangan: baris.keterangan || '',
    tglDibuat: baris.tgl_dibuat || '',
    jamDibuat: baris.jam_dibuat || '',
    tglDiubah: baris.tgl_diubah || '',
    jamDiubah: baris.jam_diubah || ''
  }
}

// Penerjemah format objek Vue (camelCase) -> format kolom Supabase (snake_case)
function keBarisSupabase(item) {
  return {
    id: String(item.id || '').trim().toUpperCase(),
    nama: item.nama || '',
    kategori: rapikanNamaKategori(item.kategori || ''),
    nomor_seri: item.nomorSeri || '',
    lokasi: rapikanNamaLokasi(item.lokasi || ''),
    kondisi: item.kondisi || 'Baik',
    status: item.status || 'Tersedia',
    tanggal_beli: item.tanggalBeli || '',
    keterangan: item.keterangan || '',
    tgl_dibuat: item.tglDibuat || '',
    jam_dibuat: item.jamDibuat || '',
    tgl_diubah: item.tglDiubah || '',
    jam_diubah: item.jamDiubah || ''
  }
}

// Data awal aset perusahaan (otomatis diisikan jika tabel Supabase masih kosong)
const dataAwalAset = [
  {
    id: 'AST-001',
    nama: 'MacBook Pro M2 14"',
    kategori: 'Laptop',
    nomorSeri: 'SN-MBP-202601',
    lokasi: 'Ruang IT - Lantai 2',
    kondisi: 'Baik',
    status: 'Tersedia',
    tanggalBeli: '2026-01-15',
    keterangan: 'Laptop operasional tim Frontend Developer'
  },
  {
    id: 'AST-002',
    nama: 'Dell Latitude 5430',
    kategori: 'Laptop',
    nomorSeri: 'SN-DLL-202602',
    lokasi: 'Ruang Operasional',
    kondisi: 'Baik',
    status: 'Dipinjam',
    tanggalBeli: '2026-02-10',
    keterangan: 'Dipakai untuk kegiatan operasional lapangan'
  },
  {
    id: 'AST-003',
    nama: 'Proyektor Epson EB-X500',
    kategori: 'Elektronik',
    nomorSeri: 'SN-EPS-202603',
    lokasi: 'Ruang Meeting Utama',
    kondisi: 'Baik',
    status: 'Tersedia',
    tanggalBeli: '2026-02-20',
    keterangan: 'Proyektor presentasi ruang rapat lantai 1'
  },
  {
    id: 'AST-004',
    nama: 'Monitor LG UltraWide 29"',
    kategori: 'Monitor',
    nomorSeri: 'SN-LGU-202604',
    lokasi: 'Ruang IT - Lantai 2',
    kondisi: 'Baik',
    status: 'Tersedia',
    tanggalBeli: '2026-03-05',
    keterangan: 'Monitor eksternal workstation desain & coding'
  },
  {
    id: 'AST-005',
    nama: 'Printer HP LaserJet Pro M404',
    kategori: 'Elektronik',
    nomorSeri: 'SN-HPL-202605',
    lokasi: 'Ruang Administrasi',
    kondisi: 'Rusak Ringan',
    status: 'Perbaikan',
    tanggalBeli: '2025-11-12',
    keterangan: 'Sedang pengecekan roller penarik kertas'
  },
  {
    id: 'AST-006',
    nama: 'Kamera Sony Alpha A6400',
    kategori: 'Multimedia',
    nomorSeri: 'SN-SNY-202606',
    lokasi: 'Ruang Marketing',
    kondisi: 'Baik',
    status: 'Tersedia',
    tanggalBeli: '2026-04-02',
    keterangan: 'Kamera dokumentasi acara dan konten perusahaan'
  }
]

export const useAsetStore = defineStore('aset', () => {
  // 1. State utama daftar aset
  const daftarAset = ref([])
  const sudahDimuat = ref(false)
  const sedangMemuat = ref(false)
  let realtimeAktif = false
  let timerSinkron = null

  // Simpan cadangan ke localStorage agar tampilan tetap instan
  function simpanKeStorage() {
    localStorage.setItem('simaset_aset', JSON.stringify(daftarAset.value))
  }

  function hitungNomorTertinggi() {
    const maxAset = daftarAset.value.reduce(
      (max, item) => Math.max(max, ambilAngkaKodeAset(item.id)),
      0
    )

    let maxRiwayat = 0
    try {
      const riwayatTersimpan = localStorage.getItem('simaset_peminjaman')
      if (riwayatTersimpan) {
        const daftarRiwayat = JSON.parse(riwayatTersimpan)
        if (Array.isArray(daftarRiwayat)) {
          maxRiwayat = daftarRiwayat.reduce(
            (max, item) => Math.max(max, ambilAngkaKodeAset(item.kodeAset)),
            0
          )
        }
      }
    } catch {
      maxRiwayat = 0
    }

    const maxCounter = parseInt(localStorage.getItem(KEY_COUNTER_ASET) || '0', 10)
    return Math.max(maxAset, maxRiwayat, isNaN(maxCounter) ? 0 : maxCounter)
  }

  function perbaruiCounterAset(angkaBaru = 0) {
    const tertinggi = Math.max(hitungNomorTertinggi(), angkaBaru)
    localStorage.setItem(KEY_COUNTER_ASET, String(tertinggi))
    return tertinggi
  }

  // 2. Muat data aset dari Supabase (dengan cache lokal instan & auto-seed jika tabel masih kosong)
  async function muatAset() {
    if (daftarAset.value.length === 0) {
      const cacheLokal = localStorage.getItem('simaset_aset')
      if (cacheLokal) {
        try {
          daftarAset.value = JSON.parse(cacheLokal)
        } catch {
          daftarAset.value = []
        }
      }
    }

    if (sedangMemuat.value) return
    sedangMemuat.value = true

    try {
      const { data, error } = await supabase
        .from('aset')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Gagal memuat data aset dari Supabase:', error.message)
        if (daftarAset.value.length === 0) {
          daftarAset.value = dataAwalAset
          simpanKeStorage()
        }
        return
      }

      if (Array.isArray(data) && data.length > 0) {
        daftarAset.value = data.map(dariBarisSupabase)
        simpanKeStorage()
      } else {
        // Jika tabel aset di Supabase masih kosong, isi otomatis dengan dataAwalAset
        const barisSeed = dataAwalAset.map(keBarisSupabase)
        const { data: hasilSeed, error: errorSeed } = await supabase
          .from('aset')
          .insert(barisSeed)
          .select()

        if (!errorSeed && Array.isArray(hasilSeed)) {
          daftarAset.value = hasilSeed.map(dariBarisSupabase)
        } else {
          if (errorSeed) {
            console.error('Gagal mengisi data awal aset ke Supabase:', errorSeed.message)
          }
          daftarAset.value = dataAwalAset
        }
        simpanKeStorage()
      }

      perbaruiCounterAset()
      sudahDimuat.value = true
    } finally {
      sedangMemuat.value = false
    }
  }

  // Pendengar perubahan real-time dari Supabase untuk tabel `aset`
  function aktifkanRealtimeAset() {
    if (realtimeAktif) return
    realtimeAktif = true

    supabase
      .channel('simaset-realtime-aset')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'aset' },
        () => {
          clearTimeout(timerSinkron)
          timerSinkron = setTimeout(() => {
            muatAset()
          }, 250)
        }
      )
      .subscribe()
  }

  // Jalankan muatAset & aktifkan channel real-time saat store pertama kali dipanggil
  if (!sudahDimuat.value) {
    muatAset()
  }
  aktifkanRealtimeAset()

  // 3. Getters (Computed): Ringkasan statistik aset per status untuk Dashboard
  const totalAset = computed(() => daftarAset.value.length)
  const jumlahTersedia = computed(
    () => daftarAset.value.filter((a) => a.status === 'Tersedia').length
  )
  const jumlahDipinjam = computed(
    () => daftarAset.value.filter((a) => a.status === 'Dipinjam').length
  )
  const jumlahPerbaikan = computed(
    () => daftarAset.value.filter((a) => a.status === 'Perbaikan').length
  )

  // 4. Getters Notifikasi Kondisi Barang Rusak & Maintenance
  const asetMaintenance = computed(() =>
    daftarAset.value.filter(
      (a) => a.status === 'Perbaikan' || a.kondisi === 'Rusak Berat'
    )
  )

  const asetRusakRingan = computed(() =>
    daftarAset.value.filter(
      (a) => a.status !== 'Perbaikan' && a.kondisi === 'Rusak Ringan'
    )
  )

  const asetBermasalah = computed(() => {
    const daftarKritis = asetMaintenance.value.map((a) => ({
      ...a,
      levelNotif: 'danger',
      labelNotif: a.kondisi === 'Rusak Berat' ? 'Rusak Berat / Maintenance' : 'Maintenance'
    }))

    const daftarPeringatan = asetRusakRingan.value.map((a) => ({
      ...a,
      levelNotif: 'warning',
      labelNotif: 'Rusak Ringan'
    }))

    return [...daftarKritis, ...daftarPeringatan]
  })

  const totalNotifKondisi = computed(() => asetBermasalah.value.length)

  // Daftar kategori unik (gabungan kategori standar + kategori aset aktif tanpa duplikat)
  const daftarKategoriUnik = computed(() => {
    const petaUnik = new Map()

    const tambahJikaUnik = (nilai) => {
      const rapi = rapikanNamaKategori(nilai)
      if (!rapi) return
      const kunci = buatKunciTeks(rapi)
      if (!petaUnik.has(kunci)) {
        petaUnik.set(kunci, rapi)
      }
    }

    KATEGORI_STANDAR_ASET.forEach((kat) => tambahJikaUnik(kat))
    daftarAset.value.forEach((a) => tambahJikaUnik(a.kategori))

    return [...petaUnik.values()]
  })

  // Daftar lokasi penyimpanan unik (gabungan lokasi aset aktif + lokasi standar tanpa duplikat)
  const daftarLokasiUnik = computed(() => {
    const petaUnik = new Map()

    const tambahJikaUnik = (nilai) => {
      const rapi = rapikanNamaLokasi(nilai)
      if (!rapi) return
      const kunci = buatKunciTeks(rapi)
      if (!petaUnik.has(kunci)) {
        petaUnik.set(kunci, rapi)
      }
    }

    daftarAset.value.forEach((a) => tambahJikaUnik(a.lokasi))
    LOKASI_STANDAR_ASET.forEach((lok) => tambahJikaUnik(lok))

    return [...petaUnik.values()]
  })

  // 5. Helper: Cari 1 aset berdasarkan ID (untuk DetailAsetView & mode Edit)
  function ambilAsetById(id) {
    return daftarAset.value.find((a) => a.id.toLowerCase() === String(id).toLowerCase()) || null
  }

  // Generator kode aset berikutnya (permanen, tidak pernah mengulang ID yang sudah pernah dipakai)
  function buatIdOtomatis() {
    const tertinggi = hitungNomorTertinggi()
    return `AST-${String(tertinggi + 1).padStart(3, '0')}`
  }

  // 6. Actions CRUD Aset (sinkron ke state lokal + Supabase)
  async function tambahAset(dataBaru) {
    const idBersih = dataBaru.id.trim().toUpperCase()
    const kategoriRapi = rapikanNamaKategori(dataBaru.kategori, daftarKategoriUnik.value)
    const lokasiRapi = rapikanNamaLokasi(dataBaru.lokasi, daftarLokasiUnik.value)
    const itemBaru = {
      ...dataBaru,
      id: idBersih,
      kategori: kategoriRapi,
      lokasi: lokasiRapi,
      tglDibuat: dataBaru.tglDibuat || ambilTanggalHariIniLokal(),
      jamDibuat: dataBaru.jamDibuat || ambilJamSekarangLokal()
    }

    daftarAset.value.unshift(itemBaru)
    simpanKeStorage()
    perbaruiCounterAset(ambilAngkaKodeAset(idBersih))

    const { error } = await supabase
      .from('aset')
      .insert([keBarisSupabase(itemBaru)])

    if (error) {
      console.error('Gagal menambah aset ke Supabase:', error.message)
    }
  }

  async function ubahAset(idLama, dataUpdate) {
    const index = daftarAset.value.findIndex((a) => a.id === idLama)
    if (index !== -1) {
      const idBersih = dataUpdate.id.trim().toUpperCase()
      const kategoriRapi = rapikanNamaKategori(dataUpdate.kategori, daftarKategoriUnik.value)
      const lokasiRapi = rapikanNamaLokasi(dataUpdate.lokasi, daftarLokasiUnik.value)
      const dataLama = daftarAset.value[index]
      const itemTerbaru = {
        ...dataLama,
        ...dataUpdate,
        id: idBersih,
        kategori: kategoriRapi,
        lokasi: lokasiRapi,
        tglDibuat: dataLama.tglDibuat || dataUpdate.tglDibuat || '',
        jamDibuat: dataLama.jamDibuat || dataUpdate.jamDibuat || '',
        tglDiubah: ambilTanggalHariIniLokal(),
        jamDiubah: ambilJamSekarangLokal()
      }

      daftarAset.value[index] = itemTerbaru
      simpanKeStorage()
      perbaruiCounterAset(ambilAngkaKodeAset(idBersih))

      const { error } = await supabase
        .from('aset')
        .update(keBarisSupabase(itemTerbaru))
        .eq('id', idLama)

      if (error) {
        console.error('Gagal memperbarui aset di Supabase:', error.message)
      }
    }
  }

  async function hapusAset(id) {
    perbaruiCounterAset(ambilAngkaKodeAset(id))
    daftarAset.value = daftarAset.value.filter((a) => a.id !== id)
    simpanKeStorage()

    const { error } = await supabase
      .from('aset')
      .delete()
      .eq('id', id)

    if (error) {
      console.error('Gagal menghapus aset di Supabase:', error.message)
    }
  }

  return {
    daftarAset,
    totalAset,
    jumlahTersedia,
    jumlahDipinjam,
    jumlahPerbaikan,
    asetMaintenance,
    asetRusakRingan,
    asetBermasalah,
    totalNotifKondisi,
    daftarKategoriUnik,
    daftarLokasiUnik,
    muatAset,
    ambilAsetById,
    buatIdOtomatis,
    tambahAset,
    ubahAset,
    hapusAset
  }
})