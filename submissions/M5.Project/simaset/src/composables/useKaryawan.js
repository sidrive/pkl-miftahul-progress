import { ref, computed } from 'vue'
import { labelRoleTampil } from './useAuth'
import { supabase } from '../lib/supabase'
import { usePeminjamanStore } from '../stores/peminjamanStore'

// 1. State bersama (Single Source of Truth) agar seluruh halaman membaca data yang sama
const daftarKaryawan = ref([])
const sudahDimuat = ref(false)
const sedangMemuat = ref(false)
let promiseMuatAktif = null
let realtimeAktif = false
let timerSinkron = null
const ROLE_ADMIN_WAJIB_ADA = ['superadmin', 'admin_aset', 'admin_pinjam', 'admin_karyawan']
const KEY_COUNTER_KARYAWAN = 'simaset_last_karyawan_id'

const DIVISI_STANDAR_KARYAWAN = [
  'Divisi IT',
  'Divisi Inventaris',
  'Divisi Operasional',
  'Divisi Keuangan',
  'Divisi Sales',
  'Divisi HRD'
]

function ambilAngkaKodeKaryawan(kode) {
  const angka = parseInt(String(kode || '').replace(/^KRY-/i, ''), 10)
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

// Rapikan penulisan divisi agar konsisten dengan daftar divisi yang sudah ada
export function rapikanNamaDivisi(nilaiInput, daftarAcuan = []) {
  const bersih = String(nilaiInput || '')
    .replace(/\s+/g, ' ')
    .trim()
  if (!bersih) return ''

  const kunciInput = buatKunciTeks(bersih)
  const semuaAcuan = [...DIVISI_STANDAR_KARYAWAN, ...daftarAcuan]
  const cocok = semuaAcuan.find((item) => buatKunciTeks(item) === kunciInput)

  return cocok || bersih
}

// Penerjemah format baris Supabase -> format objek Vue
function dariBarisSupabase(baris) {
  const kodeBersih = String(baris.kode || '').trim().toUpperCase()
  return {
    kode: kodeBersih,
    nama: baris.nama || '',
    alamat: baris.alamat || '',
    divisi: rapikanNamaDivisi(baris.divisi || ''),
    role: String(baris.role || 'staff').toLowerCase(),
    email: (baris.email || `${kodeBersih.toLowerCase()}@simaset.id`).trim().toLowerCase(),
    password: baris.password && baris.password.length >= 6 ? baris.password : '123456'
  }
}

// Penerjemah format objek Vue -> format kolom Supabase
function keBarisSupabase(item) {
  const kodeBersih = String(item.kode || '').trim().toUpperCase()
  return {
    kode: kodeBersih,
    nama: item.nama || '',
    alamat: item.alamat || '',
    divisi: rapikanNamaDivisi(item.divisi || ''),
    role: String(item.role || 'staff').toLowerCase(),
    email: (item.email || `${kodeBersih.toLowerCase()}@simaset.id`).trim().toLowerCase(),
    password: item.password && item.password.length >= 6 ? item.password : '123456'
  }
}

const dataAwalKaryawan = [
  {
    kode: 'KRY-01',
    nama: 'Agus Supriadidi',
    alamat: 'Jl. Raden Patah No. 11, Batam Center',
    divisi: 'Divisi IT',
    role: 'superadmin',
    email: 'superadmin@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-02',
    nama: 'Bambang Yudi Sadeo',
    alamat: 'Bengkong Langit, blok B no 223',
    divisi: 'Divisi Inventaris',
    role: 'admin_aset',
    email: 'admin.aset@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-03',
    nama: 'Siti Rahmawati',
    alamat: 'Perum. Dutamas Blok E No. 8, Batam Kota',
    divisi: 'Divisi Operasional',
    role: 'admin_pinjam',
    email: 'admin.pinjam@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-04',
    nama: 'Mariana Budy',
    alamat: 'Taman Raya thp 3, Batam Kota',
    divisi: 'Divisi Keuangan',
    role: 'staff',
    email: 'budy@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-05',
    nama: 'Alex Santoso',
    alamat: 'Bengkong Harapan II Blok P no. 161',
    divisi: 'Divisi Operasional',
    role: 'staff',
    email: 'alex@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-06',
    nama: 'Rina Kusuma',
    alamat: 'Komp. Orchid Blok D no. 2',
    divisi: 'Divisi Sales',
    role: 'staff',
    email: 'rina@simaset.id',
    password: '123456'
  },
  {
    kode: 'KRY-07',
    nama: 'Hendra Wijaya',
    alamat: 'Komp. Tiban Indah Permai Blok C No. 14',
    divisi: 'Divisi HRD',
    role: 'admin_karyawan',
    email: 'admin.karyawan@simaset.id',
    password: '123456'
  }
]

function simpanKeStorage() {
  localStorage.setItem('simaset_karyawan', JSON.stringify(daftarKaryawan.value))
}

function hitungNomorTertinggi() {
  const maxKaryawan = daftarKaryawan.value.reduce(
    (max, item) => Math.max(max, ambilAngkaKodeKaryawan(item.kode)),
    0
  )

  let maxRiwayat = 0
  try {
    const riwayatTersimpan = localStorage.getItem('simaset_peminjaman')
    if (riwayatTersimpan) {
      const daftarRiwayat = JSON.parse(riwayatTersimpan)
      if (Array.isArray(daftarRiwayat)) {
        maxRiwayat = daftarRiwayat.reduce(
          (max, item) => Math.max(max, ambilAngkaKodeKaryawan(item.kodePeminjam)),
          0
        )
      }
    }
  } catch {
    maxRiwayat = 0
  }

  const maxCounter = parseInt(localStorage.getItem(KEY_COUNTER_KARYAWAN) || '0', 10)
  return Math.max(maxKaryawan, maxRiwayat, isNaN(maxCounter) ? 0 : maxCounter)
}

function perbaruiCounterKaryawan(angkaBaru = 0) {
  const tertinggi = Math.max(hitungNomorTertinggi(), angkaBaru)
  localStorage.setItem(KEY_COUNTER_KARYAWAN, String(tertinggi))
  return tertinggi
}

export function useKaryawan() {
  // 2. Muat data karyawan dari Supabase (dengan cache lokal instan & auto-seed jika tabel kosong)
  function muatKaryawan() {
    if (daftarKaryawan.value.length === 0) {
      const tersimpan = localStorage.getItem('simaset_karyawan')
      if (tersimpan) {
        try {
          daftarKaryawan.value = JSON.parse(tersimpan)
        } catch {
          daftarKaryawan.value = []
        }
      }
    }

    if (promiseMuatAktif) return promiseMuatAktif

    sedangMemuat.value = true
    promiseMuatAktif = (async () => {
      try {
        const { data, error } = await supabase
          .from('karyawan')
          .select('*')
          .order('kode', { ascending: true })

        if (error) {
          console.error('Gagal memuat data karyawan dari Supabase:', error.message)
          if (daftarKaryawan.value.length === 0) {
            daftarKaryawan.value = dataAwalKaryawan
            simpanKeStorage()
          }
          return
        }

        if (Array.isArray(data) && data.length > 0) {
          daftarKaryawan.value = data.map(dariBarisSupabase)
          simpanKeStorage()
        } else {
          // Jika tabel karyawan di Supabase masih kosong, isi otomatis dengan dataAwalKaryawan
          const barisSeed = dataAwalKaryawan.map(keBarisSupabase)
          const { data: hasilSeed, error: errorSeed } = await supabase
            .from('karyawan')
            .insert(barisSeed)
            .select()

          if (!errorSeed && Array.isArray(hasilSeed)) {
            daftarKaryawan.value = hasilSeed.map(dariBarisSupabase)
          } else {
            if (errorSeed) {
              console.error('Gagal mengisi data awal karyawan ke Supabase:', errorSeed.message)
            }
            daftarKaryawan.value = dataAwalKaryawan
          }
          simpanKeStorage()
        }

        perbaruiCounterKaryawan()
        sudahDimuat.value = true
      } finally {
        sedangMemuat.value = false
        promiseMuatAktif = null
      }
    })()

    return promiseMuatAktif
  }

  // Pendengar perubahan real-time dari Supabase untuk tabel `karyawan`
  function aktifkanRealtimeKaryawan() {
    if (realtimeAktif) return
    realtimeAktif = true

    supabase
      .channel('simaset-realtime-karyawan')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'karyawan' },
        () => {
          clearTimeout(timerSinkron)
          timerSinkron = setTimeout(() => {
            muatKaryawan()
          }, 250)
        }
      )
      .subscribe()
  }

  if (!sudahDimuat.value) {
    muatKaryawan()
  }
  aktifkanRealtimeKaryawan()

  // 3. Helper daftar divisi unik bebas duplikat & cek jumlah pemegang role admin
  const daftarDivisiUnik = computed(() => {
    const petaUnik = new Map()

    const tambahJikaUnik = (nilai) => {
      const rapi = rapikanNamaDivisi(nilai)
      if (!rapi) return
      const kunci = buatKunciTeks(rapi)
      if (!petaUnik.has(kunci)) {
        petaUnik.set(kunci, rapi)
      }
    }

    daftarKaryawan.value.forEach((k) => tambahJikaUnik(k.divisi))
    DIVISI_STANDAR_KARYAWAN.forEach((div) => tambahJikaUnik(div))

    return [...petaUnik.values()]
  })

  function isRoleAdminWajibAda(role) {
    return ROLE_ADMIN_WAJIB_ADA.includes(String(role || '').toLowerCase())
  }

  function hitungJumlahRole(role) {
    const target = String(role || '').toLowerCase()
    return daftarKaryawan.value.filter(
      (k) => String(k.role || 'staff').toLowerCase() === target
    ).length
  }

  // Generator kode karyawan berikutnya (permanen, tidak pernah mengulang ID yang sudah pernah dipakai)
  function buatKodeOtomatis() {
    const tertinggi = hitungNomorTertinggi()
    return `KRY-${String(tertinggi + 1).padStart(2, '0')}`
  }

  // 4. CRUD Karyawan dengan proteksi minimal 1 admin per role & bebas pinjaman aktif
  function tambahKaryawan(dataBaru) {
    const kodeBersih = String(dataBaru.kode || '').trim().toUpperCase()
    const emailBersih = (dataBaru.email || `${kodeBersih.toLowerCase()}@simaset.id`)
      .trim()
      .toLowerCase()
    const divisiRapi = rapikanNamaDivisi(dataBaru.divisi, daftarDivisiUnik.value)

    const itemBaru = {
      ...dataBaru,
      kode: kodeBersih,
      divisi: divisiRapi,
      role: String(dataBaru.role || 'staff').toLowerCase(),
      email: emailBersih,
      password:
        dataBaru.password && dataBaru.password.length >= 6 ? dataBaru.password : '123456'
    }

    daftarKaryawan.value.push(itemBaru)
    simpanKeStorage()
    perbaruiCounterKaryawan(ambilAngkaKodeKaryawan(kodeBersih))

    supabase
      .from('karyawan')
      .insert([keBarisSupabase(itemBaru)])
      .then(({ error }) => {
        if (error) {
          console.error('Gagal menambah karyawan ke Supabase:', error.message)
        }
      })
  }

  function ubahKaryawan(kodeLama, dataUpdate) {
    const index = daftarKaryawan.value.findIndex((k) => k.kode === kodeLama)
    if (index === -1) return { sukses: false, pesan: 'Data karyawan tidak ditemukan.' }

    const roleLama = String(daftarKaryawan.value[index].role || 'staff').toLowerCase()
    const roleBaru = String(dataUpdate.role || 'staff').toLowerCase()

    if (
      roleLama !== roleBaru &&
      isRoleAdminWajibAda(roleLama) &&
      hitungJumlahRole(roleLama) <= 1
    ) {
      return {
        sukses: false,
        pesan: `Minimal harus ada 1 akun ${labelRoleTampil(roleLama)} aktif. Tambahkan atau tunjuk pengganti dulu sebelum mengubah role akun ini.`
      }
    }

    const kodeBersih = String(dataUpdate.kode || '').trim().toUpperCase()
    const emailBersih = (dataUpdate.email || `${kodeBersih.toLowerCase()}@simaset.id`)
      .trim()
      .toLowerCase()
    const divisiRapi = rapikanNamaDivisi(dataUpdate.divisi, daftarDivisiUnik.value)

    const itemTerbaru = {
      ...daftarKaryawan.value[index],
      ...dataUpdate,
      kode: kodeBersih,
      divisi: divisiRapi,
      role: roleBaru,
      email: emailBersih
    }

    daftarKaryawan.value[index] = itemTerbaru
    simpanKeStorage()
    perbaruiCounterKaryawan(ambilAngkaKodeKaryawan(kodeBersih))

    supabase
      .from('karyawan')
      .update(keBarisSupabase(itemTerbaru))
      .eq('kode', kodeLama)
      .then(({ error }) => {
        if (error) {
          console.error('Gagal memperbarui karyawan di Supabase:', error.message)
        }
      })

    return { sukses: true }
  }

  function hapusKaryawanByKode(kode) {
    const target = daftarKaryawan.value.find((k) => k.kode === kode)
    if (!target) return { sukses: false, pesan: 'Data karyawan tidak ditemukan.' }

    const peminjamanStore = usePeminjamanStore()
    const pinjamanAktif = peminjamanStore.peminjamanAktifByKaryawan(target.kode, target.nama)
    if (pinjamanAktif.length > 0) {
      return {
        sukses: false,
        pesan: `Karyawan ${target.nama} tidak dapat dihapus karena masih meminjam ${pinjamanAktif.length} aset aktif.`
      }
    }

    const roleTarget = String(target.role || 'staff').toLowerCase()
    if (isRoleAdminWajibAda(roleTarget) && hitungJumlahRole(roleTarget) <= 1) {
      return {
        sukses: false,
        pesan: `Tidak dapat menghapus ${target.nama} karena merupakan satu-satunya akun ${labelRoleTampil(roleTarget)} yang aktif.`
      }
    }

    perbaruiCounterKaryawan(ambilAngkaKodeKaryawan(target.kode))
    daftarKaryawan.value = daftarKaryawan.value.filter((k) => k.kode !== kode)
    simpanKeStorage()

    supabase
      .from('karyawan')
      .delete()
      .eq('kode', kode)
      .then(({ error }) => {
        if (error) {
          console.error('Gagal menghapus karyawan di Supabase:', error.message)
        }
      })

    return { sukses: true }
  }

  // 5. Validasi login karyawan
  function cekLoginKaryawan(identitasInput, passwordInput) {
    const input = identitasInput.trim()
    const cocok = daftarKaryawan.value.find((k) => {
      const emailKaryawan = (k.email || `${k.kode.toLowerCase()}@simaset.id`).trim()
      return (
        (emailKaryawan === input || k.kode === input) &&
        (k.password || '123456') === passwordInput
      )
    })

    if (!cocok) return null

    const roleNormal = cocok.role.toLowerCase()
    return {
      kode: cocok.kode,
      email: cocok.email || `${cocok.kode.toLowerCase()}@simaset.id`,
      nama: cocok.nama,
      role: roleNormal,
      jabatan: `${labelRoleTampil(roleNormal)} - ${cocok.divisi}`
    }
  }

  return {
    daftarKaryawan,
    daftarDivisiUnik,
    muatKaryawan,
    isRoleAdminWajibAda,
    hitungJumlahRole,
    buatKodeOtomatis,
    tambahKaryawan,
    ubahKaryawan,
    hapusKaryawanByKode,
    cekLoginKaryawan
  }
}