import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useAsetStore } from './asetStore'
import { supabase } from '../lib/supabase'

// Batas maksimal aset yang boleh sedang dipinjam bersamaan oleh 1 karyawan (Single Source of Truth)
export const BATAS_MAKSIMAL_PINJAM = 2

// Helper format tanggal lokal YYYY-MM-DD (mengikuti jam lokal WIB, bukan UTC)
export function ambilTanggalHariIniLokal() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const tanggal = String(sekarang.getDate()).padStart(2, '0')
  return `${tahun}-${bulan}-${tanggal}`
}

// Helper format jam lokal HH:mm (WIB)
export function ambilJamSekarangLokal() {
  const sekarang = new Date()
  const jam = String(sekarang.getHours()).padStart(2, '0')
  const menit = String(sekarang.getMinutes()).padStart(2, '0')
  return `${jam}:${menit}`
}

function normalisasiTeks(nilai) {
  return String(nilai || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase()
}

// ============================================================================
// ADAPTER TABEL `peminjaman` (Transaksi Pinjam-Kembali Karyawan)
// ============================================================================
function dariBarisPeminjaman(baris) {
  const catatan = baris.catatan_kembali || ''
  return {
    id: baris.id || '',
    kodeAset: baris.kode_aset || '',
    namaAset: baris.nama_aset || '',
    kodePeminjam: baris.kode_peminjam || '',
    namaPeminjam: baris.nama_peminjam || '',
    divisi: baris.divisi || '',
    tglPinjam: baris.tgl_pinjam || '',
    jamPinjam: baris.jam_pinjam || '',
    estimasiKembali: baris.estimasi_kembali || '',
    tglKembali: baris.tgl_kembali || null,
    jamKembali: baris.jam_kembali || '',
    keperluan: baris.keperluan || '',
    catatanKembali: catatan,
    catatanPengembalian: catatan,
    kondisiAwal: baris.kondisi_awal || '',
    kondisiKembali: baris.kondisi_kembali || '',
    isMaintenance: false,
    status: baris.status || 'Dipinjamkan'
  }
}

function keBarisPeminjaman(item) {
  return {
    id: String(item.id || '').trim(),
    kode_aset: item.kodeAset || '',
    nama_aset: item.namaAset || '',
    kode_peminjam: item.kodePeminjam || '',
    nama_peminjam: item.namaPeminjam || '',
    divisi: item.divisi || '',
    tgl_pinjam: item.tglPinjam || '',
    jam_pinjam: item.jamPinjam || '',
    estimasi_kembali: item.estimasiKembali || '',
    tgl_kembali: item.tglKembali || '',
    jam_kembali: item.jamKembali || '',
    keperluan: item.keperluan || '',
    catatan_kembali: item.catatanKembali || item.catatanPengembalian || '',
    kondisi_awal: item.kondisiAwal || '',
    kondisi_kembali: item.kondisiKembali || '',
    is_maintenance: false,
    status: item.status || 'Dipinjamkan'
  }
}

// ============================================================================
// ADAPTER TABEL `perbaikan` (Riwayat Maintenance Barang Rusak & Selesai)
// ============================================================================
function dariBarisPerbaikan(baris) {
  const selesai =
    baris.status === 'Selesai Diperbaiki' || Boolean(String(baris.tgl_selesai || '').trim())
  const catatanAkhir = baris.catatan_selesai || ''

  return {
    id: baris.id || '',
    kodeAset: baris.kode_aset || '',
    namaAset: baris.nama_aset || '',
    // Field native tabel perbaikan
    penanggungJawab: baris.penanggung_jawab || 'Admin Aset',
    tglMulai: baris.tgl_mulai || '',
    jamMulai: baris.jam_mulai || '',
    estimasiSelesai: baris.estimasi_selesai || '',
    tglSelesai: baris.tgl_selesai || '',
    jamSelesai: baris.jam_selesai || '',
    diagnosaKerusakan: baris.diagnosa_kerusakan || '',
    catatanSelesai: catatanAkhir,
    kondisiAkhir: baris.kondisi_akhir || '',
    statusPerbaikan: selesai ? 'Selesai Diperbaiki' : 'Sedang Diperbaiki',
    // Alias kompatibilitas agar seluruh komponen UI existing tetap berjalan tanpa ubah tampilan
    kodePeminjam: 'MAINTENANCE',
    namaPeminjam: baris.penanggung_jawab || 'Admin Aset',
    divisi: baris.divisi || 'Perbaikan Inventaris',
    tglPinjam: baris.tgl_mulai || '',
    jamPinjam: baris.jam_mulai || '',
    estimasiKembali: baris.estimasi_selesai || '',
    tglKembali: selesai ? baris.tgl_selesai || '' : '',
    jamKembali: selesai ? baris.jam_selesai || '' : '',
    keperluan: baris.diagnosa_kerusakan || '',
    catatanKembali: catatanAkhir,
    catatanPengembalian: catatanAkhir,
    kondisiAwal: baris.kondisi_awal || '',
    kondisiKembali: baris.kondisi_akhir || '',
    isMaintenance: true,
    status: selesai ? 'Dikembalikan' : 'Maintenance'
  }
}

function keBarisPerbaikan(item) {
  const sudahSelesai =
    item.statusPerbaikan === 'Selesai Diperbaiki' ||
    item.status === 'Dikembalikan' ||
    Boolean(String(item.tglSelesai || item.tglKembali || '').trim())

  return {
    id: String(item.id || '').trim(),
    kode_aset: item.kodeAset || '',
    nama_aset: item.namaAset || '',
    penanggung_jawab: item.penanggungJawab || item.namaPeminjam || 'Admin Aset',
    divisi: item.divisi || 'Perbaikan Inventaris',
    tgl_mulai: item.tglMulai || item.tglPinjam || '',
    jam_mulai: item.jamMulai || item.jamPinjam || '',
    estimasi_selesai: item.estimasiSelesai || item.estimasiKembali || '',
    tgl_selesai: sudahSelesai ? item.tglSelesai || item.tglKembali || '' : '',
    jam_selesai: sudahSelesai ? item.jamSelesai || item.jamKembali || '' : '',
    diagnosa_kerusakan: item.diagnosaKerusakan || item.keperluan || '',
    catatan_selesai: item.catatanSelesai || item.catatanKembali || item.catatanPengembalian || '',
    kondisi_awal: item.kondisiAwal || '',
    kondisi_akhir: item.kondisiAkhir || item.kondisiKembali || '',
    status: sudahSelesai ? 'Selesai Diperbaiki' : 'Sedang Diperbaiki'
  }
}

// Data awal transaksi peminjaman (konsisten dengan AST-002 sedang Dipinjam)
const dataAwalPeminjaman = [
  {
    id: 'PJM-003',
    kodeAset: 'AST-002',
    namaAset: 'Dell Latitude 5430',
    kodePeminjam: 'KRY-05',
    namaPeminjam: 'Alex Santoso',
    divisi: 'Divisi Operasional',
    tglPinjam: '2026-11-13',
    jamPinjam: '09:15',
    estimasiKembali: '2026-12-10',
    tglKembali: null,
    jamKembali: '',
    keperluan: 'Operasional survei lapangan dan presentasi klien',
    catatanKembali: '',
    kondisiKembali: '',
    isMaintenance: false,
    status: 'Dipinjamkan'
  },
  {
    id: 'PJM-002',
    kodeAset: 'AST-001',
    namaAset: 'MacBook Pro M2 14"',
    kodePeminjam: 'KRY-04',
    namaPeminjam: 'Mariana Budy',
    divisi: 'Divisi Keuangan',
    tglPinjam: '2026-11-04',
    jamPinjam: '10:05',
    estimasiKembali: '2026-11-11',
    tglKembali: '2026-11-11',
    jamKembali: '16:30',
    keperluan: 'Rekap laporan keuangan bulanan',
    catatanKembali: 'Dikembalikan lengkap dengan charger original',
    kondisiKembali: 'Baik',
    isMaintenance: false,
    status: 'Dikembalikan'
  },
  {
    id: 'PJM-001',
    kodeAset: 'AST-003',
    namaAset: 'Proyektor Epson EB-X500',
    kodePeminjam: 'KRY-06',
    namaPeminjam: 'Rina Kusuma',
    divisi: 'Divisi Sales',
    tglPinjam: '2026-10-18',
    jamPinjam: '08:45',
    estimasiKembali: '2026-10-25',
    tglKembali: '2026-10-25',
    jamKembali: '15:20',
    keperluan: 'Presentasi produk tim marketing',
    catatanKembali: 'Kondisi normal, kabel HDMI lengkap',
    kondisiKembali: 'Baik',
    isMaintenance: false,
    status: 'Dikembalikan'
  }
]

// Data awal riwayat perbaikan (konsisten dengan AST-005 status awal Perbaikan)
const dataAwalPerbaikan = [
  dariBarisPerbaikan({
    id: 'MNT-001',
    kode_aset: 'AST-005',
    nama_aset: 'Printer HP LaserJet Pro M404',
    penanggung_jawab: 'Admin Aset',
    divisi: 'Perbaikan Inventaris',
    tgl_mulai: '2026-12-28',
    jam_mulai: '10:00',
    estimasi_selesai: '-',
    tgl_selesai: '',
    jam_selesai: '',
    diagnosa_kerusakan: 'Sedang pengecekan roller penarik kertas',
    catatan_selesai: '',
    kondisi_awal: 'Rusak Ringan',
    kondisi_akhir: '',
    status: 'Sedang Diperbaiki'
  })
]

export const usePeminjamanStore = defineStore('peminjaman', () => {
  const asetStore = useAsetStore()

  // 1. State terpisah untuk tabel `peminjaman` dan tabel `perbaikan`
  const daftarTransaksiPinjam = ref([])
  const daftarPerbaikan = ref([])
  const sudahDimuat = ref(false)
  const sedangMemuat = ref(false)
  let realtimeAktif = false
  let timerSinkron = null

  // Gabungan reaktif untuk kompatibilitas seluruh tampilan & filter existing
  const daftarPeminjaman = computed(() => [
    ...daftarPerbaikan.value,
    ...daftarTransaksiPinjam.value
  ])

  function simpanPinjamKeStorage() {
    localStorage.setItem('simaset_peminjaman', JSON.stringify(daftarTransaksiPinjam.value))
  }

  function simpanPerbaikanKeStorage() {
    localStorage.setItem('simaset_perbaikan', JSON.stringify(daftarPerbaikan.value))
  }

  // 2. Muat data dari tabel `peminjaman` dan `perbaikan` di Supabase
  async function muatPeminjaman() {
    if (daftarTransaksiPinjam.value.length === 0) {
      const cachePinjam = localStorage.getItem('simaset_peminjaman')
      if (cachePinjam) {
        try {
          const parsed = JSON.parse(cachePinjam)
          daftarTransaksiPinjam.value = Array.isArray(parsed)
            ? parsed.filter((item) => !item.isMaintenance && item.kodePeminjam !== 'MAINTENANCE')
            : []
        } catch {
          daftarTransaksiPinjam.value = []
        }
      }
    }

    if (daftarPerbaikan.value.length === 0) {
      const cachePerbaikan = localStorage.getItem('simaset_perbaikan')
      if (cachePerbaikan) {
        try {
          const parsed = JSON.parse(cachePerbaikan)
          daftarPerbaikan.value = Array.isArray(parsed) ? parsed : []
        } catch {
          daftarPerbaikan.value = []
        }
      }
    }

    if (sedangMemuat.value) return
    sedangMemuat.value = true

    try {
      const [resPinjam, resPerbaikan] = await Promise.all([
        supabase.from('peminjaman').select('*').order('created_at', { ascending: false }),
        supabase.from('perbaikan').select('*').order('created_at', { ascending: false })
      ])

      // A. Proses tabel `peminjaman`
      if (resPinjam.error) {
        console.error('Gagal memuat data peminjaman dari Supabase:', resPinjam.error.message)
        if (daftarTransaksiPinjam.value.length === 0) {
          daftarTransaksiPinjam.value = dataAwalPeminjaman
          simpanPinjamKeStorage()
        }
      } else if (Array.isArray(resPinjam.data) && resPinjam.data.length > 0) {
        daftarTransaksiPinjam.value = resPinjam.data
          .filter((b) => !b.is_maintenance && b.kode_peminjam !== 'MAINTENANCE')
          .map(dariBarisPeminjaman)
        simpanPinjamKeStorage()
      } else {
        const barisSeedPinjam = dataAwalPeminjaman.map(keBarisPeminjaman)
        const { data: hasilSeed, error: errSeed } = await supabase
          .from('peminjaman')
          .insert(barisSeedPinjam)
          .select()

        if (!errSeed && Array.isArray(hasilSeed)) {
          daftarTransaksiPinjam.value = hasilSeed.map(dariBarisPeminjaman)
        } else {
          if (errSeed) console.error('Gagal seed peminjaman ke Supabase:', errSeed.message)
          daftarTransaksiPinjam.value = dataAwalPeminjaman
        }
        simpanPinjamKeStorage()
      }

      // B. Proses tabel `perbaikan`
      if (resPerbaikan.error) {
        console.error('Gagal memuat data perbaikan dari Supabase:', resPerbaikan.error.message)
        if (daftarPerbaikan.value.length === 0) {
          daftarPerbaikan.value = dataAwalPerbaikan
          simpanPerbaikanKeStorage()
        }
      } else if (Array.isArray(resPerbaikan.data) && resPerbaikan.data.length > 0) {
        daftarPerbaikan.value = resPerbaikan.data.map(dariBarisPerbaikan)
        simpanPerbaikanKeStorage()
      } else {
        const barisSeedPerbaikan = dataAwalPerbaikan.map(keBarisPerbaikan)
        const { data: hasilSeedPerbaikan, error: errSeedPerbaikan } = await supabase
          .from('perbaikan')
          .insert(barisSeedPerbaikan)
          .select()

        if (!errSeedPerbaikan && Array.isArray(hasilSeedPerbaikan)) {
          daftarPerbaikan.value = hasilSeedPerbaikan.map(dariBarisPerbaikan)
        } else {
          if (errSeedPerbaikan) {
            console.error('Gagal seed perbaikan ke Supabase:', errSeedPerbaikan.message)
          }
          daftarPerbaikan.value = dataAwalPerbaikan
        }
        simpanPerbaikanKeStorage()
      }

      sudahDimuat.value = true
    } finally {
      sedangMemuat.value = false
    }
  }

  // Pendengar perubahan real-time dari Supabase untuk tabel `peminjaman` dan `perbaikan`
  function aktifkanRealtimeTransaksi() {
    if (realtimeAktif) return
    realtimeAktif = true

    const jadwalkanSinkron = () => {
      clearTimeout(timerSinkron)
      timerSinkron = setTimeout(() => {
        muatPeminjaman()
      }, 250)
    }

    supabase
      .channel('simaset-realtime-transaksi')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'peminjaman' },
        jadwalkanSinkron
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'perbaikan' },
        jadwalkanSinkron
      )
      .subscribe()
  }

  if (!sudahDimuat.value) {
    muatPeminjaman()
  }
  aktifkanRealtimeTransaksi()

  // 3. Getters ringkasan transaksi & perbaikan lewat estimasi
  const totalTransaksi = computed(() => daftarPeminjaman.value.length)
  const jumlahSedangDipinjam = computed(
    () => daftarTransaksiPinjam.value.filter((p) => p.status === 'Dipinjamkan').length
  )
  const jumlahDikembalikan = computed(
    () => daftarPeminjaman.value.filter((p) => p.status === 'Dikembalikan').length
  )
  const maintenanceTerlambat = computed(() => {
    const hariIni = ambilTanggalHariIniLokal()
    return daftarPerbaikan.value.filter(
      (p) =>
        p.status === 'Maintenance' &&
        !p.tglKembali &&
        p.estimasiKembali &&
        p.estimasiKembali !== '-' &&
        String(p.estimasiKembali).trim() < hariIni
    )
  })

  // 4. Helper riwayat per aset, peminjaman/maintenance aktif per aset, & riwayat per karyawan
  function riwayatPerAset(kodeAset) {
    const target = normalisasiTeks(kodeAset)
    return daftarPeminjaman.value.filter((p) => normalisasiTeks(p.kodeAset) === target)
  }

  function peminjamanAktifByAset(kodeAset) {
    const target = normalisasiTeks(kodeAset)
    return (
      daftarTransaksiPinjam.value.find(
        (p) => normalisasiTeks(p.kodeAset) === target && p.status === 'Dipinjamkan'
      ) || null
    )
  }

  function maintenanceAktifByAset(kodeAset, namaAset = '') {
    const target = normalisasiTeks(kodeAset)
    const targetNama = normalisasiTeks(namaAset)
    return (
      daftarPerbaikan.value.find((p) => {
        const cocokKode = normalisasiTeks(p.kodeAset) === target
        const cocokNama = !targetNama || normalisasiTeks(p.namaAset) === targetNama
        return cocokKode && cocokNama && p.status === 'Maintenance' && !p.tglKembali
      }) || null
    )
  }

  function riwayatPerKaryawan(kodeKaryawan, namaKaryawan = '') {
    const kodeTarget = normalisasiTeks(kodeKaryawan)
    const namaTarget = normalisasiTeks(namaKaryawan)

    return daftarTransaksiPinjam.value.filter((p) => {
      const kodeItem = normalisasiTeks(p.kodePeminjam)
      const namaItem = normalisasiTeks(p.namaPeminjam)

      if (kodeTarget && kodeItem && kodeItem !== '-' && kodeItem !== 'manual') {
        return kodeItem === kodeTarget
      }

      return Boolean(namaTarget && namaItem === namaTarget)
    })
  }

  function peminjamanAktifByKaryawan(kodeKaryawan, namaKaryawan = '') {
    return riwayatPerKaryawan(kodeKaryawan, namaKaryawan).filter(
      (p) => p.status === 'Dipinjamkan'
    )
  }

  // Cek kuota peminjaman aktif karyawan terhadap batas maksimal
  function cekKuotaKaryawan(kodeKaryawan, namaKaryawan = '') {
    const daftarAktif = peminjamanAktifByKaryawan(kodeKaryawan, namaKaryawan)
    const jumlahAktif = daftarAktif.length
    const sisa = Math.max(0, BATAS_MAKSIMAL_PINJAM - jumlahAktif)
    const penuh = jumlahAktif >= BATAS_MAKSIMAL_PINJAM

    return {
      batas: BATAS_MAKSIMAL_PINJAM,
      jumlahAktif,
      sisa,
      penuh,
      daftarAktif
    }
  }

  function buatIdTransaksiOtomatis() {
    const maxAngka = daftarTransaksiPinjam.value.reduce((max, item) => {
      const angka = parseInt(String(item.id || '').replace('PJM-', ''), 10)
      return !isNaN(angka) && angka > max ? angka : max
    }, 0)
    return `PJM-${String(maxAngka + 1).padStart(3, '0')}`
  }

  function buatIdPerbaikanOtomatis() {
    const maxAngka = daftarPerbaikan.value.reduce((max, item) => {
      const angka = parseInt(String(item.id || '').replace('MNT-', ''), 10)
      return !isNaN(angka) && angka > max && angka < 100000 ? angka : max
    }, 0)
    return `MNT-${String(maxAngka + 1).padStart(3, '0')}`
  }

  // Sinkronkan nama & divisi peminjam pada tabel `peminjaman` saat data karyawan diubah
  function sinkronkanKaryawan(dataKaryawan) {
    if (!dataKaryawan) return

    const kodeTarget = normalisasiTeks(dataKaryawan.kode)
    const namaLamaTarget = normalisasiTeks(dataKaryawan.namaLama)
    const namaBaruTarget = normalisasiTeks(dataKaryawan.nama)

    const itemTerubah = []
    daftarTransaksiPinjam.value = daftarTransaksiPinjam.value.map((item) => {
      const kodeItem = normalisasiTeks(item.kodePeminjam)
      const namaItem = normalisasiTeks(item.namaPeminjam)
      const punyaKodeValid = Boolean(kodeItem && kodeItem !== '-' && kodeItem !== 'manual')

      const cocok =
        punyaKodeValid && kodeTarget
          ? kodeItem === kodeTarget
          : Boolean(
              (namaLamaTarget && namaItem === namaLamaTarget) ||
                (namaBaruTarget && namaItem === namaBaruTarget)
            )

      if (cocok) {
        const terbaru = {
          ...item,
          kodePeminjam: dataKaryawan.kode || item.kodePeminjam,
          namaPeminjam: dataKaryawan.nama || item.namaPeminjam,
          divisi: dataKaryawan.divisi || item.divisi
        }
        itemTerubah.push(terbaru)
        return terbaru
      }
      return item
    })

    if (itemTerubah.length > 0) {
      simpanPinjamKeStorage()
      itemTerubah.forEach((trx) => {
        supabase
          .from('peminjaman')
          .update({
            kode_peminjam: trx.kodePeminjam,
            nama_peminjam: trx.namaPeminjam,
            divisi: trx.divisi
          })
          .eq('id', trx.id)
          .then(({ error }) => {
            if (error) console.error('Gagal sinkron karyawan di peminjaman:', error.message)
          })
      })
    }
  }

  // Sinkronkan nama aset pada tabel `peminjaman` dan `perbaikan` saat data aset diubah
  function sinkronkanAset(dataAset) {
    if (!dataAset) return

    const kodeTarget = normalisasiTeks(dataAset.id || dataAset.kodeAset)
    const namaBaru = String(dataAset.nama || dataAset.namaAset || '').trim()

    if (!kodeTarget || !namaBaru) return

    const pinjamTerubah = []
    daftarTransaksiPinjam.value = daftarTransaksiPinjam.value.map((item) => {
      if (normalisasiTeks(item.kodeAset) === kodeTarget) {
        const terbaru = {
          ...item,
          kodeAset: dataAset.id || dataAset.kodeAset || item.kodeAset,
          namaAset: namaBaru
        }
        pinjamTerubah.push(terbaru)
        return terbaru
      }
      return item
    })

    if (pinjamTerubah.length > 0) {
      simpanPinjamKeStorage()
      pinjamTerubah.forEach((trx) => {
        supabase
          .from('peminjaman')
          .update({ kode_aset: trx.kodeAset, nama_aset: trx.namaAset })
          .eq('id', trx.id)
          .then(({ error }) => {
            if (error) console.error('Gagal sinkron aset di peminjaman:', error.message)
          })
      })
    }

    const perbaikanTerubah = []
    daftarPerbaikan.value = daftarPerbaikan.value.map((item) => {
      if (normalisasiTeks(item.kodeAset) === kodeTarget) {
        const terbaru = {
          ...item,
          kodeAset: dataAset.id || dataAset.kodeAset || item.kodeAset,
          namaAset: namaBaru
        }
        perbaikanTerubah.push(terbaru)
        return terbaru
      }
      return item
    })

    if (perbaikanTerubah.length > 0) {
      simpanPerbaikanKeStorage()
      perbaikanTerubah.forEach((mnt) => {
        supabase
          .from('perbaikan')
          .update({ kode_aset: mnt.kodeAset, nama_aset: mnt.namaAset })
          .eq('id', mnt.id)
          .then(({ error }) => {
            if (error) console.error('Gagal sinkron aset di perbaikan:', error.message)
          })
      })
    }
  }

  // 5. Action Pinjam Aset (masuk ke tabel `peminjaman`)
  function catatPeminjaman(payload) {
    asetStore.muatAset()
    const asetTarget = asetStore.ambilAsetById(payload.kodeAset)

    if (!asetTarget || asetTarget.status !== 'Tersedia') {
      return {
        sukses: false,
        pesan: 'Aset tidak tersedia untuk dipinjam (sedang dipinjam atau dalam perbaikan).'
      }
    }

    const kodePeminjamBersih = String(payload.kodePeminjam || '').trim().toUpperCase()
    if (!kodePeminjamBersih || kodePeminjamBersih === '-' || kodePeminjamBersih === 'MANUAL') {
      return {
        sukses: false,
        pesan: 'Peminjam wajib dipilih dari data karyawan yang terdaftar.'
      }
    }

    const kuota = cekKuotaKaryawan(kodePeminjamBersih, payload.namaPeminjam)
    if (kuota.penuh) {
      const daftarNamaAset = kuota.daftarAktif
        .map((item) => `${item.namaAset} (${item.kodeAset})`)
        .join(', ')
      return {
        sukses: false,
        pesan: `${payload.namaPeminjam.trim()} sudah mencapai batas maksimal ${kuota.batas} peminjaman aktif (${daftarNamaAset}). Kembalikan aset sebelumnya terlebih dahulu.`
      }
    }

    const transaksiBaru = {
      id: buatIdTransaksiOtomatis(),
      kodeAset: asetTarget.id,
      namaAset: asetTarget.nama,
      kodePeminjam: kodePeminjamBersih,
      namaPeminjam: payload.namaPeminjam.trim(),
      divisi: payload.divisi.trim(),
      tglPinjam: payload.tglPinjam || ambilTanggalHariIniLokal(),
      jamPinjam: payload.jamPinjam || ambilJamSekarangLokal(),
      estimasiKembali: payload.estimasiKembali || '-',
      tglKembali: null,
      jamKembali: '',
      keperluan: (payload.keperluan || '').trim(),
      catatanKembali: '',
      kondisiKembali: '',
      isMaintenance: false,
      status: 'Dipinjamkan'
    }

    daftarTransaksiPinjam.value.unshift(transaksiBaru)
    simpanPinjamKeStorage()

    supabase
      .from('peminjaman')
      .insert([keBarisPeminjaman(transaksiBaru)])
      .then(({ error }) => {
        if (error) console.error('Gagal menyimpan peminjaman ke Supabase:', error.message)
      })

    asetStore.ubahAset(asetTarget.id, {
      ...asetTarget,
      status: 'Dipinjam'
    })

    return { sukses: true, data: transaksiBaru }
  }

  // 6. Action Kembalikan Aset (update tabel `peminjaman`, dan jika 'Rusak Berat' otomatis masuk tabel `perbaikan`)
  function kembalikanAset(idTransaksi, catatanKembali = '', kondisiTerbaru = '') {
    const index = daftarTransaksiPinjam.value.findIndex((p) => p.id === idTransaksi)
    if (index === -1) {
      return { sukses: false, pesan: 'Data transaksi peminjaman tidak ditemukan.' }
    }

    const transaksi = daftarTransaksiPinjam.value[index]
    if (transaksi.status === 'Dikembalikan') {
      return { sukses: false, pesan: 'Aset pada transaksi ini sudah dikembalikan.' }
    }

    asetStore.muatAset()
    const asetTarget = asetStore.ambilAsetById(transaksi.kodeAset)
    const kondisiFinal = kondisiTerbaru || (asetTarget ? asetTarget.kondisi : 'Baik')
    const statusSetelahKembali = kondisiFinal === 'Rusak Berat' ? 'Perbaikan' : 'Tersedia'
    const catatanBersih = catatanKembali.trim()
    const hariIni = ambilTanggalHariIniLokal()
    const jamSekarang = ambilJamSekarangLokal()

    const transaksiSelesai = {
      ...transaksi,
      tglKembali: hariIni,
      jamKembali: jamSekarang,
      catatanKembali: catatanBersih || 'Dikembalikan dalam kondisi baik',
      catatanPengembalian: catatanBersih || 'Dikembalikan dalam kondisi baik',
      kondisiKembali: kondisiFinal,
      status: 'Dikembalikan'
    }

    daftarTransaksiPinjam.value[index] = transaksiSelesai
    simpanPinjamKeStorage()

    supabase
      .from('peminjaman')
      .update(keBarisPeminjaman(transaksiSelesai))
      .eq('id', transaksi.id)
      .then(({ error }) => {
        if (error) console.error('Gagal memperbarui pengembalian di Supabase:', error.message)
      })

    // Jika dikembalikan Rusak Berat, otomatis buat antrean baru di tabel `perbaikan`
    if (statusSetelahKembali === 'Perbaikan') {
      const logPerbaikanBaru = dariBarisPerbaikan({
        id: buatIdPerbaikanOtomatis(),
        kode_aset: transaksi.kodeAset,
        nama_aset: transaksi.namaAset,
        penanggung_jawab: 'Admin Peminjaman',
        divisi: 'Menunggu Perbaikan Admin Aset',
        tgl_mulai: hariIni,
        jam_mulai: jamSekarang,
        estimasi_selesai: '',
        tgl_selesai: '',
        jam_selesai: '',
        diagnosa_kerusakan: catatanBersih
          ? `Dilaporkan rusak berat (${catatanBersih})`
          : 'Dilaporkan rusak berat (menunggu diperbaiki Admin Aset)',
        catatan_selesai: '',
        kondisi_awal: 'Rusak Berat',
        kondisi_akhir: '',
        status: 'Sedang Diperbaiki'
      })

      daftarPerbaikan.value.unshift(logPerbaikanBaru)
      simpanPerbaikanKeStorage()

      supabase
        .from('perbaikan')
        .insert([keBarisPerbaikan(logPerbaikanBaru)])
        .then(({ error }) => {
          if (error) console.error('Gagal membuat data perbaikan di Supabase:', error.message)
        })
    }

    if (asetTarget) {
      asetStore.ubahAset(asetTarget.id, {
        ...asetTarget,
        kondisi: kondisiFinal,
        status: statusSetelahKembali
      })
    }

    return { sukses: true, statusAset: statusSetelahKembali, kondisiKembali: kondisiFinal }
  }

  // 7. Action Mulai Perbaikan Aset (masuk / update ke tabel `perbaikan` dengan status 'Sedang Diperbaiki')
  function mulaiPerbaikanAset(payload) {
    asetStore.muatAset()
    const asetTarget = asetStore.ambilAsetById(payload.kodeAset)

    if (!asetTarget) {
      return { sukses: false, pesan: 'Data aset tidak ditemukan.' }
    }
    if (asetTarget.status === 'Dipinjam') {
      return { sukses: false, pesan: 'Aset sedang dipinjam dan harus dikembalikan terlebih dahulu.' }
    }

    const tglMulai = payload.tglMulai || ambilTanggalHariIniLokal()
    const jamMulai = payload.jamMulai || ambilJamSekarangLokal()
    const estimasiSelesai = String(payload.estimasiSelesai || '').trim()
    const catatanPerbaikan = String(payload.catatan || '').trim()
    const targetKode = normalisasiTeks(asetTarget.id)
    const targetNama = normalisasiTeks(asetTarget.nama)
    const kondisiMasuk = asetTarget.kondisi || 'Rusak Berat'

    const indexLogAktif = daftarPerbaikan.value.findIndex(
      (p) =>
        normalisasiTeks(p.kodeAset) === targetKode &&
        normalisasiTeks(p.namaAset) === targetNama &&
        p.status === 'Maintenance' &&
        !p.tglKembali
    )

    if (indexLogAktif !== -1) {
      const logLama = daftarPerbaikan.value[indexLogAktif]
      const logDiperbarui = dariBarisPerbaikan({
        ...keBarisPerbaikan(logLama),
        penanggung_jawab: 'Admin Aset',
        divisi: 'Perbaikan Inventaris',
        tgl_mulai: tglMulai,
        jam_mulai: jamMulai,
        estimasi_selesai:
          'estimasiSelesai' in payload
            ? estimasiSelesai || '-'
            : logLama.estimasiKembali || '-',
        diagnosa_kerusakan: catatanPerbaikan || logLama.keperluan,
        kondisi_awal: logLama.kondisiAwal || kondisiMasuk,
        status: 'Sedang Diperbaiki'
      })

      daftarPerbaikan.value[indexLogAktif] = logDiperbarui
      simpanPerbaikanKeStorage()

      supabase
        .from('perbaikan')
        .update(keBarisPerbaikan(logDiperbarui))
        .eq('id', logLama.id)
        .then(({ error }) => {
          if (error) console.error('Gagal memperbarui jadwal perbaikan di Supabase:', error.message)
        })
    } else {
      const logBaru = dariBarisPerbaikan({
        id: buatIdPerbaikanOtomatis(),
        kode_aset: asetTarget.id,
        nama_aset: asetTarget.nama,
        penanggung_jawab: 'Admin Aset',
        divisi: 'Perbaikan Inventaris',
        tgl_mulai: tglMulai,
        jam_mulai: jamMulai,
        estimasi_selesai: estimasiSelesai || '-',
        tgl_selesai: '',
        jam_selesai: '',
        diagnosa_kerusakan: catatanPerbaikan || 'Sedang dilakukan pengecekan dan perbaikan aset',
        catatan_selesai: '',
        kondisi_awal: kondisiMasuk,
        kondisi_akhir: '',
        status: 'Sedang Diperbaiki'
      })

      daftarPerbaikan.value.unshift(logBaru)
      simpanPerbaikanKeStorage()

      supabase
        .from('perbaikan')
        .insert([keBarisPerbaikan(logBaru)])
        .then(({ error }) => {
          if (error) console.error('Gagal mencatat perbaikan baru di Supabase:', error.message)
        })
    }

    if (asetTarget.status !== 'Perbaikan') {
      asetStore.ubahAset(asetTarget.id, {
        ...asetTarget,
        status: 'Perbaikan'
      })
    }

    return { sukses: true }
  }

  // 8. Action Perpanjang Durasi Perbaikan Aset (update `estimasi_selesai` di tabel `perbaikan`)
  function perpanjangPerbaikanAset(payload) {
    asetStore.muatAset()
    const asetTarget = asetStore.ambilAsetById(payload.kodeAset)

    if (!asetTarget) {
      return { sukses: false, pesan: 'Data aset tidak ditemukan.' }
    }
    if (asetTarget.status !== 'Perbaikan') {
      return { sukses: false, pesan: 'Aset tidak sedang dalam status perbaikan.' }
    }

    const estimasiBaru = String(payload.estimasiBaru || '').trim()
    const catatanTambahan = String(payload.catatan || '').trim()
    const hariIni = ambilTanggalHariIniLokal()

    if (!estimasiBaru) {
      return { sukses: false, pesan: 'Tanggal estimasi selesai baru wajib diisi.' }
    }
    if (estimasiBaru < hariIni) {
      return {
        sukses: false,
        pesan: 'Tanggal estimasi selesai baru tidak boleh lebih awal dari hari ini.'
      }
    }

    const targetKode = normalisasiTeks(asetTarget.id)
    const targetNama = normalisasiTeks(asetTarget.nama)
    const indexLogAktif = daftarPerbaikan.value.findIndex(
      (p) =>
        normalisasiTeks(p.kodeAset) === targetKode &&
        normalisasiTeks(p.namaAset) === targetNama &&
        p.status === 'Maintenance' &&
        !p.tglKembali
    )

    if (indexLogAktif === -1) {
      return { sukses: false, pesan: 'Data jadwal perbaikan aktif tidak ditemukan.' }
    }

    const logLama = daftarPerbaikan.value[indexLogAktif]
    const keperluanTerbaru = catatanTambahan
      ? `${logLama.keperluan ? `${logLama.keperluan} • ` : ''}Perpanjangan (${hariIni}): ${catatanTambahan}`
      : logLama.keperluan

    const logDiperpanjang = dariBarisPerbaikan({
      ...keBarisPerbaikan(logLama),
      penanggung_jawab: 'Admin Aset',
      divisi: 'Perbaikan Inventaris',
      estimasi_selesai: estimasiBaru,
      diagnosa_kerusakan: keperluanTerbaru,
      status: 'Sedang Diperbaiki'
    })

    daftarPerbaikan.value[indexLogAktif] = logDiperpanjang
    simpanPerbaikanKeStorage()

    supabase
      .from('perbaikan')
      .update(keBarisPerbaikan(logDiperpanjang))
      .eq('id', logLama.id)
      .then(({ error }) => {
        if (error) console.error('Gagal memperpanjang durasi perbaikan di Supabase:', error.message)
      })

    return { sukses: true, estimasiBaru }
  }

  // 9. Action Selesai Perbaikan Aset (update status tabel `perbaikan` -> 'Selesai Diperbaiki')
  function selesaiPerbaikanAset(kodeAset, catatanSelesai = '', kondisiTerbaru = 'Baik') {
    asetStore.muatAset()
    const asetTarget = asetStore.ambilAsetById(kodeAset)

    if (!asetTarget) {
      return { sukses: false, pesan: 'Data aset tidak ditemukan.' }
    }

    const hariIni = ambilTanggalHariIniLokal()
    const jamSekarang = ambilJamSekarangLokal()
    const catatanBersih =
      String(catatanSelesai || '').trim() ||
      `Perbaikan selesai, kondisi aset diperbarui menjadi ${kondisiTerbaru}`

    const targetKode = normalisasiTeks(kodeAset)
    const targetNama = normalisasiTeks(asetTarget.nama)
    const indexLogAktif = daftarPerbaikan.value.findIndex(
      (p) =>
        normalisasiTeks(p.kodeAset) === targetKode &&
        normalisasiTeks(p.namaAset) === targetNama &&
        p.status === 'Maintenance' &&
        !p.tglKembali
    )

    if (indexLogAktif !== -1) {
      const logLama = daftarPerbaikan.value[indexLogAktif]
      const logSelesai = dariBarisPerbaikan({
        ...keBarisPerbaikan(logLama),
        penanggung_jawab: 'Admin Aset',
        divisi: 'Perbaikan Inventaris',
        tgl_selesai: hariIni,
        jam_selesai: jamSekarang,
        catatan_selesai: catatanBersih,
        kondisi_awal: logLama.kondisiAwal || asetTarget.kondisi || 'Rusak Berat',
        kondisi_akhir: kondisiTerbaru,
        status: 'Selesai Diperbaiki'
      })

      daftarPerbaikan.value[indexLogAktif] = logSelesai
      simpanPerbaikanKeStorage()

      supabase
        .from('perbaikan')
        .update(keBarisPerbaikan(logSelesai))
        .eq('id', logLama.id)
        .then(({ error }) => {
          if (error) console.error('Gagal menyelesaikan perbaikan di Supabase:', error.message)
        })
    } else {
      const logSelesaiBaru = dariBarisPerbaikan({
        id: buatIdPerbaikanOtomatis(),
        kode_aset: asetTarget.id,
        nama_aset: asetTarget.nama,
        penanggung_jawab: 'Admin Aset',
        divisi: 'Perbaikan Inventaris',
        tgl_mulai: hariIni,
        jam_mulai: jamSekarang,
        estimasi_selesai: '-',
        tgl_selesai: hariIni,
        jam_selesai: jamSekarang,
        diagnosa_kerusakan: 'Perbaikan & pemeliharaan kondisi aset',
        catatan_selesai: catatanBersih,
        kondisi_awal: asetTarget.kondisi || 'Rusak Berat',
        kondisi_akhir: kondisiTerbaru,
        status: 'Selesai Diperbaiki'
      })

      daftarPerbaikan.value.unshift(logSelesaiBaru)
      simpanPerbaikanKeStorage()

      supabase
        .from('perbaikan')
        .insert([keBarisPerbaikan(logSelesaiBaru)])
        .then(({ error }) => {
          if (error) console.error('Gagal mencatat selesai perbaikan di Supabase:', error.message)
        })
    }

    asetStore.ubahAset(asetTarget.id, {
      ...asetTarget,
      kondisi: kondisiTerbaru,
      status: 'Tersedia'
    })

    return { sukses: true, kondisiTerbaru }
  }

  return {
    batasMaksimalPinjam: BATAS_MAKSIMAL_PINJAM,
    daftarPeminjaman,
    daftarPerbaikan,
    totalTransaksi,
    jumlahSedangDipinjam,
    jumlahDikembalikan,
    maintenanceTerlambat,
    muatPeminjaman,
    riwayatPerAset,
    peminjamanAktifByAset,
    maintenanceAktifByAset,
    riwayatPerKaryawan,
    peminjamanAktifByKaryawan,
    cekKuotaKaryawan,
    sinkronkanKaryawan,
    sinkronkanAset,
    catatPeminjaman,
    kembalikanAset,
    mulaiPerbaikanAset,
    perpanjangPerbaikanAset,
    selesaiPerbaikanAset
  }
})